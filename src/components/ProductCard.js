'use client';
import { motion } from 'framer-motion';
import { ShieldCheck, MapPin, User, ArrowRight, Star } from 'lucide-react';
import { useState } from 'react';
import ContactModal from './ContactModal';

export default function ProductCard({ product, index }) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="professional-card overflow-hidden group hover:shadow-lg transition-all duration-300"
            >
                <div className="h-48 bg-slate-200 relative bg-cover bg-center" style={{ backgroundImage: `url(${product.image})` }}>
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 text-xs font-bold text-emerald-700 border border-emerald-100 shadow-sm">
                        <ShieldCheck size={14} /> AI Verified
                    </div>
                </div>

                <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <h3 className="text-xl font-bold truncate text-slate-900 group-hover:text-emerald-700 transition-colors">{product.name}</h3>
                            <div className="flex items-center gap-1 text-xs text-amber-500 mt-1">
                                <Star size={12} fill="currentColor" />
                                <Star size={12} fill="currentColor" />
                                <Star size={12} fill="currentColor" />
                                <Star size={12} fill="currentColor" />
                                <Star size={12} fill="currentColor" />
                                <span className="text-slate-500 ml-1">(4.9)</span>
                            </div>
                        </div>
                        <span className="text-emerald-700 font-bold bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100">{product.price}</span>
                    </div>

                    <div className="flex flex-col gap-2 text-sm text-slate-500 mb-6 border-b border-slate-100 pb-4">
                        <div className="flex items-center gap-2">
                            <User size={16} className="text-emerald-600" /> <span className="font-medium text-slate-700">{product.farmer}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin size={16} className="text-slate-400" /> {product.location}
                        </div>
                    </div>

                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="w-full bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-200 text-slate-700 hover:text-emerald-700 font-semibold py-3 rounded-lg flex justify-center items-center gap-2 transition-all"
                    >
                        Contact Farmer <ArrowRight size={16} />
                    </button>
                </div>
            </motion.div>

            <ContactModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                product={product}
            />
        </>
    );
}
