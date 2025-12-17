import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Github, ExternalLink, Calendar, Award, Layers } from 'lucide-react';
import { resumeData } from '../utils/data';

const ProjectDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const project = resumeData.projects.find(p => p.id === id);

    useEffect(() => {
        if (!project) {
            navigate('/projects');
        }
        window.scrollTo(0, 0);
    }, [id, project, navigate]);

    if (!project) return null;

    return (
        <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="mb-8"
            >
                <Link to="/projects" className="inline-flex items-center gap-2 text-dev-muted hover:text-white transition-colors font-mono text-sm">
                    <ArrowLeft size={16} /> BACK TO PROJECTS
                </Link>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-dev-panel/50 border border-dev-border rounded-2xl overflow-hidden p-8 md:p-12 relative"
            >
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 p-4 opacity-5">
                    <Layers size={200} />
                </div>

                <div className="relative z-10">
                    <h1 className="text-4xl md:text-6xl font-display font-bold mb-4 leading-tight">
                        {project.name}
                    </h1>
                    <p className="text-xl text-dev-purple font-mono mb-8">{project.subtitle}</p>

                    <div className="flex flex-wrap gap-4 mb-10">
                        {project.tech.split(',').map((tech, i) => (
                            <span key={i} className="px-4 py-2 bg-black border border-dev-border rounded-lg text-sm text-dev-text font-mono">
                                {tech.trim()}
                            </span>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 border-t border-dev-border pt-10">
                        <div className="lg:col-span-2 space-y-6">
                            <h3 className="text-2xl font-display font-bold text-white">PROJECT OVERVIEW</h3>
                            <div className="prose prose-invert max-w-none text-dev-muted space-y-4">
                                {project.longDescription && project.longDescription.map((desc, i) => (
                                    <p key={i} className="leading-relaxed flex gap-3">
                                        <span className="text-dev-purple font-bold">›</span>
                                        {desc}
                                    </p>
                                ))}
                                {!project.longDescription && <p>{project.details}</p>}
                            </div>
                        </div>

                        <div className="space-y-8">
                            {project.achievements && (
                                <div className="bg-dev-blue/10 border border-dev-blue/20 rounded-xl p-6">
                                    <div className="flex items-center gap-2 text-dev-blue font-bold mb-4 font-display">
                                        <Award size={20} /> RECOGNITION
                                    </div>
                                    <ul className="space-y-3">
                                        {project.achievements.map((achievement, i) => (
                                            <li key={i} className="text-sm text-dev-text leading-snug">
                                                {achievement}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            <div>
                                <h4 className="font-mono text-sm text-dev-muted mb-4 uppercase tracking-wider">Links & Resources</h4>
                                <div className="flex flex-col gap-3">
                                    <a href="#" className="flex items-center gap-3 p-3 bg-white/5 rounded hover:bg-white/10 transition-colors text-white">
                                        <Github size={18} /> View Source Code
                                    </a>
                                    <a href="#" className="flex items-center gap-3 p-3 bg-dev-purple/20 rounded hover:bg-dev-purple/30 transition-colors text-white border border-dev-purple/50">
                                        <ExternalLink size={18} /> Live Deployment
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default ProjectDetails;
