"use client";

import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { liensWhatsApp } from '@/lib/whatsapp';
import { motion, AnimatePresence } from 'framer-motion';

const WhatsAppIcon = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="currentColor">
    <path d="M16 0C7.163 0 0 7.163 0 16c0 2.813.729 5.457 2.008 7.754L0 32l8.463-2.217A15.934 15.934 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm0 29.333c-2.611 0-5.063-.698-7.176-1.917l-.514-.306-5.025 1.317 1.339-4.893-.336-.535A13.267 13.267 0 012.667 16C2.667 8.636 8.636 2.667 16 2.667S29.333 8.636 29.333 16 23.364 29.333 16 29.333zm7.28-9.907c-.396-.198-2.345-1.157-2.708-1.289-.362-.132-.626-.198-.889.198-.264.396-1.022 1.289-1.253 1.553-.231.264-.462.297-.858.099-.396-.198-1.672-.616-3.185-1.965-1.177-1.05-1.972-2.347-2.203-2.743-.231-.396-.025-.61.173-.807.178-.177.396-.462.594-.693.198-.231.264-.396.396-.66.132-.264.066-.495-.033-.693-.099-.198-.889-2.145-1.219-2.937-.32-.769-.648-.665-.889-.677-.231-.012-.495-.015-.759-.015-.264 0-.693.099-1.056.495-.363.396-1.386 1.354-1.386 3.301 0 1.947 1.419 3.828 1.617 4.092.198.264 2.793 4.264 6.766 5.982.946.409 1.684.653 2.259.835.949.302 1.813.259 2.495.157.761-.114 2.345-.959 2.676-1.886.33-.927.33-1.721.231-1.886-.099-.165-.363-.264-.759-.462z"/>
  </svg>
);

export default function BoutonWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(false);

  // Show attention bubble after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowBubble(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Hide bubble when chat opens
  useEffect(() => {
    if (isOpen) setShowBubble(false);
  }, [isOpen]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">

      {/* Chat widget panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="w-80 rounded-2xl overflow-hidden shadow-2xl border border-white/10"
          >
            {/* Header */}
            <div className="bg-[#075E54] px-4 py-4 flex items-center gap-3">
              <div className="relative">
                <div className="w-11 h-11 rounded-full bg-[#25D366] flex items-center justify-center text-white">
                  <WhatsAppIcon />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-[#075E54]" />
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold text-sm">Dream Act Traiteur</p>
                <p className="text-green-300 text-xs flex items-center gap-1">
                  <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  En ligne · Répond en quelques minutes
                </p>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Chat bubble */}
            <div className="bg-[#ECE5DD] px-4 py-5 min-h-[120px]">
              <div className="bg-white rounded-lg rounded-tl-none px-4 py-3 shadow-sm max-w-[90%] relative">
                <div className="absolute -top-0 -left-2 w-0 h-0 border-r-[10px] border-r-white border-t-[10px] border-t-transparent" />
                <p className="text-gray-700 text-sm leading-relaxed">
                  👋 Bonjour ! Je suis l&apos;équipe Dream Act.<br />
                  Comment puis-je vous aider pour votre événement ?
                </p>
                <p className="text-[10px] text-gray-400 text-right mt-1">Maintenant ✓✓</p>
              </div>
            </div>

            {/* CTA button */}
            <a
              href={liensWhatsApp.general}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white font-semibold py-4 text-sm transition-colors"
            >
              <WhatsAppIcon />
              Démarrer la conversation
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Attention bubble */}
      <AnimatePresence>
        {showBubble && !isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="bg-white text-minuit px-4 py-2 rounded-full shadow-xl border border-gray-100 text-sm font-medium whitespace-nowrap"
          >
            💬 Besoin d&apos;un devis ?
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-16 h-16 rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={!isOpen ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={!isOpen ? { repeat: Infinity, duration: 2.5, ease: "easeInOut" } : {}}
      >
        {/* Ping ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={28} />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <WhatsAppIcon />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
