'use client';

import { Scan, ScanList } from "@/entities/scan";
import { ScanResult } from "@/features/scan-result";
import { useInfiniteScans } from "@/pages/history/lib";
import { HistorySkeleton } from "@/pages/history/ui/HistorySkeleton";
import { useReachGoalCallback } from "@/shared/yandex-metrika/lib";
import { Spinner } from "@heroui/react";
import React, { FC, useState } from 'react';
import { useInView } from "react-intersection-observer";

const userId = 'admin';

export const UserScans: FC = () => {
    const reachGoal = useReachGoalCallback();

    // const { data, isPending } = useSuspenseQuery({
    //     queryKey      : ['scans', 'by-user-id', userId],
    //     queryFn       : async () => scanApi.getMyScansPaginated(),
    //     refetchOnMount: true,
    // });

    const {
              data,
              fetchNextPage,
              hasNextPage,
              isFetchingNextPage,
              isLoading,
              isPending,
              isError,
              error,
          } = useInfiniteScans({ limit: 2 });

    const { ref } = useInView({
        threshold: 0,
        rootMargin: '100px',
        onChange: (inView) => {
            if (inView && hasNextPage && !isFetchingNextPage) {
                fetchNextPage();
            }
        },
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

    const allScans = data?.pages.flatMap(page => page.scans) ?? [];

    return (
        <>
            <ScanList
                scans={allScans}
                onScanSelect={onScanSelect}
            />
            
            {hasNextPage && (
                <div
                    ref={ref}
                    className="h-10 flex justify-center items-center"
                >
                    {isFetchingNextPage && <Spinner />}
                </div>
            )}

            {!hasNextPage && allScans.length > 0 && (
                <div className="text-center py-4 text-gray-500">
                    Больше сканов нет
                </div>
            )}

            <ScanResult
                scan={selectedScan}
                isScanResultOpen={isScanResultOpen}
                close={() => setIsScanResultOpen(false)}
                snapPoints={[0.75, 1]}
            />
        </>
    );
}