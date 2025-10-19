'use client';
import { Scan } from "@/entities/scan";
import { ScanCard } from "@/entities/scan/ui/ScanCard";
import React, { FC } from 'react';
import { twJoin } from "tailwind-merge";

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
            <div className="flex flex-col gap-y-1">
                {groupedScans.map((group) => (
                    <div key={group.date}>
                        {/* Divider with date */}
                        <div className="sticky top-0 z-10 py-2 w-full mx-auto [&.is-stuck]:bg-red-500">
                            <h3 className={twJoin(
                                "text-white bg-black/30 backdrop-blur-sm rounded-full",
                                " px-3 py-0.5",
                                "text-md font-semibold text-center"
                            )}>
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