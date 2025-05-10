'use client';
import { scanStore } from "@/entities/scan";
import { observer } from "mobx-react-lite";
import React, { FC } from 'react';

export const Counter: FC = observer(() => {

    return (
        <div className="">
            <button onClick={() => {scanStore.increment()}}>PLUS</button>
            {`___${scanStore.count}___`}
            <button onClick={() => {scanStore.decrement()}}>MINUS</button>
        </div>

    );
});