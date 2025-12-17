import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { resumeData } from '../utils/data';

const Projects = () => {
    return (
        <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-16"
            >
                <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">PROJECTS<span className="text-dev-purple">.</span></h1>
                <p className="text-dev-muted font-mono text-sm max-w-xl">
                    A curated collection of production-ready applications, experimental prototypes, and open-source contributions.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {resumeData.projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="group relative bg-dev-panel border border-dev-border rounded-xl overflow-hidden hover:border-dev-purple/50 transition-colors duration-500"
                    >
                        <div className="p-8 h-full flex flex-col">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-dev-border/50 rounded-lg">
                                    <Layers className="text-dev-cyan" size={24} />
                                </div>
                                <div className="flex gap-4">
                                    <a href={`https://github.com/MK-2110`} target="_blank" className="text-dev-muted hover:text-white transition-colors">
                                        <Github size={20} />
                                    </a>
                                    <button className="text-dev-muted hover:text-dev-purple transition-colors">
                                        <ExternalLink size={20} />
                                    </button>
                                </div>
                            </div>

                            <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-dev-purple transition-colors">
                                {project.name}
                            </h3>
                            <p className="text-sm font-mono text-dev-blue mb-4">{project.subtitle}</p>

                            <p className="text-dev-muted leading-relaxed mb-6 flex-grow">
                                {project.details}
                            </p>

                            <div className="flex flex-wrap gap-2 mt-auto mb-6">
                                {project.tech.split(',').map((tech, i) => (
                                    <span key={i} className="px-3 py-1 bg-white/5 border border-white/5 rounded-full text-xs font-mono text-dev-text">
                                        {tech.trim()}
                                    </span>
                                ))}
                            </div>

                            <Link to={`/project/${project.id || ''}`} className="w-full py-3 mt-auto bg-dev-border/50 text-center rounded border border-dev-border hover:bg-dev-purple hover:text-white hover:border-dev-purple transition-all duration-300 font-display font-medium tracking-wider text-sm">
                                READ FULL PROJECT INFO
                            </Link>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Projects;
