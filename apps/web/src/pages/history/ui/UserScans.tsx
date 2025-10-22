'use client';

import { Scan, ScanList } from "@/entities/scan";
import { ScanResult } from "@/features/scan-result";
import { useGroupedInfiniteScans, groupScansByDate } from "@/pages/history/lib";
import { HistorySkeleton } from "@/pages/history/ui/HistorySkeleton";
import { EmptyScansState } from "@/pages/history/ui/EmptyScansState";
import { EndOfScansMessage } from "@/pages/history/ui/EndOfScansMessage";
import { ErrorState } from "@/pages/history/ui/ErrorState";
import { useReachGoalCallback } from "@/shared/yandex-metrika/lib";
import { Spinner } from "@heroui/spinner";
import React, { FC, useMemo, useState } from 'react';
import { useInView } from "react-intersection-observer";

export const UserScans: FC = () => {
    const reachGoal = useReachGoalCallback();

    const {
              data: groupedScans,
              fetchNextPage,
              hasNextPage,
              isFetchingNextPage,
              isPending,
              isError,
              error,
              refetch,
          } = useGroupedInfiniteScans({ limit: 8 });

    const { ref: loadMoreRef } = useInView({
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

    // Loading state
    if (isPending) return <HistorySkeleton/>;

    // Error state
    if (isError) return <ErrorState error={error as Error} onRetry={refetch} />;

    // Empty state
    if (groupedScans.length === 0) return <EmptyScansState />;

    return (
        <>
            <ScanList
                groupedScans={groupedScans}
                onScanSelect={onScanSelect}
            />

            {/* Loading indicator for infinite scroll */}
            {hasNextPage && (
                <div
                    ref={loadMoreRef}
                    className="h-10 flex justify-center items-center mt-8 mb-8"
                >
                    {isFetchingNextPage && <Spinner />}
                </div>
            )}

            {/* End of list message */}
            {!hasNextPage && groupedScans.length > 0 && <EndOfScansMessage />}

            <ScanResult
                scan={selectedScan}
                isScanResultOpen={isScanResultOpen}
                close={() => setIsScanResultOpen(false)}
                snapPoints={[0.75, 1]}
            />
        </>
    );
}