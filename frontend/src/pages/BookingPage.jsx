import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, User, Book, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BookingPage = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '', email: '', course: '', date: '', time: ''
    });

    const steps = [
        { id: 1, title: 'Personal Details', icon: User },
        { id: 2, title: 'Select Course', icon: Book },
        { id: 3, title: 'Schedule Session', icon: Calendar },
    ];

    const handleNext = () => {
        if (step < 3) setStep(step + 1);
        else navigate('/payment');
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
            <div className="w-full max-w-2xl">
                {/* Progress Bar */}
                <div className="mb-12 relative">
                    <div className="flex justify-between items-center relative z-10 px-4">
                        {steps.map((s) => (
                            <div key={s.id} className="flex flex-col items-center">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 border-2 ${step >= s.id ? 'bg-cyan text-black border-cyan shadow-[0_0_15px_-5px_var(--color-cyan)]' : 'bg-charcoal border-white/10 text-gray-500'}`}>
                                    {step > s.id ? <Check className="w-6 h-6" /> : <s.icon className="w-5 h-5" />}
                                </div>
                                <span className={`mt-3 text-sm font-medium transition-colors ${step >= s.id ? 'text-cyan' : 'text-gray-500'}`}>{s.title}</span>
                            </div>
                        ))}
                    </div>
                    {/* Progress Line */}
                    <div className="absolute top-6 left-12 right-12 h-0.5 bg-white/10 -z-0">
                        <div
                            className="h-full bg-cyan transition-all duration-500 ease-out"
                            style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
                        ></div>
                    </div>
                </div>

                <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="glass-card p-8 rounded-2xl border border-white/10 shadow-2xl"
                >
                    <h2 className="text-2xl font-bold font-sora mb-6">{steps[step - 1].title}</h2>

                    {step === 1 && (
                        <div className="space-y-6">
                            <div>
                                <label className="block text-gray-400 text-sm mb-2 font-medium">Full Name</label>
                                <input
                                    type="text"
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan/50 focus:ring-1 focus:ring-cyan/50 outline-none transition-all text-white placeholder-gray-600"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-gray-400 text-sm mb-2 font-medium">Email Address</label>
                                <input
                                    type="email"
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan/50 focus:ring-1 focus:ring-cyan/50 outline-none transition-all text-white placeholder-gray-600"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="grid grid-cols-1 gap-4">
                            {['AI Engineering', 'Data Science', 'Cybersecurity'].map(course => (
                                <button
                                    key={course}
                                    onClick={() => setFormData({ ...formData, course })}
                                    className={`p-4 rounded-xl border text-left transition-all flex justify-between items-center group ${formData.course === course ? 'bg-cyan/10 border-cyan text-cyan shadow-[0_0_10px_-5px_var(--color-cyan)]' : 'bg-black/20 border-white/10 hover:border-cyan/50 hover:bg-white/5'}`}
                                >
                                    <span className="font-medium">{course}</span>
                                    {formData.course === course && <Check className="w-5 h-5 text-cyan" />}
                                </button>
                            ))}
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-6">
                            <div>
                                <label className="block text-gray-400 text-sm mb-2 font-medium">Select Date</label>
                                <input
                                    type="date"
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan/50 focus:ring-1 focus:ring-cyan/50 outline-none transition-all text-white scheme-dark"
                                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-gray-400 text-sm mb-2 font-medium">Select Time</label>
                                <input
                                    type="time"
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan/50 focus:ring-1 focus:ring-cyan/50 outline-none transition-all text-white scheme-dark"
                                    onChange={e => setFormData({ ...formData, time: e.target.value })}
                                />
                            </div>
                        </div>
                    )}

                    <div className="flex justify-between mt-10">
                        <button
                            onClick={handleBack}
                            disabled={step === 1}
                            className={`px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-colors font-medium ${step === 1 ? 'opacity-50 cursor-not-allowed text-gray-600' : 'text-gray-300'}`}
                        >
                            Back
                        </button>
                        <button
                            onClick={handleNext}
                            className="px-8 py-3 rounded-xl bg-gradient-to-r from-cyan to-blue-500 text-black font-bold shadow-lg hover:shadow-[0_0_20px_-5px_var(--color-cyan)] transition-all transform hover:-translate-y-0.5"
                        >
                            {step === 3 ? 'Proceed to Payment' : 'Next Step'}
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};
export default BookingPage;
