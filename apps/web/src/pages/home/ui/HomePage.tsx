import { NextPage } from 'next';
import React from "react";

import { Hero } from "./Hero";
import { About } from './About';
import { Advantages } from './Advantages';
import { YouNeedPomelo } from './YouNeedPomelo';
import { DownloadNow } from './DownloadNow';
import { FAQ } from './FAQ';
import { Footer } from './Footer';

export const HomePage: NextPage = ({}) => {
    return (
        <div className='relative z-10 bg-background-white font-onest'>
            <Hero/>
            <About/>
            <Advantages/>
            <YouNeedPomelo/>
            <DownloadNow/>
            <FAQ/>
            <Footer/>
        </div>
    );
};