'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
    return (
        <section className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[100px] -z-10" />

            <div className="container text-center z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8 text-sm text-emerald-300"
                >
                    <Sparkles size={16} />
                    <span>Next-Gen Agricultural Intelligence</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
                >
                    Empowering Farmers with <br />
                    <span className="gradient-text">AI-Driven Validation</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-slate-400 text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
                >
                    Instantly analyze agri product quality using our advanced computer vision model and sell directly to verified buyers on the smart marketplace.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-col md:flex-row gap-4 justify-center"
                >
                    <Link href="/validate">
                        <button className="primary-btn flex items-center gap-2 text-lg">
                            Analyze Agri Products <ArrowRight size={20} />
                        </button>
                    </Link>
                    <Link href="/marketplace">
                        <button className="outline-btn text-lg">
                            Browse Marketplace
                        </button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
