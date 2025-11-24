import React from 'react';
import { motion } from 'framer-motion';

const Header = () => {
    return (
        <header className="px-6 py-8 flex justify-between items-start">
            <div className="flex gap-8 text-sm font-medium tracking-widest text-[#d8b4fe]">
                <a href="#work" className="hover:text-white transition-colors">WORK</a>
                <a href="#connect" className="hover:text-white transition-colors">LETS TALK</a>
            </div>

            <div className="absolute left-1/2 -translate-x-1/2 top-8">
                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 1, type: "spring" }}
                    className="w-32 h-32 bg-[#d8b4fe] rounded-full flex items-center justify-center text-center p-4"
                >
                    <span className="font-display text-background text-2xl leading-none">
                        MAGGIE<br />BOWEN
                    </span>
                </motion.div>
            </div>

            <div></div> {/* Spacer for balance if needed, or remove */}
        </header>
    );
};

export default Header;
