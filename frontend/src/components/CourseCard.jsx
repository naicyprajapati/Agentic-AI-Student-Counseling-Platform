import { motion } from 'framer-motion';
import { Clock, BookOpen, Star, ArrowRight } from 'lucide-react';
import { createCheckoutSession } from '../services/api';
import { useState } from 'react';

const CourseCard = ({ course, index }) => {
    const [loading, setLoading] = useState(false);

    const handleEnroll = async () => {
        setLoading(true);
        try {
            const session = await createCheckoutSession({
                course_id: course.id,
                course_name: course.course_name || course.title,
                amount: course.fees || 499
            });
            if (session?.url) {
                window.location.href = session.url;
            }
        } catch (error) {
            console.error("Enrollment failed:", error);
            alert("Failed to start checkout. Check console for details.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -8 }}
            className="group relative glass-card rounded-3xl overflow-hidden flex flex-col h-full hover:shadow-[0_20px_50px_-12px_rgba(0,240,255,0.2)]"
        >
            {/* Course Image */}
            <div className="h-56 relative overflow-hidden">
                <img
                    src={course.image_url || "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"}
                    alt={course.course_name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 course-image-overlay opacity-60"></div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-cyan/20 backdrop-blur-md border border-cyan/30 text-cyan text-xs font-bold tracking-tight uppercase">
                        {course.category || "AI Tech"}
                    </span>
                </div>
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold font-sora leading-tight group-hover:text-cyan transition-colors">
                        {course.course_name || course.title}
                    </h3>
                    <div className="flex items-center gap-1 text-yellow-400 bg-yellow-400/10 px-2 py-0.5 rounded-lg border border-yellow-400/20">
                        <Star className="w-3 h-3 fill-current" />
                        <span className="text-xs font-bold">{course.rating || "4.8"}</span>
                    </div>
                </div>

                <p className="text-gray-400 text-sm mb-6 line-clamp-2 leading-relaxed font-light">
                    {course.description || "Master cutting-edge skills with our industry-leading curriculum and AI-powered guidance."}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center gap-2 text-gray-400">
                        <div className="p-1.5 rounded-lg bg-white/5">
                            <Clock className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs font-medium">{course.duration || "12 Weeks"}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                        <div className="p-1.5 rounded-lg bg-white/5">
                            <BookOpen className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs font-medium">{course.lesson_count || 24} Lessons</span>
                    </div>
                </div>

                <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                    <div>
                        <span className="text-xs text-gray-500 block uppercase tracking-wider font-bold">Total Fees</span>
                        <span className="text-2xl font-bold text-white font-sora">${course.fees || 499}</span>
                    </div>
                    <button
                        onClick={handleEnroll}
                        disabled={loading}
                        className="group/btn relative px-6 py-3 rounded-2xl bg-cyan text-black font-bold text-sm shadow-[0_0_20px_-5px_var(--color-cyan)] hover:shadow-[0_0_30px_-5px_var(--color-cyan)] transition-all flex items-center gap-2 disabled:opacity-50"
                    >
                        {loading ? "Processing..." : (
                            <>
                                Enroll Now <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                            </>
                        )}
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default CourseCard;
