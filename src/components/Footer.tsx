import React from 'react';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer id="contact" className="w-full min-h-[100vh] justify-center pt-24 pb-32 overflow-hidden bg-background relative flex flex-col items-center">
      
      {/* Decorative Scrapbook Elements */}
      <div className="absolute top-10 left-[10%] opacity-80 pointer-events-none transform -rotate-12">
        <div className="w-32 h-32 rounded-full border-[10px] border-[#ea4335]/20 mix-blend-multiply"></div>
      </div>
      <div className="absolute bottom-10 right-[15%] opacity-80 pointer-events-none transform rotate-12">
        <svg viewBox="0 0 100 100" className="w-24 h-24 text-primary/30" stroke="currentColor" strokeWidth="4" fill="none">
          <path d="M 10 90 L 90 10 M 10 10 L 90 90" />
        </svg>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 50, rotate: 2 }}
        whileInView={{ opacity: 1, y: 0, rotate: -2 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, type: 'spring' }}
        className="relative w-[90%] max-w-3xl bg-[#f4ebd8] p-10 md:p-16 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] z-10 mx-auto"
        style={{
          clipPath: 'polygon(0% 2%, 5% 0%, 15% 3%, 25% 0%, 35% 2%, 45% 0%, 55% 3%, 65% 1%, 75% 2%, 85% 0%, 95% 3%, 100% 1%, 100% 98%, 95% 100%, 85% 98%, 75% 99%, 65% 97%, 55% 100%, 45% 98%, 35% 99%, 25% 97%, 15% 100%, 5% 98%, 0% 100%)',
          backgroundImage: 'url("https://www.transparenttextures.com/patterns/cardboard-flat.png")'
        }}
      >
        {/* Tape over the CTA */}
        <div className="washi-tape absolute top-[-5px] left-1/2 transform -translate-x-1/2 rotate-1" style={{ width: '150px' }}></div>
        
        <div className="text-center">
          {/* Header: iOS System Font (font-sans) */}
          <h2 className="font-sans font-bold text-5xl md:text-7xl text-primary mb-6 tracking-tight transform -rotate-2">
            Let's build something!
          </h2>
          
          {/* Paragraph: Handwriting Font */}
          <p className="text-[#3a3a3a] font-handwriting text-2xl md:text-3xl max-w-xl mx-auto mb-10 leading-relaxed">
            I'm currently looking for new opportunities. If you have a project in mind, my inbox is always open!
          </p>

          <div className="flex flex-wrap justify-center gap-6 mt-8">
            
            {/* Email — clean envelope SVG */}
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=saipatil55603@gmail.com" target="_blank" rel="noopener noreferrer" className="group relative" title="Send Email via Gmail">
              <div className="absolute inset-0 bg-[#ea4335] rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
              <div className="relative flex items-center justify-center w-14 h-14 bg-white rounded-full shadow-lg border border-black/5 group-hover:scale-110 transition-transform cursor-pointer">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#ea4335" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <polyline points="22,4 12,13 2,4" />
                </svg>
              </div>
            </a>

            {/* LinkedIn */}
            <a href="https://www.linkedin.com/in/sai-patil-aa2306399/" target="_blank" rel="noopener noreferrer" className="group relative">
              <div className="absolute inset-0 bg-[#0a66c2] rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
              <div className="relative flex items-center justify-center w-14 h-14 bg-white rounded-full shadow-lg border border-black/5 group-hover:scale-110 transition-transform cursor-pointer">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="#0a66c2"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </div>
            </a>

            {/* GitHub */}
            <a href="https://github.com/Sai-Patil-24" target="_blank" rel="noopener noreferrer" className="group relative">
              <div className="absolute inset-0 bg-[#24292e] rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
              <div className="relative flex items-center justify-center w-14 h-14 bg-white rounded-full shadow-lg border border-black/5 group-hover:scale-110 transition-transform cursor-pointer">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="#24292e"><path d="M12 0C5.37 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.6.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
              </div>
            </a>

            {/* Instagram */}
            <a href="https://www.instagram.com/sai_patil_4004?igsh=MWNoczh1bTZkenZ2dA%3D%3D" target="_blank" rel="noopener noreferrer" className="group relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
              <div className="relative flex items-center justify-center w-14 h-14 bg-white rounded-full shadow-lg border border-black/5 group-hover:scale-110 transition-transform cursor-pointer overflow-hidden">
                <svg viewBox="0 0 24 24" width="24" height="24">
                  <defs>
                    <linearGradient id="ig" x1="2%" y1="98%" x2="98%" y2="2%">
                      <stop offset="0%" stopColor="#f09433"/>
                      <stop offset="25%" stopColor="#e6683c"/>
                      <stop offset="50%" stopColor="#dc2743"/>
                      <stop offset="75%" stopColor="#cc2366"/>
                      <stop offset="100%" stopColor="#bc1888"/>
                    </linearGradient>
                  </defs>
                  <path fill="url(#ig)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
            </a>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
