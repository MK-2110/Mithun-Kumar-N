import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Github, Send } from 'lucide-react';
import { resumeData } from '../utils/data';

const Contact = () => {
    return (
        <div className="min-h-screen pt-24 pb-20 px-4 flex items-center justify-center">
            <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-5 gap-8 bg-dev-panel border border-dev-border rounded-2xl overflow-hidden shadow-2xl">

                {/* Info Side */}
                <div className="md:col-span-2 bg-dev-border/20 p-8 flex flex-col justify-between">
                    <div>
                        <h2 className="text-3xl font-display font-bold text-white mb-2">HELLO.</h2>
                        <p className="text-dev-muted mb-8 text-sm">Ready to start a project? Let's build something together.</p>

                        <div className="space-y-6">
                            <a href={`mailto:${resumeData.header.contact.email}`} className="flex items-center gap-3 text-sm text-dev-text hover:text-dev-cyan transition-colors">
                                <Mail size={16} /> {resumeData.header.contact.email}
                            </a>
                            <a href={`tel:${resumeData.header.contact.phone}`} className="flex items-center gap-3 text-sm text-dev-text hover:text-dev-cyan transition-colors">
                                <Phone size={16} /> {resumeData.header.contact.phone}
                            </a>
                            <div className="flex gap-4 mt-4">
                                <a href={`https://${resumeData.header.contact.linkedin}`} target="_blank" className="p-2 bg-white/5 rounded-lg hover:bg-dev-blue/20 hover:text-dev-blue transition-colors">
                                    <Linkedin size={20} />
                                </a>
                                <a href={`https://github.com/${resumeData.header.contact.github}`} target="_blank" className="p-2 bg-white/5 rounded-lg hover:bg-white/20 transition-colors">
                                    <Github size={20} />
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="mt-12 md:mt-0">
                        <div className="w-16 h-1 bg-gradient-to-r from-dev-purple to-dev-blue rounded-full" />
                    </div>
                </div>

                {/* Form Side */}
                <div className="md:col-span-3 p-8">
                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs font-mono text-dev-muted">NAME</label>
                                <input type="text" className="w-full bg-black border border-dev-border rounded p-3 text-white focus:border-dev-purple outline-none transition-colors" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-mono text-dev-muted">EMAIL</label>
                                <input type="email" className="w-full bg-black border border-dev-border rounded p-3 text-white focus:border-dev-purple outline-none transition-colors" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-mono text-dev-muted">MESSAGE</label>
                            <textarea rows="4" className="w-full bg-black border border-dev-border rounded p-3 text-white focus:border-dev-purple outline-none transition-colors resize-none mb-2" />
                        </div>
                        <button className="w-full py-4 bg-dev-text text-black font-bold font-display tracking-widest hover:bg-white transition-colors flex items-center justify-center gap-2">
                            SEND MESSAGE <Send size={16} />
                        </button>
                    </form>
                </div>

            </div>
        </div>
    );
};

export default Contact;
