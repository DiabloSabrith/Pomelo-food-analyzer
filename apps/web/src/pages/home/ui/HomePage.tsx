import { NextPage } from 'next';
import React from "react";
import { Hero } from "./Hero";
import { Info } from './Info';
import { Header } from '@/shared/ui/layout/Header';

export const HomePage: NextPage = ({}) => {
    return (
        <div>
            <Header/>
            <Hero/>
            <Info/>
        </div>
    );
};
