import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import './globals.css';
import { Inter } from 'next/font/google';
import { LanguageProvider } from '@/contexts/LanguageContext';
import Chatbot from '@/components/Chatbot';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Agrigenic - Smart Agriculture Platform',
  description: 'AI-powered plant disease detection and smart tools for farmers',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <LanguageProvider>
          {children}
          <Chatbot />
        </LanguageProvider>
      </body>
    </html>
  );
}
