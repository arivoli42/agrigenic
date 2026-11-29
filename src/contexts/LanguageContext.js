'use client';
import { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState('en');

    // Load language from localStorage on mount
    useEffect(() => {
        const savedLang = localStorage.getItem('agrigenic_language');
        if (savedLang) {
            setLanguage(savedLang);
        }
    }, []);

    // Save language to localStorage when it changes
    const changeLanguage = (lang) => {
        setLanguage(lang);
        localStorage.setItem('agrigenic_language', lang);
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage: changeLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
