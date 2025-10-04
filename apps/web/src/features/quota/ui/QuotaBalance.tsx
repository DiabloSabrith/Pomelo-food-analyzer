'use client';

import { useQuota } from "@/entities/quota";
import { FC } from 'react';

export const QuotaBalance: FC = () => {
    const {data} = useQuota();
    return (
        <div className="fixed px-3 py-1 rounded-full bg-black/30 backdrop-blur-sm text-white text-sm top-4 right-4">
            {data?.quota.balance} из 3
        </div>
    );
}