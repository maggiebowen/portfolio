import React from 'react';

const Footer = () => {
    return (
        <footer className="py-20 px-6 border-t border-white/10">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
                <div>
                    <h2 className="text-2xl font-bold mb-4">Daniel Sun</h2>
                    <p className="text-secondary max-w-xs">
                        Top-tier Web and Brand Design partner for SaaS and Web3.
                    </p>
                </div>
                <div className="flex gap-8">
                    <div className="flex flex-col gap-2">
                        <h4 className="text-sm font-semibold text-white mb-2">Socials</h4>
                        <a href="#" className="text-secondary hover:text-white transition-colors">Twitter / X</a>
                        <a href="#" className="text-secondary hover:text-white transition-colors">Instagram</a>
                        <a href="#" className="text-secondary hover:text-white transition-colors">LinkedIn</a>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h4 className="text-sm font-semibold text-white mb-2">Sitemap</h4>
                        <a href="#work" className="text-secondary hover:text-white transition-colors">Work</a>
                        <a href="#story" className="text-secondary hover:text-white transition-colors">Story</a>
                        <a href="#process" className="text-secondary hover:text-white transition-colors">Process</a>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex justify-between text-xs text-secondary">
                <p>© 2024 Daniel Sun. All rights reserved.</p>
                <p>Designed & Built by Daniel Sun</p>
            </div>
        </footer>
    );
};

export default Footer;
