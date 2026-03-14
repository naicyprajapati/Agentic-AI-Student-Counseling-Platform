import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Bot } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Courses', path: '/courses' },
        { name: 'AI Counsellor', path: '/counsellor' },
        { name: 'Dashboard', path: '/dashboard' },
    ];

    return (
        <nav className="fixed top-0 left-0 w-full z-50 glass border-b border-white/5 bg-deep-space/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className="relative">
                            <div className="absolute -inset-1 bg-gradient-to-r from-cyan to-magenta rounded-full blur opacity-25 group-hover:opacity-75 transition duration-500"></div>
                            <Bot className="relative w-8 h-8 text-cyan" />
                        </div>
                        <span className="text-xl font-bold font-sora tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 group-hover:from-cyan group-hover:to-magenta transition-all duration-300">
                            Nexus<span className="text-cyan">AI</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="relative px-2 py-1 text-sm font-medium transition-colors duration-300 hover:text-cyan"
                            >
                                <span className={location.pathname === link.path ? 'text-cyan text-glow' : 'text-gray-300'}>
                                    {link.name}
                                </span>
                                {location.pathname === link.path && (
                                    <motion.div
                                        layoutId="navbar-indicator"
                                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan shadow-neon-cyan"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                            </Link>
                        ))}
                        <Link to="/booking" className="px-6 py-2 rounded-full bg-cyan/10 border border-cyan/50 text-cyan hover:bg-cyan hover:text-black transition-all duration-300 font-medium text-sm tracking-wide shadow-[0_0_15px_-5px_var(--color-cyan)]">
                            Get Started
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white">
                            {isOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass border-b border-white/5 overflow-hidden"
                    >
                        <div className="px-4 py-6 space-y-4 flex flex-col items-center">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={`text-lg font-medium ${location.pathname === link.path ? 'text-cyan' : 'text-gray-300'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link to="/booking" onClick={() => setIsOpen(false)} className="w-full max-w-xs px-6 py-3 text-center rounded-full bg-gradient-to-r from-cyan to-blue-500 text-black font-bold">
                                Get Started
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
