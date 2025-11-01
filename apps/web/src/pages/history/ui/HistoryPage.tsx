import { HistorySkeleton } from "@/pages/history/ui/HistorySkeleton";
import { UserScans } from "@/pages/history/ui/UserScans";
import { NextPage } from "next";
import React, { Suspense } from 'react';

export const HistoryPage: NextPage = ({}) => {
    return (
        <div className="pt-8 pb-28 min-h-full container-mobile">
            <h1
                className="text-lg font-bold text-title-black text-center md"
            >
                История
            </h1>

            <div className="h-8"/>

            <Suspense fallback={ <HistorySkeleton /> }>
                <UserScans />
            </Suspense>
        </div>
    );
}