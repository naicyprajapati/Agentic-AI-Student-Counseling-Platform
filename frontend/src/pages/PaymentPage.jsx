import { CreditCard, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

const PaymentPage = () => {
    return (
        <div className="min-h-screen pt-24 pb-12 flex items-center justify-center px-4">
            <div className="glass-card max-w-md w-full p-8 rounded-2xl border border-white/10 relative overflow-hidden">
                {/* Background Glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan/10 rounded-full blur-2xl -mr-16 -mt-16"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-magenta/10 rounded-full blur-2xl -ml-16 -mb-16"></div>

                <div className="text-center mb-8 relative z-10">
                    <div className="w-20 h-20 bg-gradient-to-br from-cyan/20 to-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-cyan/20 ring-4 ring-cyan/5 shadow-[0_0_20px_-5px_var(--color-cyan)]">
                        <CreditCard className="w-10 h-10 text-cyan" />
                    </div>
                    <h2 className="text-2xl font-bold font-sora">Secure Payment</h2>
                    <p className="text-gray-400 mt-2">Complete your booking for AI Counseling</p>
                </div>

                <div className="bg-black/20 rounded-xl p-6 mb-8 border border-white/5 space-y-3">
                    <div className="flex justify-between text-sm text-gray-300">
                        <span>Service</span>
                        <span className="font-medium text-white">Career Counseling</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-300">
                        <span>Date</span>
                        <span className="font-medium text-white">Feb 24, 2026</span>
                    </div>
                    <div className="h-px bg-white/10 my-2"></div>
                    <div className="flex justify-between text-base">
                        <span className="text-gray-400">Total</span>
                        <span className="text-xl font-bold text-cyan text-glow">$49.00</span>
                    </div>
                </div>

                <button className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan to-magenta text-black font-bold text-lg mb-6 shadow-lg hover:shadow-[0_0_25px_-5px_var(--color-magenta)] transition-all transform hover:-translate-y-0.5">
                    Pay with Stripe
                </button>

                <div className="flex items-center justify-center text-xs text-gray-500 gap-2">
                    <Lock className="w-3 h-3" />
                    <span>256-bit SSL Encrypted Transaction</span>
                </div>
            </div>
        </div>
    );
};
export default PaymentPage;
