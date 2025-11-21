import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const ProjectCard = ({ title, description, image, tags }) => {
    return (
        <motion.div
            className="group relative bg-surface rounded-2xl overflow-hidden cursor-pointer"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
        >
            <div className="aspect-[4/3] overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </div>
            <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-2xl font-semibold mb-1">{title}</h3>
                        <p className="text-secondary text-sm">{description}</p>
                    </div>
                    <div className="bg-white/10 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowUpRight size={20} />
                    </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                    {tags.map(tag => (
                        <span key={tag} className="text-xs text-secondary border border-white/10 px-3 py-1 rounded-full">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default ProjectCard;
