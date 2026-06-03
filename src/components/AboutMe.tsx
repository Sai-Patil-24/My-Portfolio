import React from 'react';
import { motion } from 'framer-motion';

export default function AboutMe() {
  return (
    <section className="min-h-[100vh] flex flex-col justify-center py-24 px-6 md:px-12 w-full max-w-4xl mx-auto relative z-10">
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, type: 'spring' }}
        className="relative mx-auto max-w-3xl"
        style={{
          background: 'linear-gradient(135deg, #fff9c4 60%, #fce994 100%)', // Lighting gradient on paper
          transform: 'rotate(-1.5deg)',
          boxShadow: '2px 4px 10px rgba(0,0,0,0.1), 0 15px 35px rgba(0,0,0,0.08), inset 0 0 40px rgba(0,0,0,0.03)',
          border: '1px solid rgba(0,0,0,0.04)',
          borderRadius: '2px', // Slight rounding
          padding: 'clamp(2rem, 5vw, 4rem)',
        }}
      >
        {/* Tape at the top center */}
        <div 
          className="washi-tape"
          style={{ 
            top: '-14px', 
            left: '50%', 
            transform: 'translateX(-50%) rotate(2deg)', 
            width: '130px',
            opacity: 0.85,
          }}
        />

        {/* Paper Texture Overlay */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")' }}></div>

        {/* Dog-ear corner fold bottom right */}
        <div className="absolute bottom-0 right-0 w-[45px] h-[45px] pointer-events-none" style={{
          background: 'linear-gradient(135deg, transparent 50%, rgba(0,0,0,0.05) 50%, rgba(0,0,0,0.15))',
        }}></div>
        
        {/* Content — Indie Flower handwriting font */}
        <div className="relative z-10 font-handwriting text-[#333] text-2xl md:text-3xl leading-relaxed space-y-6">
          <p>
            Hey, I'm Sai.
          </p>
          <p>
            I'm pursuing an Integrated M.Tech in Artificial Intelligence at VIT Bhopal University and enjoy building AI-powered applications, intelligent agents, and full-stack products. My current interests include LangGraph, RAG systems, machine learning, and modern web technologies.
          </p>
          <p>
            I love turning ideas into real projects, experimenting with new technologies, and creating solutions that are both useful and impactful.
          </p>
        </div>

        {/* Hand-drawn SVG Icon bottom left */}
        <svg viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" className="absolute bottom-8 right-12 w-8 h-8 opacity-60 transform rotate-12">
          <circle cx="7" cy="9" r="1.5" fill="#333" stroke="none" />
          <circle cx="15" cy="9" r="1.5" fill="#333" stroke="none" />
          <path d="M6 14c2.5 3 6.5 3 9 0" />
        </svg>

      </motion.div>
      
    </section>
  );
}
