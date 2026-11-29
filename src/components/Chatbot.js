'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Vanakkam! I am AgriGenie. Ask me about crop prices, weather, or fertilizers in Tamil Nadu.", sender: 'bot' }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setIsTyping(true);

        // Simulate AI Response
        setTimeout(() => {
            const botResponse = generateResponse(input);
            setMessages(prev => [...prev, { id: Date.now() + 1, text: botResponse, sender: 'bot' }]);
            setIsTyping(false);
        }, 1500);
    };

    const generateResponse = (query) => {
        const lower = query.toLowerCase();
        if (lower.includes('price') || lower.includes('rate') || lower.includes('vilai')) {
            return "Current Market Prices in TN (Average):\n• Paddy (Ponni): ₹2,200/qtl\n• Turmeric (Erode): ₹8,500/qtl\n• Cotton: ₹5,800/qtl\n• Tomato: ₹25/kg";
        }
        if (lower.includes('weather') || lower.includes('rain') || lower.includes('mazhai')) {
            return "Weather Forecast (TN):\n• Delta Region: Light showers expected.\n• Coimbatore: Partly cloudy, 28°C.\n• Chennai: Sunny, humid.";
        }
        if (lower.includes('fertilizer') || lower.includes('uram')) {
            return "Recommended Fertilizers:\n• Paddy: Urea (Top dressing) at tillering stage.\n• Sugarcane: DAP basal application.\nAlways consult your local Agriculture Officer.";
        }
        if (lower.includes('hello') || lower.includes('hi') || lower.includes('vanakkam')) {
            return "Vanakkam! How can I help you with your farm today?";
        }
        return "I am learning! For now, I can tell you about prices, weather, and basic crop advice for Tamil Nadu.";
    };

    return (
        <>
            {/* Floating Toggle Button */}
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 w-14 h-14 bg-emerald-500 text-white rounded-full shadow-lg flex items-center justify-center z-50 hover:bg-emerald-600 transition-colors"
            >
                {isOpen ? <X /> : <MessageCircle />}
            </motion.button>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="fixed bottom-24 right-6 w-80 md:w-96 h-[500px] glass-panel bg-slate-900/90 border border-emerald-500/30 flex flex-col z-50 shadow-2xl overflow-hidden"
                    >
                        {/* Header */}
                        <div className="p-4 bg-emerald-600/20 border-b border-white/10 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center">
                                <Bot size={18} className="text-white" />
                            </div>
                            <div>
                                <h3 className="font-bold text-white">AgriGenie AI</h3>
                                <p className="text-xs text-emerald-200 flex items-center gap-1">
                                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> Online
                                </p>
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.sender === 'user'
                                                ? 'bg-emerald-600 text-white rounded-tr-none'
                                                : 'bg-slate-700/50 text-slate-200 rounded-tl-none border border-white/5'
                                            }`}
                                    >
                                        <p className="whitespace-pre-line">{msg.text}</p>
                                    </div>
                                </div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-slate-700/50 p-3 rounded-2xl rounded-tl-none border border-white/5 flex gap-1 items-center">
                                        <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
                                        <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-75" />
                                        <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-150" />
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-4 border-t border-white/10 bg-black/20">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Ask about prices, weather..."
                                    className="flex-1 bg-slate-800/50 border border-white/10 rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
                                />
                                <button
                                    onClick={handleSend}
                                    className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white hover:bg-emerald-600 transition-colors"
                                >
                                    <Send size={18} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
