'use client';
import { useQuota } from "@/entities/quota";
import { GuestInsufficientQuota } from "@/features/quota/ui/quota-guard/GuestInsufficientQuota";
import { UserInsufficientQuota } from "@/features/quota/ui/quota-guard/UserInsufficientQuota";
import { useScannerButtonContext } from "@/features/scan-button/context/ScannerButtonContext";
import { AcrobaticLoader } from "@/shared/ui/loaders/AcrobaticLoader";
import { FC, PropsWithChildren } from 'react';

export const QuotaGuard: FC<PropsWithChildren> = ({ children }) => {
    const { data } = useQuota();
    const {
              registerClickHandler: registerScannerButtonClickHandler,
              setButtonType       : setScannerButtonType
          } = useScannerButtonContext();

    if (!data) return <AcrobaticLoader />;

    // If quota is sufficient, show the children
    if (data.quota.balance > 0) return children;

    setScannerButtonType('loading');

    console.log(data.quota)

    // Message for users with account
    if (data.quota.userId) return <UserInsufficientQuota />

    // Message for guest users
    return <GuestInsufficientQuota />
}

