import { scanApi } from "@/entities/scan";
import { groupScansByDate } from "@/pages/history/lib/group-scans-by-date";
import { ScanGetMyScans } from "@app/contracts";
import { useInfiniteQuery } from '@tanstack/react-query';

export const useGroupedInfiniteScans = (params: Omit<ScanGetMyScans.Request, 'cursor'>) => {
    return useInfiniteQuery({
        queryKey        : ['my-scans', params],
        queryFn         : ({ pageParam }) => scanApi.getMyScansPaginated({
            ...params,
            cursor: pageParam
        }),
        getNextPageParam: (lastPage) => lastPage.nextCursor,
        initialPageParam: undefined as string | undefined,
        select          : (data) => {
            const allScans = data?.pages.flatMap(page => page.scans) ?? [];

            // Group scans by date
            return groupScansByDate(allScans);
        }
    });
};
