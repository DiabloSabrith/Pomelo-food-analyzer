'use client';

import { useQuota } from "@/entities/quota";
import { CommonCard } from "@/pages/menu/ui/cards/CommonCard";
import { ROUTES } from "@/shared/consts";
import { FaWallet } from "react-icons/fa6";

export const QuotaCard = () => {
    const {data, isPending} = useQuota();

    return <CommonCard
        icon={<FaWallet className="size-8 text-accent-green" />}
        title="Кошелёк"
        description="Баланс сканов"
        value={String(data?.balance ?? "0")}
        link={ROUTES.SUBSCRIPTION}
        isLoading={isPending}
    />
}