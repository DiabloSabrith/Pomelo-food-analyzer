'use client';

import { useQuota } from "@/entities/quota";
import { CommonCard } from "@/pages/menu/ui/cards/CommonCard";
import { ROUTES } from "@/shared/consts";
import { useReachGoalCallback } from "@/shared/yandex-metrika/lib";
import { FaWallet } from "react-icons/fa6";

export const QuotaCard = () => {
    const {data, isPending} = useQuota();

    const reachGoal = useReachGoalCallback();
    const handlePress = () => reachGoal('click-menu-balance');

    return <CommonCard
        icon={<FaWallet className="size-8 text-primary-green" />}
        title="Кошелёк"
        description="Баланс сканов"
        value={String(data?.balance ?? "0")}
        link={ROUTES.SUBSCRIPTION}
        isLoading={isPending}
        onPress={handlePress}
    />
}