import { UserScans } from "@/pages/history/ui/UserScans";
import { NextPage } from "next";
import React, { Suspense } from 'react';

export const HistoryPage: NextPage = ({}) => {


    return (
        <div className="px-2 pt-8 pb-28">
            <h1
                className="text-3xl font-bold text-lime-500 font-sans"
            >
                История сканирований
            </h1>

            <div className="h-8"/>

            <Suspense fallback={<div>Загрузка...</div>}>
                <UserScans />
            </Suspense>
        </div>
    );
}