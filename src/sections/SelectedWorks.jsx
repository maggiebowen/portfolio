import React from 'react';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';

const projects = [
    { id: 1, title: "Mento", description: "Brand Identity & Web Design", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop", tags: ["Branding", "Web Design"] },
    { id: 2, title: "Sismo", description: "Product Design System", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop", tags: ["Product Design"] },
    { id: 3, title: "Reflexer", description: "Marketing Website", image: "https://images.unsplash.com/photo-1634152962476-4b8a00e1915c?q=80&w=2576&auto=format&fit=crop", tags: ["Web Design"] },
    { id: 4, title: "Safe", description: "Brand Refresh", image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2832&auto=format&fit=crop", tags: ["Branding"] },
    { id: 5, title: "CowSwap", description: "DeFi Interface", image: "https://images.unsplash.com/photo-1639322537228-ad7117a76437?q=80&w=2832&auto=format&fit=crop", tags: ["UI/UX"] },
    { id: 6, title: "Angle", description: "Protocol Analytics", image: "https://images.unsplash.com/photo-1639322537504-6427a16b0a28?q=80&w=2832&auto=format&fit=crop", tags: ["Data Viz"] },
    { id: 7, title: "Lido", description: "Staking Dashboard", image: "https://images.unsplash.com/photo-1642104704074-907c0698cbd9?q=80&w=2832&auto=format&fit=crop", tags: ["Dashboard"] },
    { id: 8, title: "Aave", description: "Liquidity Protocol", image: "https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?q=80&w=2832&auto=format&fit=crop", tags: ["Web3"] },
];

const SelectedWorks = () => {
    return (
        <section id="work" className="w-full">
            <div className="w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
                    {projects.map((project) => (
                        <Link key={project.id} to={`/project/${project.id}`} className="block">
                            <ProjectCard {...project} />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SelectedWorks;

