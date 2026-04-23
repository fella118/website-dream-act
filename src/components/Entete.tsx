"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, MessageCircle, Globe, ChevronDown } from 'lucide-react';
import { liensWhatsApp } from '@/lib/whatsapp';
import { motion, AnimatePresence } from 'framer-motion';

const languages = [
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'ar', label: 'العربية', flag: '🇲🇦' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'it', label: 'Italiano', flag: '🇮🇹' },
];

// Nav links translated per language
const navData: Record<string, { name: string; path: string }[]> = {
  fr: [
    { name: 'Accueil', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'À Propos', path: '/a-propos' },
    { name: 'Nos Clients', path: '/clients' },
  ],
  ar: [
    { name: 'الرئيسية', path: '/' },
    { name: 'خدماتنا', path: '/services' },
    { name: 'من نحن', path: '/a-propos' },
    { name: 'عملاؤنا', path: '/clients' },
  ],
  en: [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/a-propos' },
    { name: 'Our Clients', path: '/clients' },
  ],
  es: [
    { name: 'Inicio', path: '/' },
    { name: 'Servicios', path: '/services' },
    { name: 'Sobre Nosotros', path: '/a-propos' },
    { name: 'Clientes', path: '/clients' },
  ],
  it: [
    { name: 'Home', path: '/' },
    { name: 'Servizi', path: '/services' },
    { name: 'Chi Siamo', path: '/a-propos' },
    { name: 'Clienti', path: '/clients' },
  ],
};

const reserveLabel: Record<string, string> = {
  fr: 'Réserver',
  ar: 'احجز الآن',
  en: 'Book Now',
  es: 'Reservar',
  it: 'Prenota',
};

export default function Entete() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState('fr');
  const [langOpen, setLangOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close lang dropdown on outside click
  useEffect(() => {
    const close = () => setLangOpen(false);
    if (langOpen) document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [langOpen]);

  const navLinks = navData[lang] || navData['fr'];
  const currentLang = languages.find(l => l.code === lang)!;
  const isRTL = lang === 'ar';

  return (
    <header
      className={`fixed top-0 w-full z-40 transition-all duration-500 ${
        isScrolled ? 'bg-os/90 backdrop-blur-md border-b border-or/30 py-3 shadow-md' : 'bg-transparent py-6'
      }`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="container mx-auto px-6 h-full flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex flex-col relative z-50">
          <span className={`font-amiri text-2xl md:text-3xl transition-colors duration-300 ${isScrolled || mobileMenuOpen ? 'text-minuit' : 'text-os'}`}>
            Dream Act
          </span>
          <span className={`font-cormorant italic text-sm md:text-base tracking-widest transition-colors duration-300 ${isScrolled || mobileMenuOpen ? 'text-terracotta' : 'text-os/80'}`}>
            Traiteur Event · Safi
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.path}
                href={link.path}
                className={`relative group font-reem-kufi tracking-wide text-sm transition-colors duration-300 ${
                  isScrolled ? 'text-minuit hover:text-terracotta' : 'text-os hover:text-or'
                }`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-1 left-0 h-[1px] bg-or transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right side: Language + WhatsApp */}
        <div className="hidden md:flex items-center gap-3">

          {/* Language switcher */}
          <div className="relative" onClick={e => { e.stopPropagation(); setLangOpen(!langOpen); }}>
            <button
              className={`flex items-center gap-1.5 font-reem-kufi text-sm px-3 py-2 rounded-sm border transition-colors duration-300 ${
                isScrolled
                  ? 'border-minuit/20 text-minuit hover:border-or hover:text-or'
                  : 'border-os/30 text-os hover:border-or hover:text-or'
              }`}
            >
              <Globe size={15} />
              <span>{currentLang.flag} {currentLang.code.toUpperCase()}</span>
              <ChevronDown size={13} className={`transition-transform ${langOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.ul
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full mt-2 right-0 bg-os border border-or/20 rounded-sm shadow-xl w-40 overflow-hidden z-50"
                >
                  {languages.map(l => (
                    <li key={l.code}>
                      <button
                        onClick={() => { setLang(l.code); setLangOpen(false); }}
                        className={`w-full text-left px-4 py-2.5 text-sm font-cormorant hover:bg-or/10 transition-colors flex items-center gap-2 ${
                          lang === l.code ? 'text-or font-semibold bg-or/5' : 'text-minuit'
                        }`}
                      >
                        <span>{l.flag}</span> {l.label}
                      </button>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          {/* WhatsApp button */}
          <a
            href={liensWhatsApp.general}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-terracotta hover:bg-minuit text-os px-6 py-2.5 rounded-sm font-reem-kufi text-sm transition-all duration-300 shadow-[0_4px_14px_0_rgba(139,58,47,0.39)]"
          >
            <MessageCircle size={18} />
            <span>{reserveLabel[lang]}</span>
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className={`md:hidden relative z-50 p-2 transition-colors duration-300 ${isScrolled || mobileMenuOpen ? 'text-minuit' : 'text-os'}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menu"
        >
          {mobileMenuOpen ? <X size={28} className="text-os" /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: 'easeInOut' }}
            className="fixed inset-0 bg-minuit z-40 flex flex-col justify-center items-center h-screen"
            dir={isRTL ? 'rtl' : 'ltr'}
          >
            <nav className="flex flex-col gap-8 text-center w-full">
              {navLinks.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <Link
                      href={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`font-amiri text-4xl ${isActive ? 'text-or' : 'text-os'} hover:text-or transition-colors`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                );
              })}

              {/* Mobile language picker */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
                className="flex justify-center gap-3 flex-wrap px-8">
                {languages.map(l => (
                  <button
                    key={l.code}
                    onClick={() => setLang(l.code)}
                    className={`px-4 py-2 rounded-sm font-reem-kufi text-sm border transition-colors ${
                      lang === l.code
                        ? 'bg-or text-minuit border-or'
                        : 'border-os/30 text-os hover:border-or hover:text-or'
                    }`}
                  >
                    {l.flag} {l.label}
                  </button>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-4"
              >
                <a
                  href={liensWhatsApp.general}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-terracotta text-os px-8 py-4 rounded-sm font-reem-kufi text-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <MessageCircle size={24} />
                  <span>{reserveLabel[lang]}</span>
                </a>
              </motion.div>
            </nav>

            <div className="absolute bottom-12 opacity-10 pointer-events-none">
              <svg width="200" height="200" viewBox="0 0 24 24" fill="currentColor" className="text-or">
                <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
              </svg>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
