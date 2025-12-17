import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Database, Layout } from 'lucide-react';
import { Link } from 'react-router-dom';
import AbstractBg from '../assets/abstract-bg.png';

const Home = () => {
    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <img
                    src={AbstractBg}
                    alt="Abstract Tech Background"
                    className="w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dev-dark via-dev-dark/80 to-transparent" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-dev-border bg-dev-panel/50 backdrop-blur-md mb-8">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-xs font-mono text-dev-muted tracking-widest">SYSTEM ONLINE v2.0</span>
                    </div>

                    <h1 className="text-4xl md:text-7xl font-display font-bold mb-6 tracking-tight">
                        BUILDING SCALABLE <br />
                        <span className="text-gradient">DIGITAL SOLUTIONS</span>
                    </h1>

                    <p className="text-lg md:text-xl text-dev-muted max-w-2xl mx-auto mb-10 font-light leading-relaxed">
                        <span className="text-dev-purple mx-2"></span> Full Stack Developer building scalable applications and immersive user experiences.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                        <Link to="/projects" className="group relative px-8 py-4 bg-dev-text text-black font-bold font-display tracking-wider overflow-hidden rounded-lg">
                            <span className="relative z-10 flex items-center gap-2">
                                VIEW PROJECTS <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </span>
                            <div className="absolute inset-0 bg-dev-blue transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 z-0" />
                            <span className="absolute inset-0 z-10 flex items-center gap-2 justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                VIEW PROJECTS <ArrowRight size={20} />
                            </span>
                        </Link>

                        <Link to="/about" className="px-8 py-4 border border-dev-border text-dev-text font-mono text-sm hover:bg-white/5 transition-colors rounded-lg tracking-widest">
                            Docs & Bio
                        </Link>
                    </div>
                </motion.div>

                {/* Tech Stack Ticker (Static for now, could be marquee) */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="mt-24 pt-8 border-t border-dev-border/30 flex flex-wrap justify-center gap-12 text-dev-muted opacity-50 grayscale hover:grayscale-0 transition-all duration-500"
                >
                    <div className="flex items-center gap-3"><Code size={24} /><span className="font-display font-bold">REACT</span></div>
                    <div className="flex items-center gap-3"><Database size={24} /><span className="font-display font-bold">NODE.JS</span></div>
                    <div className="flex items-center gap-3"><Layout size={24} /><span className="font-display font-bold">PYTHON</span></div>
                    <div className="flex items-center gap-3"><Code size={24} /><span className="font-display font-bold">JAVA</span></div>
                </motion.div>
            </div>
        </div>
    );
};

export default Home;
