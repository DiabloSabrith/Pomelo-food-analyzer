'use client';

import { Scan, scanApi, ScanList } from "@/entities/scan";
import { ScanResult } from "@/features/scan-result";
import { scannerStore } from "@/pages/scanner/model/scanner-store";
import { useSuspenseQuery } from "@tanstack/react-query";
import React, { FC, useMemo, useState } from 'react';

export const UserScans: FC = () => {
    const userId = 'admin';
    const {data, isPending} = useSuspenseQuery({
        queryKey: ['scans', 'by-user-id', userId],
        queryFn: async () =>  scanApi.getScanByUserId(userId),
        refetchOnMount: true,
    });

    const [isScanResultOpen, setIsScanResultOpen] = useState(false);
    const [selectedScan, setSelectedScan] = useState<Scan | null>(null);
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
        );
    }

    return (
        <>
            <ScanList
                scans={data?.scans || []}
                onScanSelect={onScanSelect}
            />

            <ScanResult
                scan={selectedScan}
                isScanResultOpen={isScanResultOpen}
                close={() => setIsScanResultOpen(false)}
                snapPoints={useMemo(() => [0.75, 1], [])}
            />
        </>
    );
}