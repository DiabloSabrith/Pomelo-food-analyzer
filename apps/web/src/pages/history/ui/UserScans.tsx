'use client';

import { Scan, scanApi, ScanList } from "@/entities/scan";
import { ScanResult } from "@/features/scan-result";
import { HistorySkeleton } from "@/pages/history/ui/HistorySkeleton";
import { useReachGoalCallback } from "@/shared/yandex-metrika/lib";
import { useSuspenseQuery } from "@tanstack/react-query";
import React, { FC, useMemo, useState } from 'react';

const userId = 'admin';

export const UserScans: FC = () => {
    const reachGoal = useReachGoalCallback();

    const { data, isPending } = useSuspenseQuery({
        queryKey      : ['scans', 'by-user-id', userId],
        queryFn       : async () => scanApi.getScanByUserId(userId),
        refetchOnMount: true,
    });

    const [isScanResultOpen, setIsScanResultOpen] = useState(false);
    const [selectedScan, setSelectedScan] = useState<Scan | null>(null);
    const onScanSelect = (scan: Scan) => {
        setSelectedScan(scan);
        setIsScanResultOpen(true);
        reachGoal('open-scan-result-from-history');
    }

    if (isPending) {
        return <HistorySkeleton/>;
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
                onOpen={() => {
                    console.log('open')
                    // Reach goal when we've got a scan result.
                    reachGoal('analysis-success');
                }}
            />
        </>
    );
}