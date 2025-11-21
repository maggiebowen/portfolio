import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
    const links = ['Work', 'Story', 'Process', 'Connect'];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center mix-blend-difference text-white">
            <div className="text-xl font-bold tracking-tighter">Daniel Sun</div>
            <div className="hidden md:flex gap-8 bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/10">
                {links.map((link) => (
                    <a
                        key={link}
                        href={`#${link.toLowerCase()}`}
                        className="text-sm font-medium hover:text-gray-300 transition-colors"
                    >
                        {link}
                    </a>
                ))}
            </div>
            <div className="md:hidden">
                {/* Mobile Menu Icon placeholder */}
                <div className="w-6 h-0.5 bg-white mb-1.5"></div>
                <div className="w-6 h-0.5 bg-white"></div>
            </div>
        </nav>
    );
};

export default Navbar;
