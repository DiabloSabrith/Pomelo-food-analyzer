import { NextPage } from 'next';
import React from "react";
import { Hero } from "./Hero";
import { Info } from './Info';
import { Header } from '@/shared/ui/layout/Header';

export const HomePage: NextPage = ({}) => {
    return (
        <>
            <Header/>
            <Hero/>
            <Info/>
            {/* <div className='h-2'></div> */}
        </>
    );
};
