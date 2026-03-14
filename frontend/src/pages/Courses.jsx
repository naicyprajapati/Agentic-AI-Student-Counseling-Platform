import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import CourseCard from '../components/CourseCard';
import { getCourses } from '../services/api';
import { Search, Filter, Rocket } from 'lucide-react';

const Courses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCourses = async () => {
            setError(null);
            try {
                const data = await getCourses();
                if (data) {
                    setCourses(data);
                } else {
                    setError("Unable to reach the intelligence matrix. Please check your connection.");
                }
            } catch (e) {
                console.error("API Error:", e);
                setError("A system glitch occurred. Our cosmic engineers are on it.");
            } finally {
                setLoading(false);
            }
        };
        fetchCourses();
    }, []);

    const filteredCourses = courses.filter(course =>
        course.course_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                <div className="max-w-2xl">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 text-cyan font-bold uppercase tracking-[0.2em] text-xs mb-4"
                    >
                        <Rocket className="w-4 h-4" />
                        Elite Programs
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-bold font-sora mb-6 leading-tight">
                        Propel Your Career into <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan to-magenta text-glow">The Digital Future</span>
                    </h2>
                    <p className="text-gray-400 text-lg font-light leading-relaxed">
                        Curated by experts. Guided by intelligence. Our masterclasses are designed for the visionaries of tomorrow.
                    </p>
                </div>

                {/* Search & Filter (Simplified for UI feel) */}
                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-cyan transition-colors" />
                        <input
                            type="text"
                            placeholder="Search courses..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-2xl pl-11 pr-6 py-3.5 text-sm focus:outline-none focus:border-cyan/50 focus:ring-1 focus:ring-cyan/50 transition-all min-w-[300px]"
                        />
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-32 space-y-4">
                    <div className="w-12 h-12 border-4 border-cyan/20 border-t-cyan rounded-full animate-spin"></div>
                    <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">Synchronizing Database...</p>
                </div>
            ) : error ? (
                <div className="flex flex-col items-center justify-center py-20 glass rounded-3xl border-red-500/20 bg-red-500/5">
                    <p className="text-red-400 font-medium mb-4">{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="px-6 py-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all text-gray-400 text-sm"
                    >
                        Retry Transmission
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {filteredCourses.length > 0 ? (
                        filteredCourses.map((course, index) => (
                            <CourseCard key={course.id} course={course} index={index} />
                        ))
                    ) : (
                        <div className="col-span-full text-center py-20 glass rounded-3xl border-white/5">
                            <p className="text-gray-500">No courses found matching your criteria.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Courses;
