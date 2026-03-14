import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan/20 rounded-full blur-3xl animate-pulse-slow"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-magenta/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center px-4 py-2 rounded-full glass border-cyan/30 text-cyan mb-8">
                        <Sparkles className="w-4 h-4 mr-2" />
                        <span className="text-sm font-medium tracking-wide">Next-Gen Career Guidance</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold font-sora mb-6 leading-tight">
                        Unlock Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan to-magenta text-glow">Cosmic Potential</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-3xl mx-auto font-light">
                        Navigate your future with AI-powered counseling. Personalized courses, smart career paths, and instant guidance at lightspeed.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link to="/courses" className="group relative px-8 py-4 bg-cyan text-black font-bold rounded-full text-lg shadow-[0_0_30px_-5px_var(--color-cyan)] hover:shadow-[0_0_50px_-10px_var(--color-cyan)] transition-all duration-300">
                            <span className="relative z-10 flex items-center">
                                Explore Courses <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                            <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                        </Link>

                        <Link to="/counsellor" className="group px-8 py-4 glass rounded-full text-lg font-medium text-white hover:bg-white/10 transition-all duration-300 border border-white/10 hover:border-magenta/50">
                            Talk to AI Counsellor
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Decorative Grid or Particles could go here */}
            <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-deep-space to-transparent"></div>
        </div>
    );
};

export default Hero;
