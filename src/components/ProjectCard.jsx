
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const ProjectCard = ({ title, description, image, tags }) => {
    return (
        <motion.div
            className="group relative aspect-square overflow-hidden cursor-pointer"
            whileHover={{ scale: 0.98 }}
            transition={{ duration: 0.3 }}
        >
            <img
                src={image}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-center p-4">
                <h3 className="text-3xl font-bold text-white mb-2">{title}</h3>
                <p className="text-gray-300 text-sm">{description}</p>
                <div className="flex flex-wrap justify-center gap-2 mt-4">
                    {tags.map(tag => (
                        <span key={tag} className="text-xs text-white/80 border border-white/20 px-2 py-1 rounded-full">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default ProjectCard;
