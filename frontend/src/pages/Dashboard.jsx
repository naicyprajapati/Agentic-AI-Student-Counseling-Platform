import { BookOpen, Calendar, Award, TrendingUp } from 'lucide-react';

const Dashboard = () => {
    const stats = [
        { title: 'Courses in Progress', value: '2', icon: BookOpen, color: 'text-cyan' },
        { title: 'Completed', value: '12', icon: Award, color: 'text-magenta' },
        { title: 'Upcoming Sessions', value: '1', icon: Calendar, color: 'text-purple-500' },
        { title: 'Learning Hours', value: '48h', icon: TrendingUp, color: 'text-green-400' },
    ];

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="mb-10">
                <h1 className="text-3xl font-bold font-sora">Student Dashboard</h1>
                <p className="text-gray-400 mt-1">Welcome back, Alex. Ready to continue your journey?</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {stats.map((stat, idx) => (
                    <div key={idx} className={`glass-card p-6 rounded-2xl border border-white/10 hover:border-cyan/30 transition-all group`}>
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <p className="text-gray-400 text-sm font-medium">{stat.title}</p>
                                <h3 className="text-3xl font-bold mt-1 font-sora text-white">{stat.value}</h3>
                            </div>
                            <div className={`p-3 rounded-xl bg-white/5 ${stat.color} group-hover:scale-110 transition-transform shadow-inner`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Active Course */}
                <div className="lg:col-span-2 glass-card p-8 rounded-2xl border border-white/10">
                    <h3 className="text-xl font-bold font-sora mb-6">Current Progress</h3>
                    <div className="space-y-8">
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="font-medium text-lg">AI Engineering Mastery</span>
                                <span className="text-cyan font-bold">75%</span>
                            </div>
                            <div className="h-3 bg-black/40 rounded-full overflow-hidden border border-white/5">
                                <div className="h-full bg-cyan w-3/4 rounded-full shadow-[0_0_15px_-2px_var(--color-cyan)] relative">
                                    <div className="absolute inset-0 bg-white/20"></div>
                                </div>
                            </div>
                            <p className="text-xs text-gray-500 mt-2">Module 8: Advanced Neural Networks</p>
                        </div>
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="font-medium text-lg">Data Science Fundamentals</span>
                                <span className="text-magenta font-bold">30%</span>
                            </div>
                            <div className="h-3 bg-black/40 rounded-full overflow-hidden border border-white/5">
                                <div className="h-full bg-magenta w-[30%] rounded-full shadow-[0_0_15px_-2px_var(--color-magenta)] relative">
                                    <div className="absolute inset-0 bg-white/20"></div>
                                </div>
                            </div>
                            <p className="text-xs text-gray-500 mt-2">Module 3: Statistical Analysis</p>
                        </div>
                    </div>
                </div>

                {/* Upcoming Schedule */}
                <div className="glass-card p-8 rounded-2xl border border-white/10">
                    <h3 className="text-xl font-bold font-sora mb-6">Upcoming Sessions</h3>
                    <div className="space-y-4">
                        <div className="p-4 bg-white/5 rounded-xl border border-white/5 hover:border-cyan/30 transition-colors cursor-pointer">
                            <div className="flex items-center gap-3 mb-2">
                                <Calendar className="w-4 h-4 text-cyan" />
                                <span className="text-sm font-medium text-cyan">Tomorrow, 10:00 AM</span>
                            </div>
                            <h4 className="font-medium">Career Counseling</h4>
                            <p className="text-xs text-gray-400 mt-1">with NexusAI Bot</p>
                        </div>
                        <div className="p-4 bg-white/5 rounded-xl border border-white/5 hover:border-magenta/30 transition-colors cursor-pointer">
                            <div className="flex items-center gap-3 mb-2">
                                <Calendar className="w-4 h-4 text-magenta" />
                                <span className="text-sm font-medium text-magenta">Feb 28, 2:00 PM</span>
                            </div>
                            <h4 className="font-medium">Live Q\&A: AI Ethics</h4>
                            <p className="text-xs text-gray-400 mt-1">Group Session</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Dashboard;
