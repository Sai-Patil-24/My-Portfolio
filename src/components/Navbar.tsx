import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [copied, setCopied] = useState(false);

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText("saipatil55603@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="absolute top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 pt-10 md:pt-14"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center relative pointer-events-none">
        <span className="font-sans font-semibold text-3xl text-white tracking-tight pointer-events-auto flex items-center -ml-2 md:-ml-4">
          Sai Patil
        </span>
        
        <div className="flex items-center gap-4 pointer-events-auto">
          <a
            href="#contact"
            className="px-6 py-2.5 rounded-full text-base font-semibold transition-all duration-300 border border-white/40 text-white bg-white/10 backdrop-blur-md hover:bg-white/20 shadow-[0_4px_30px_rgba(0,0,0,0.1)] cursor-pointer"
          >
            Contact
          </a>
          
          <a
            href="#case-studies"
            className="px-6 py-2.5 rounded-full text-base font-semibold transition-all duration-300 bg-white text-[#1a1a1a] hover:bg-gray-100 shadow-md"
          >
            See My Work
          </a>
        </div>

        {/* Success Copy Toast */}
        <AnimatePresence>
          {copied && (
            <motion.div
              initial={{ opacity: 0, y: -15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              className="absolute top-16 right-0 bg-white text-black border border-black/5 shadow-2xl px-5 py-3 rounded-2xl flex items-center gap-2 z-50 text-xs font-semibold pointer-events-auto"
            >
              <span>copied email address to clipboard! 📋</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
