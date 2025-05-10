import { Counter } from "@/features/counter";
import { NextPage } from "next";
import React from 'react';

export const ScanPage: NextPage = ({}) => {
    return (
        <div className="">
            <Counter />
        </div>
    );
}