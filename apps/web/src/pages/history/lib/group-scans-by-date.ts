import { Scan } from "@/entities/scan";
import { formatDateLabel } from "@/shared/lib/dates/format-date-label";

export type GroupedScans = {
    date: string;
    label: string;
    scans: Scan[];
}[];

/**
 * Group scans by creation date
 * @param scans - Array of scans sorted by createdAt descending
 */
export const groupScansByDate = (scans: Scan[]): GroupedScans => {
    const groups: GroupedScans = [];
    let currentGroup: GroupedScans[number] | null = null;

    for (const scan of scans) {
        const date = new Date(scan.createdAt?.toString() || '');
        date.setHours(0, 0, 0, 0);
        const dateKey = date.toISOString();

        // If it's a new date or first iteration, create new group
        if (!currentGroup || currentGroup.date !== dateKey) {
            currentGroup = {
                date: dateKey,
                label: formatDateLabel(date),
                scans: [],
            };
            groups.push(currentGroup);
        }

        currentGroup.scans.push(scan);
    }

    return groups;
};