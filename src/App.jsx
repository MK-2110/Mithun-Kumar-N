import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Internships from './pages/Internships';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';
import Contact from './pages/Contact';
import { AnimatePresence } from 'framer-motion';

// Scroll to top on route change
const ScrollToTop = () => {
    const { pathname } = useLocation();
    React.useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}

function App() {
    return (
        <BrowserRouter>
            <div className="bg-dev-dark min-h-screen text-dev-text font-sans">
                <ScrollToTop />
                <Navbar />

                <main className="relative z-10">
                    <AnimatePresence mode="wait">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/internships" element={<Internships />} />
                            <Route path="/projects" element={<Projects />} />
                            <Route path="/project/:id" element={<ProjectDetails />} />
                            <Route path="/contact" element={<Contact />} />
                        </Routes>
                    </AnimatePresence>
                </main>

                <footer className="py-8 text-center border-t border-dev-border mt-12 bg-dev-panel">
                    <p className="font-mono text-xs text-dev-muted">
                        DESIGNED & DEVELOPED BY MITHUN KUMAR N <span className="text-dev-purple mx-2">//</span> 2025
                    </p>
                </footer>
            </div>
        </BrowserRouter>
    );
}

export default App;
