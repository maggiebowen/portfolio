import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="story" className="py-20 px-6 bg-surface/30">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
                <div>
                    <h2 className="text-sm font-semibold text-secondary uppercase tracking-widest mb-8">The Story</h2>
                    <p className="text-2xl md:text-3xl leading-relaxed font-medium text-gray-200">
                        I'm Daniel, a multidisciplinary designer focusing on digital products and branding.
                        With over 10 years of experience, I've helped startups and established companies
                        launch products that users love.
                    </p>
                    <p className="mt-8 text-secondary text-lg leading-relaxed">
                        My approach combines strategic thinking with visual excellence. I believe that
                        good design is not just about how things look, but how they work and how they
                        make people feel.
                    </p>
                </div>

                <div id="process">
                    <h2 className="text-sm font-semibold text-secondary uppercase tracking-widest mb-8">The Process</h2>
                    <div className="space-y-12">
                        {[
                            { step: "01", title: "Discovery", desc: "Understanding the problem, the audience, and the goals." },
                            { step: "02", title: "Strategy", desc: "Defining the direction and the roadmap for the project." },
                            { step: "03", title: "Design", desc: "Crafting the visual language and the user interface." },
                            { step: "04", title: "Development", desc: "Bringing the design to life with clean, performant code." }
                        ].map((item) => (
                            <motion.div
                                key={item.step}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="border-l border-white/10 pl-8"
                            >
                                <span className="text-secondary font-mono text-sm mb-2 block">{item.step}</span>
                                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                <p className="text-secondary">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
