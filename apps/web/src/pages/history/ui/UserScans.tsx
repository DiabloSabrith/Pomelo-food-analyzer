'use client';

import { Scan, scanApi, ScanList } from "@/entities/scan";
import { ScanResult } from "@/features/scan-result";
import { useSuspenseQuery } from "@tanstack/react-query";
import React, { FC, useState } from 'react';

export const UserScans: FC = () => {
    const userId = 'admin';
    const {data, isPending} = useSuspenseQuery({
        queryKey: ['scans', 'by-user-id', userId],
        queryFn: async () =>  scanApi.getScanByUserId(userId),
        refetchOnMount: true,
    });

    const [isScanResultOpen, setIsScanResultOpen] = useState(true);
    const [selectedScan, setSelectedScan] = useState<Scan | null>(data.scans[0]);
    const onScanSelect = (scan: Scan) => {
        setSelectedScan(scan);
        setIsScanResultOpen(true);
    }

    if (isPending) {
        return (
            <div className="text-center">
                <h1 className="text-2xl font-bold text-lime-500">
                    Загрузка...
                </h1>
            </div>
        )
    }

    const close = () => {
        // setTimeout(() =>
            setIsScanResultOpen(false)
        // , 600); // Задержка в 300 мс
    };

    return (
        <>
            <ScanList
                scans={data?.scans || []}
                onScanSelect={onScanSelect}
            />

            <ScanResult
                scan={selectedScan}
                isScanResultOpen={isScanResultOpen}
                close={close}
                // snapPoints={[0.75, 1]}
            />
        </>
    );
}