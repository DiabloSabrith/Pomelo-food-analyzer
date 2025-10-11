'use client';
import { useQuota } from "@/entities/quota";
import { GuestInsufficientQuota } from "@/features/quota/ui/quota-guard/GuestInsufficientQuota";
import { UserInsufficientQuota } from "@/features/quota/ui/quota-guard/UserInsufficientQuota";
import { useScannerButtonDeps } from "@/features/scan-button/deps";
import { ErrorCard } from "@/shared/ui/error/ErrorCard";
import { PageLoader } from "@/shared/ui/loaders/PageLoader";
import { FC, PropsWithChildren, useEffect } from 'react';

export const QuotaGuard: FC<PropsWithChildren> = ({ children }) => {
    const { data, isLoading } = useQuota();
    const { setButtonType: setScannerButtonType } = useScannerButtonDeps();

    const balance = data?.quota.balance;

    // Disable the scan button if quota is insufficient
    useEffect(() => {
        if (balance !== undefined && balance <= 0) {
            setScannerButtonType('disabled');
        }
    }, [balance, setScannerButtonType]);

    // Loading state
    if (isLoading) return <PageLoader />;

    if (!data) return <div className="flex-center inset-0 absolute">
        <ErrorCard
            title="Произошла какая-то ошибка"
            message="Не удалось загрузить данные. Попробуйте перезагрузить страницу"
            buttonText="Попробовать ещё раз"
            onPress={() => location.reload()}
        />
    </div>

    // If quota is sufficient, show the children
    if (data.quota.balance > 0) return children;

    // Message for users with account
    if (data.quota.userId) return <UserInsufficientQuota/>;

    // Message for guest users
    return <GuestInsufficientQuota/>;
}
