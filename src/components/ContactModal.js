'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, MessageSquare, User, Check } from 'lucide-react';
import { useState } from 'react';

export default function ContactModal({ isOpen, onClose, product }) {
    const [status, setStatus] = useState('initial'); // initial, connecting, sent

    if (!isOpen || !product) return null;

    const handleConnect = () => {
        setStatus('connecting');
        setTimeout(() => {
            setStatus('sent');
        }, 1500);
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                    onClick={onClose}
                />

                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
                >
                    {/* Header */}
                    <div className="bg-emerald-600 p-6 flex justify-between items-start">
                        <div className="flex gap-4">
                            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white">
                                <User size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white">{product.farmer}</h3>
                                <p className="text-emerald-100 text-sm flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-200 animate-pulse" />
                                    Online Now
                                </p>
                            </div>
                        </div>
                        <button onClick={onClose} className="text-emerald-100 hover:text-white transition-colors">
                            <X size={20} />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                        {status === 'initial' ? (
                            <>
                                <div className="mb-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
                                    <p className="text-slate-500 text-sm mb-1">Inquiry about:</p>
                                    <div className="flex justify-between items-center">
                                        <h4 className="text-slate-900 font-bold text-lg">{product.name}</h4>
                                        <p className="text-emerald-700 font-bold bg-emerald-50 px-2 py-1 rounded">{product.price}</p>
                                    </div>
                                </div>

                                <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                                    Connect directly with the farmer to negotiate price, ask for more photos, or arrange transport.
                                </p>

                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        onClick={handleConnect}
                                        className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl transition-all shadow-lg shadow-emerald-200"
                                    >
                                        <MessageSquare size={18} /> Chat
                                    </button>
                                    <button
                                        onClick={handleConnect}
                                        className="flex items-center justify-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold py-3 px-4 rounded-xl transition-all"
                                    >
                                        <Phone size={18} /> Call
                                    </button>
                                </div>
                            </>
                        ) : status === 'connecting' ? (
                            <div className="py-8 text-center">
                                <div className="w-10 h-10 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                                <p className="text-slate-700 font-medium">Connecting to Farmer...</p>
                            </div>
                        ) : (
                            <div className="py-8 text-center">
                                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-600">
                                    <Check size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2">Request Sent!</h3>
                                <p className="text-slate-500 text-sm mb-6 max-w-xs mx-auto">
                                    {product.farmer} has received your interest and will contact you shortly.
                                </p>
                                <button
                                    onClick={onClose}
                                    className="text-emerald-600 font-semibold hover:text-emerald-800 transition-colors"
                                >
                                    Close Window
                                </button>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
