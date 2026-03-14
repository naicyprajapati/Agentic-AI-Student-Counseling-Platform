import { motion } from 'framer-motion';
import { Bot, User } from 'lucide-react';

const ChatMessage = ({ msg }) => {
    const isBot = msg.type === 'bot';

    return (
        <motion.div
            initial={{ opacity: 0, x: isBot ? -20 : 20, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            className={`flex w-full mb-6 ${isBot ? 'justify-start' : 'justify-end'}`}
        >
            <div className={`flex max-w-[85%] ${isBot ? 'flex-row' : 'flex-row-reverse'} gap-3`}>
                {/* Avatar */}
                <div className={`shrink-0 w-8 h-8 rounded-xl flex items-center justify-center border ${isBot ? 'bg-cyan/10 border-cyan/30 text-cyan' : 'bg-magenta/10 border-magenta/30 text-magenta'
                    }`}>
                    {isBot ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
                </div>

                {/* Bubble */}
                <div className="flex flex-col gap-1">
                    <div className={`px-4 py-3 rounded-2xl shadow-sm text-sm leading-relaxed ${isBot
                            ? 'bg-white/5 text-gray-200 rounded-tl-none border border-white/5'
                            : 'bg-gradient-to-br from-cyan/20 to-blue-500/20 text-cyan-50 rounded-tr-none border border-cyan/20'
                        }`}>
                        {msg.text}
                    </div>

                    {/* Timestamp or Status (Optional) */}
                    <span className={`text-[10px] text-gray-500 font-bold uppercase tracking-widest ${isBot ? 'text-left' : 'text-right'}`}>
                        {isBot ? 'NexusAI' : 'You'}
                    </span>
                </div>
            </div>
        </motion.div>
    );
};

export default ChatMessage;
