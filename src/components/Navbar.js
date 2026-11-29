'use client';
import { motion } from 'framer-motion';
import { Sprout, Menu, X, ShoppingBag, TrendingUp, User } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/utils/translations';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage } = useLanguage();

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed w-full z-50 top-0 left-0 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-emerald-100 p-2 rounded-lg">
              <Sprout className="text-emerald-600" size={20} />
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">Agrigenic<span className="text-emerald-600">.</span></span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">
              {t('home', language)}
            </Link>
            <div className="relative group">
              <button className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">
                <ShoppingBag size={16} />{t('tradeCentre', language)}
              </button>
              {/* Simple Dropdown Hover Effect via CSS Group */}
              <div className="absolute top-full left-0 w-48 bg-white border border-slate-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform mt-2 p-2">
                <Link href="/marketplace" className="block px-4 py-2 text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-md">
                  {t('browseProducts', language)}
                </Link>
                <Link href="/marketplace/sell" className="block px-4 py-2 text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-md">
                  {t('sellYourProduct', language)}
                </Link>
              </div>
            </div>
            <Link href="/validate" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors flex items-center gap-1">
              <TrendingUp size={16} />{t('aiAnalysis', language)}
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {/* Language Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-2 px-3 py-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg text-emerald-700 font-semibold text-sm transition-colors">
                <span className="text-lg">🌐</span>
                {language === 'en' ? 'English' :
                  language === 'hi' ? 'हिंदी' :
                    language === 'ta' ? 'தமிழ்' :
                      language === 'te' ? 'తెలుగు' :
                        language === 'kn' ? 'ಕನ್ನಡ' :
                          language === 'ml' ? 'മലയാളം' :
                            language === 'bn' ? 'বাংলা' :
                              language === 'mr' ? 'मराठी' :
                                language === 'gu' ? 'ગુજરાતી' :
                                  language === 'pa' ? 'ਪੰਜਾਬੀ' :
                                    language === 'or' ? 'ଓଡ଼ିଆ' :
                                      language === 'as' ? 'অসমীয়া' : 'English'}
              </button>
              <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 max-h-96 overflow-y-auto">
                <div className="p-2">
                  <button onClick={() => setLanguage('en')} className="w-full text-left px-4 py-2 text-sm hover:bg-emerald-50 rounded">English</button>
                  <button onClick={() => setLanguage('hi')} className="w-full text-left px-4 py-2 text-sm hover:bg-emerald-50 rounded">हिंदी (Hindi)</button>
                  <button onClick={() => setLanguage('ta')} className="w-full text-left px-4 py-2 text-sm hover:bg-emerald-50 rounded">தமிழ் (Tamil)</button>
                  <button onClick={() => setLanguage('te')} className="w-full text-left px-4 py-2 text-sm hover:bg-emerald-50 rounded">తెలుగు (Telugu)</button>
                  <button onClick={() => setLanguage('kn')} className="w-full text-left px-4 py-2 text-sm hover:bg-emerald-50 rounded">ಕನ್ನಡ (Kannada)</button>
                  <button onClick={() => setLanguage('ml')} className="w-full text-left px-4 py-2 text-sm hover:bg-emerald-50 rounded">മലയാളം (Malayalam)</button>
                  <button onClick={() => setLanguage('bn')} className="w-full text-left px-4 py-2 text-sm hover:bg-emerald-50 rounded">বাংলা (Bengali)</button>
                  <button onClick={() => setLanguage('mr')} className="w-full text-left px-4 py-2 text-sm hover:bg-emerald-50 rounded">मराठी (Marathi)</button>
                  <button onClick={() => setLanguage('gu')} className="w-full text-left px-4 py-2 text-sm hover:bg-emerald-50 rounded">ગુજરાતી (Gujarati)</button>
                  <button onClick={() => setLanguage('pa')} className="w-full text-left px-4 py-2 text-sm hover:bg-emerald-50 rounded">ਪੰਜਾਬੀ (Punjabi)</button>
                  <button onClick={() => setLanguage('or')} className="w-full text-left px-4 py-2 text-sm hover:bg-emerald-50 rounded">ଓଡ଼ିଆ (Odia)</button>
                  <button onClick={() => setLanguage('as')} className="w-full text-left px-4 py-2 text-sm hover:bg-emerald-50 rounded">অসমীয়া (Assamese)</button>
                </div>
              </div>
            </div>
            <button className="text-slate-500 hover:text-slate-800 font-medium text-sm">Log in</button>
            <button className="primary-btn text-sm py-2 px-4 shadow-none">Get Started</button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-slate-600" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden bg-white border-t border-slate-200"
        >
          <div className="px-4 py-4 space-y-3">
            <Link href="/" className="block text-base font-medium text-slate-700 p-2 hover:bg-slate-50 rounded">
              {t('home', language)}
            </Link>
            <Link href="/marketplace" className="block text-base font-medium text-slate-700 p-2 hover:bg-slate-50 rounded">
              {t('browseProducts', language)}
            </Link>
            <Link href="/marketplace/sell" className="block text-base font-medium text-slate-700 p-2 hover:bg-slate-50 rounded">
              {t('sellYourProduct', language)}
            </Link>
            <Link href="/validate" className="block text-base font-medium text-slate-700 p-2 hover:bg-slate-50 rounded">
              {t('aiAnalysis', language)}
            </Link>

            {/* Language Selector */}
            <div className="pt-2 border-t border-slate-200">
              <label className="block text-xs text-slate-500 mb-2 px-2">🌐 Select Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-3 py-2 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-700 font-semibold text-sm"
              >
                <option value="en">English</option>
                <option value="hi">हिंदी (Hindi)</option>
                <option value="ta">தமிழ் (Tamil)</option>
                <option value="te">తెలుగు (Telugu)</option>
                <option value="kn">ಕನ್ನಡ (Kannada)</option>
                <option value="ml">മലയാളം (Malayalam)</option>
                <option value="bn">বাংলা (Bengali)</option>
                <option value="mr">मराठी (Marathi)</option>
                <option value="gu">ગુજરાતી (Gujarati)</option>
                <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
                <option value="or">ଓଡ଼ିଆ (Odia)</option>
                <option value="as">অসমীয়া (Assamese)</option>
              </select>
            </div>
          </div>
        </motion.div>
      )
      }
    </motion.nav >
  );
}
