'use client';
import Navbar from "@/components/Navbar";
import CursorEffect from "@/components/CursorEffect";
import { ArrowRight, TrendingUp, ShoppingBag, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 relative overflow-hidden">
      <CursorEffect />
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold mb-8 border border-emerald-200">
            <ShieldCheck size={16} /> Tamil Nadu's Trusted Agri-Platform
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            Farming Intelligence <br />
            <span className="text-emerald-600">Simplified.</span>
          </h1>

          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
            Connect directly with buyers, analyze agri product health with AI, and get real-time market prices. No middlemen, just growth.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/marketplace" className="primary-btn flex items-center justify-center gap-2 text-lg px-8 py-4 shadow-lg shadow-emerald-200">
              <ShoppingBag size={20} /> Open Trade Centre
            </Link>
            <Link href="/validate" className="bg-white text-slate-700 border border-slate-300 hover:border-emerald-500 hover:text-emerald-600 px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-sm">
              <TrendingUp size={20} /> AI Agri Product Analysis
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Grid (Simple) */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-emerald-200 transition-colors group">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 transition-transform">
                <ShoppingBag size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">P2P Marketplace</h3>
              <p className="text-slate-600 leading-relaxed">Buy and sell directly. Connect with farmers via chat or call. 100% transparent pricing.</p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-emerald-200 transition-colors group">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Smart Analysis</h3>
              <p className="text-slate-600 leading-relaxed">Upload a photo to detect agri product quality. Our TensorFlow AI grades your produce instantly.</p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-emerald-200 transition-colors group">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600 mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Certified Quality</h3>
              <p className="text-slate-600 leading-relaxed">Get verified badges for your agri products. Build trust and sell for better prices.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
