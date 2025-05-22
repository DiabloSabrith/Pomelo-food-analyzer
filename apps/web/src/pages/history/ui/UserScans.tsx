'use client';

import { scanApi, ScanList } from "@/entities/scan";
import { useSuspenseQuery } from "@tanstack/react-query";
import React, { FC } from 'react';

export const UserScans: FC = () => {
    const userId = 'admin';
    const {data, isPending} = useSuspenseQuery({
        queryKey: ['scans', 'by-user-id', userId],
        queryFn: async () =>  scanApi.getScanByUserId(userId),
        refetchOnMount: true,
    })

    if (isPending) {
        return (
            <div className="text-center">
                <h1 className="text-2xl font-bold text-lime-500">
                    Загрузка...
                </h1>
            </div>
        )
    }

    return (
        <ScanList
            scans={data?.scans || []}
        />
    );
}