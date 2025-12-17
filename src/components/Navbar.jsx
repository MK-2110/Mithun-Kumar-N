import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    const navItems = [
        { path: '/', label: 'HOME' },
        { path: '/about', label: 'ABOUT' },
        { path: '/internships', label: 'INTERNSHIPS' },
        { path: '/projects', label: 'PROJECTS' },
        { path: '/contact', label: 'CONTACT' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-dev-dark/80 backdrop-blur-md border-b border-dev-border' : 'bg-transparent'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <NavLink to="/" className="flex-shrink-0 flex items-center gap-2 group">
                        <div className="w-10 h-10 bg-dev-panel border border-dev-border rounded-lg flex items-center justify-center group-hover:border-dev-purple transition-colors">
                            <Terminal className="text-dev-purple" size={20} />
                        </div>
                        <div className="flex flex-col">
                            <span className="font-display text-lg font-bold tracking-wider text-white">MITHUN KUMAR N</span>
                            <span className="text-[10px] font-mono text-dev-muted tracking-widest">DEVELOPER</span>
                        </div>
                    </NavLink>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-center space-x-8">
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    className={({ isActive }) =>
                                        `font-mono text-xs tracking-widest transition-all duration-300 relative py-2 ${isActive ? 'text-dev-cyan' : 'text-dev-muted hover:text-white'}`
                                    }
                                >
                                    {({ isActive }) => (
                                        <>
                                            <span className="relative z-10">{'// '}{item.label}</span>
                                            {isActive && (
                                                <motion.div
                                                    layoutId="nav-underline"
                                                    className="absolute left-0 bottom-0 w-full h-[1px] bg-dev-cyan"
                                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                                />
                                            )}
                                        </>
                                    )}
                                </NavLink>
                            ))}
                        </div>
                    </div>

                    <div className="md:hidden">
                        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white p-2">
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-dev-panel border-b border-dev-border overflow-hidden"
                    >
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={({ isActive }) =>
                                        `block px-3 py-4 text-base font-mono tracking-wider w-full text-left border-l-2 transition-all ${isActive ? 'border-dev-cyan bg-dev-border/50 text-white' : 'border-transparent text-dev-muted hover:text-white hover:bg-white/5'}`
                                    }
                                >
                                    {item.label}
                                </NavLink>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
