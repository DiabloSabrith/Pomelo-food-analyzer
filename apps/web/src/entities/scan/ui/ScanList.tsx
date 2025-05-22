'use client';
import { Scan } from "@/entities/scan";
import { ScanCard } from "@/entities/scan/ui/ScanCard";
import React, { FC } from 'react';

type ScanListProps = {
    scans: Scan[];
    onScanSelect: (scan: Scan) => void;
}

export const ScanList: FC<ScanListProps> = ({
    scans,
    onScanSelect
}) => {
    return (
        <div className="white">
            <ul className="flex flex-col gap-y-3">
                {scans.map((scan) => (
                    <li key={scan.id} className="">
                        <ScanCard
                            scan={scan}
                            onClick={onScanSelect}
                        />
                    </li>
                ))}

                <li className="">
                    <p className="text-lg font-semibold text-center mt-4">
                        Продолжайте сканировать, чтобы следить за своим здоровьем :)
                    </p>
                </li>
            </ul>
        </div>
    );
}