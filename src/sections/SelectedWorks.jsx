import React from 'react';
import ProjectCard from '../components/ProjectCard';

const projects = [
    {
        title: "Mento",
        description: "Brand Identity & Web Design",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
        tags: ["Branding", "Web Design", "Development"]
    },
    {
        title: "Sismo",
        description: "Product Design System",
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop",
        tags: ["Product Design", "Design System"]
    },
    {
        title: "Reflexer",
        description: "Marketing Website",
        image: "https://images.unsplash.com/photo-1634152962476-4b8a00e1915c?q=80&w=2576&auto=format&fit=crop",
        tags: ["Web Design", "Development"]
    },
    {
        title: "Safe",
        description: "Brand Refresh",
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2832&auto=format&fit=crop",
        tags: ["Branding", "Strategy"]
    },
];

const SelectedWorks = () => {
    return (
        <section id="work" className="py-20 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-16">
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">Selected Works</h2>
                    <span className="text-secondary hidden md:block">2021 — 2024</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} {...project} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SelectedWorks;
