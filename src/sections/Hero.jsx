import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import SelectedWorks from './SelectedWorks';

const Hero = () => {
    return (
        <section className="min-h-screen flex flex-col relative overflow-hidden">
            <Header />

            <div className="flex-grow flex flex-col justify-center mt-20">
                <SelectedWorks />
            </div>
        </section>
    );
};

export default Hero;
