import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Building, ChevronRight } from 'lucide-react';
import { resumeData } from '../utils/data';

const Internships = () => {
    return (
        <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-16 text-center"
            >
                <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">CAREER<span className="text-dev-blue">.LOG</span></h1>
                <p className="text-dev-muted font-mono text-sm">
                    Professional experience, internships, and key milestones.
                </p>
            </motion.div>

            <div className="relative border-l border-dev-border ml-3 md:ml-6 space-y-12 pb-12">
                {resumeData.experience.map((job, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="relative pl-8 md:pl-12"
                    >
                        <div className="absolute -left-[5px] top-6 w-2.5 h-2.5 rounded-full bg-black border-2 border-dev-blue" />

                        <div className="bg-dev-panel/50 backdrop-blur-sm border border-dev-border rounded-xl p-6 md:p-8 hover:bg-dev-panel hover:border-dev-blue/30 transition-all duration-300">
                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                                <div>
                                    <h3 className="text-xl md:text-2xl font-bold font-display text-white">
                                        {job.role}
                                    </h3>
                                    <div className="flex items-center gap-2 text-dev-purple font-mono text-sm mt-1">
                                        <Building size={14} />
                                        <span>@{job.company}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 text-dev-muted bg-white/5 px-3 py-1 rounded text-xs font-mono w-fit">
                                    <Calendar size={12} />
                                    <span>{job.period}</span>
                                </div>
                            </div>

                            <p className="text-dev-muted leading-relaxed border-l-2 border-dev-border pl-4">
                                {job.description}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Internships;
