import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section className="min-h-screen flex flex-col justify-center px-6 pt-20 relative overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/hero-bg.jpg"
                    alt="Hero Background"
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background"></div>
            </div>

            <div className="max-w-7xl mx-auto w-full relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-8xl font-bold tracking-tighter leading-[1.1] mb-8">
                        Top-tier Web and <br className="hidden md:block" />
                        Brand Design partner <br className="hidden md:block" />
                        for SaaS and Web3
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex flex-col md:flex-row items-start md:items-center gap-8 mt-12"
                >
                    <Button className="text-lg px-8 py-4">
                        Start project <ArrowRight size={20} />
                    </Button>
                    <p className="text-secondary max-w-md text-lg">
                        I help companies designing their products and digital footprint to build trust and increase conversion.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
