import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../utils/data';

const About = () => {
    return (
        <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                {/* Bio Section */}
                <div className="lg:col-span-5 space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">ABOUT<span className="text-dev-cyan">.ME</span></h1>
                        <div className="prose prose-invert prose-lg text-dev-muted">
                            <p className="mb-4">
                                I am <span className="text-white font-bold">{resumeData.header.name}</span>, a passionate software developer with a focus on building efficient, scalable, and user-friendly applications.
                            </p>
                            <p className="mb-4">
                                My journey is defined by a curiosity for how systems work and a drive to solve real-world problems through code. From full-stack web development to AI-driven prototypes, I explore every layer of the modern tech stack.
                            </p>
                            <div className="bg-dev-panel p-6 rounded-xl border border-dev-border mt-8">
                                <h3 className="text-white font-display text-sm mb-4">EDUCATION</h3>
                                <div className="flex flex-col">
                                    <span className="text-white font-bold">{resumeData.overview.education.institution}</span>
                                    <span className="text-sm text-dev-muted">{resumeData.overview.education.degree}</span>
                                    <span className="text-xs font-mono text-dev-purple mt-2">{resumeData.overview.education.year} • {resumeData.overview.education.grade}</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Skills Grid */}
                <div className="lg:col-span-7">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <h2 className="text-2xl font-display font-bold mb-8 flex items-center gap-4">
                            <span className="w-8 h-[1px] bg-dev-purple" />
                            TECHNICAL ARSENAL
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {resumeData.skills.map((category, idx) => (
                                <div key={idx} className="bg-dev-panel/50 border border-dev-border p-6 rounded-xl hover:border-dev-cyan/30 transition-colors">
                                    <h3 className="text-dev-cyan font-mono text-sm mb-4 tracking-wider">{category.category.toUpperCase()}</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {category.items.map((skill, i) => (
                                            <span key={i} className="px-3 py-1.5 bg-black rounded text-sm text-dev-text border border-dev-border hover:border-white/30 transition-colors cursor-default">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default About;
