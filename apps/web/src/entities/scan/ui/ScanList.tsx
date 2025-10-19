'use client';
import { Scan } from "@/entities/scan";
import { ScanCard } from "@/entities/scan/ui/ScanCard";
import React, { FC } from 'react';

type ScanListProps = {
    groupedScans: {
        date: string;
        label: string;
        scans: Scan[];
    }[];
    onScanSelect: (scan: Scan) => void;
}

export const ScanList: FC<ScanListProps> = ({
    groupedScans,
    onScanSelect,
}) => {
    return (
        <div className="px-2">
            <div className="flex flex-col gap-y-4">
                {groupedScans.map((group) => (
                    <div key={group.date}>
                        {/* Divider with date */}
                        <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-sm py-2 mb-3">
                            <h3 className="text-sm font-semibold text-gray-500 text-center">
                                {group.label}
                            </h3>
                        </div>

                        {/* List of scans for this date */}
                        <ul className="flex flex-col gap-y-3">
                            {group.scans.map((scan) => (
                                <li key={scan.id}>
                                    <ScanCard
                                        scan={scan}
                                        onClick={onScanSelect}
                                        showTime={true}
                                    />
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
}