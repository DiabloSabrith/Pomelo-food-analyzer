import { scanApi } from "@/entities/scan";
import { ScanGetMyScans } from "@app/contracts";
import { useInfiniteQuery } from '@tanstack/react-query';

export const useInfiniteScans = (params: Omit<ScanGetMyScans.Request, 'cursor'>) => {
    return useInfiniteQuery({
        queryKey: ['my-scans', params],
        queryFn: ({ pageParam }) =>
            scanApi.getMyScansPaginated({ ...params, cursor: pageParam }),
        getNextPageParam: (lastPage) => lastPage.nextCursor,
        initialPageParam: undefined as string | undefined,
    });
};
