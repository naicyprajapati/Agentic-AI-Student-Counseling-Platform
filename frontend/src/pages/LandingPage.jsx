import Hero from '../components/Hero';
import { motion } from 'framer-motion';
import { Shield, Zap, Globe } from 'lucide-react';

const LandingPage = () => {
    return (
        <div>
            <Hero />
            {/* Features Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            viewport={{ once: true }}
                            className="glass p-8 rounded-2xl border border-white/5 hover:border-cyan/30 transition-colors group"
                        >
                            <div className="w-14 h-14 bg-cyan/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-cyan/20 transition-colors">
                                <Zap className="w-8 h-8 text-cyan" />
                            </div>
                            <h3 className="text-xl font-bold font-sora mb-2">Instant Analysis</h3>
                            <p className="text-gray-400 font-light">AI-driven career path analysis and personalized recommendations in milliseconds.</p>
                        </motion.div>

                        {/* Feature 2 */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            viewport={{ once: true }}
                            className="glass p-8 rounded-2xl border border-white/5 hover:border-magenta/30 transition-colors group"
                        >
                            <div className="w-14 h-14 bg-magenta/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-magenta/20 transition-colors">
                                <Shield className="w-8 h-8 text-magenta" />
                            </div>
                            <h3 className="text-xl font-bold font-sora mb-2">Verified Courses</h3>
                            <p className="text-gray-400 font-light">Top-tier curriculum vetted by industry experts to ensure career readiness.</p>
                        </motion.div>

                        {/* Feature 3 */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            viewport={{ once: true }}
                            className="glass p-8 rounded-2xl border border-white/5 hover:border-purple-500/30 transition-colors group"
                        >
                            <div className="w-14 h-14 bg-purple-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-500/20 transition-colors">
                                <Globe className="w-8 h-8 text-purple-500" />
                            </div>
                            <h3 className="text-xl font-bold font-sora mb-2">Global Access</h3>
                            <p className="text-gray-400 font-light">Learn from anywhere, anytime, at your own pace with our distributed learning network.</p>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};
export default LandingPage;
