import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, Loader2 } from 'lucide-react';
import { chatWithAI } from '../services/api';
import ChatMessage from './ChatMessage';

const ChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isTyping, setIsTyping] = useState(false);
    const [messages, setMessages] = useState([
        { type: 'bot', text: 'Hello! I am NexusAI, your intelligence guide. How can I help you today?' }
    ]);
    const [input, setInput] = useState('');
    const scrollRef = useRef(null);

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = input;
        setMessages(prev => [...prev, { type: 'user', text: userMsg }]);
        setInput('');
        setIsTyping(true);

        try {
            const response = await chatWithAI(userMsg);

            if (response && response.error) {
                setMessages(prev => [...prev, { type: 'bot', text: `NexusAI Error: ${response.error}. Please check if the backend is active.` }]);
            } else if (response && response.recommendations && response.recommendations.length > 0) {
                const recText = `I found some great options for you: ${response.recommendations.map(r => r.course).join(', ')}. Which one would you like to explore?`;
                setMessages(prev => [...prev, { type: 'bot', text: recText }]);
            } else {
                setMessages(prev => [...prev, { type: 'bot', text: "I've analyzed your interest. We have specialized programs for you. Would you like to view our catalog?" }]);
            }
        } catch (error) {
            setMessages(prev => [...prev, { type: 'bot', text: "Critical Error: Cannot reach NexusAI matrix. Check your console for details." }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="absolute bottom-20 right-0 w-80 sm:w-96 glass-card rounded-[2rem] overflow-hidden shadow-2xl border border-white/10 flex flex-col h-[600px] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)]"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-cyan/10 to-magenta/10 p-6 border-b border-white/5 flex justify-between items-center backdrop-blur-3xl">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-cyan/10 border border-cyan/20 flex items-center justify-center">
                                    <Bot className="w-6 h-6 text-cyan" />
                                </div>
                                <div>
                                    <h3 className="font-bold font-sora text-sm">NexusAI Assistant</h3>
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Online & Ready</span>
                                    </div>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-white/5 transition-colors">
                                <X className="w-4 h-4 text-gray-400" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div
                            ref={scrollRef}
                            className="flex-1 overflow-y-auto p-6 space-y-2 scroll-smooth scrollbar-thin scrollbar-thumb-white/10"
                        >
                            {messages.map((msg, idx) => (
                                <ChatMessage key={idx} msg={msg} />
                            ))}

                            {isTyping && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="flex justify-start items-center gap-2 text-gray-500 text-xs font-medium ml-11 py-2"
                                >
                                    <Loader2 className="w-3 h-3 animate-spin text-cyan" />
                                    NexusAI is thinking...
                                </motion.div>
                            )}
                        </div>

                        {/* Input */}
                        <div className="p-6 bg-deep-space/50 backdrop-blur-md border-t border-white/5">
                            <div className="relative flex items-center">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Ask NexusAI anything..."
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl pl-5 pr-14 py-3.5 text-sm focus:outline-none focus:border-cyan/50 focus:ring-1 focus:ring-cyan/50 transition-all text-white placeholder-gray-500"
                                />
                                <button
                                    onClick={handleSend}
                                    disabled={!input.trim() || isTyping}
                                    className="absolute right-2 p-2.5 bg-cyan text-black rounded-xl hover:scale-105 transition-all disabled:opacity-50 disabled:grayscale"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                            <p className="text-[10px] text-gray-500 text-center mt-3 font-semibold uppercase tracking-tighter">
                                AI can make mistakes. Verify important info.
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`relative w-16 h-16 rounded-2xl shadow-[0_0_30px_-5px_var(--color-cyan)] flex items-center justify-center transition-all duration-500 border overflow-hidden ${isOpen
                    ? 'bg-charcoal border-white/10 text-gray-400'
                    : 'bg-cyan border-cyan/50 text-black'
                    }`}
            >
                <AnimatePresence mode="wait">
                    {isOpen ? (
                        <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                            <X className="w-7 h-7" />
                        </motion.div>
                    ) : (
                        <motion.div key="msg" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 1.5, opacity: 0 }}>
                            <MessageSquare className="w-7 h-7" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>
        </div>
    );
};

export default ChatWidget;
