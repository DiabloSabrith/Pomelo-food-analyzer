import { NextPage } from 'next';
import React from "react";
import { Hero } from "./Hero";
import { Info } from './Info';
import { Header } from '@/shared/ui/layout/Header';
import { Advantages } from './Advantages';

export const HomePage: NextPage = ({}) => {
    return (
        <div>
            <Hero/>
            <Info/>
            <Advantages/>
            <div className='my-50'></div>
        </div>
    );
};
