import { QuotaGuard } from "@/features/quota";
import { Scanner } from "@/pages/scanner/ui/Scanner";
import { NextPage } from "next";
import React from 'react';

export const ScannerPage: NextPage = ({}) => {
    return (
        <div className="size-full">
            <QuotaGuard>
                <Scanner />
            </QuotaGuard>
        </div>
    );
}