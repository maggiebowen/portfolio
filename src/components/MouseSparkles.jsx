import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MouseSparkles = () => {
    const [sparkles, setSparkles] = useState([]);

    useEffect(() => {
        let count = 0;
        const handleMouseMove = (e) => {
            const newSparkle = {
                id: count++,
                x: e.clientX,
                y: e.clientY,
                size: Math.random() * 4 + 1,
                color: '#FFFF00', // Yellow
            };

            setSparkles(prev => [...prev.slice(-20), newSparkle]);

            setTimeout(() => {
                setSparkles(prev => prev.filter(s => s.id !== newSparkle.id));
            }, 500);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
            <AnimatePresence>
                {sparkles.map(sparkle => (
                    <motion.div
                        key={sparkle.id}
                        initial={{ opacity: 1, scale: 0, x: sparkle.x, y: sparkle.y }}
                        animate={{ opacity: 0, scale: 1, x: sparkle.x + (Math.random() - 0.5) * 20, y: sparkle.y + (Math.random() - 0.5) * 20 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        style={{
                            position: 'absolute',
                            width: sparkle.size,
                            height: sparkle.size,
                            backgroundColor: sparkle.color,
                            borderRadius: '50%',
                            boxShadow: `0 0 ${sparkle.size * 2}px ${sparkle.color}`
                        }}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
};

export default MouseSparkles;
