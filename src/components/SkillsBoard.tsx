import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import StickyNote from './StickyNote';

export default function SkillsBoard() {
  const boardRef = useRef<HTMLDivElement>(null);

  // Grouping notes closer to the center / left to prevent edge bleeding
  const skillCategories = [
    {
      title: 'Languages',
      skills: ['Python', 'JavaScript', 'C++'],
      x: '7%',
      y: '22%',
      rotation: -3,
      color: '#fff9c4',
      floatDuration: 4.2,
    },
    {
      title: 'Frontend',
      skills: ['React', 'HTML', 'CSS', 'Tailwind CSS'],
      x: '30%',
      y: '23%',
      rotation: 2,
      color: '#c8e6c9',
      floatDuration: 4.8,
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Express.js', 'FastAPI'],
      x: '53%',
      y: '22%',
      rotation: -2,
      color: '#ffe0b2',
      floatDuration: 3.8,
    },
    {
      title: 'Databases',
      skills: ['PostgreSQL', 'Supabase'],
      x: '8%',
      y: '56%',
      rotation: 4,
      color: '#e1bee7',
      floatDuration: 5.0,
    },
    {
      title: 'AI & Machine Learning',
      skills: ['LangChain', 'LangGraph', 'RAG', 'Scikit-Learn', 'Pandas', 'NumPy', 'OpenAI APIs'],
      x: '51%',
      y: '54%',
      rotation: 3,
      color: '#b3e5fc',
      floatDuration: 4.5,
    },
    {
      title: 'Tools & Platforms',
      skills: ['Git', 'GitHub', 'GitHub Actions', 'VS Code', 'Claude Code', 'n8n', 'Vercel'],
      x: '75%',
      y: '36%',
      rotation: -3,
      color: '#ffcdd2',
      floatDuration: 3.6,
    },
    {
      title: 'Education',
      skills: ['VIT Bhopal', 'Integrated M.Tech AI', '2024 – 2029', 'CGPA: 7.09'],
      x: '29%',
      y: '56%',
      rotation: 2,
      color: '#d1c4e9',
      floatDuration: 4.0,
    }
  ];

  return (
    <section className="h-screen max-h-screen flex flex-col justify-start pt-16 md:pt-20 pb-2 px-2 md:px-8 w-full max-w-[1400px] mx-auto overflow-hidden">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-2 md:mb-4 text-center md:text-left"
      >
        <div className="flex items-baseline justify-center md:justify-start gap-3 flex-wrap">
          <h2 className="font-sans font-extrabold text-4xl md:text-5xl text-[#1a1a1a] mb-2 tracking-tight">
            My Workspace
          </h2>
          <span className="font-handwriting text-primary text-xl italic">(go ahead, rearrange it!)</span>
        </div>
        <p className="text-[#6b6b6b] text-base md:text-lg font-medium">
          a live board of my core skillsets, principles, and toolkit
        </p>
      </motion.div>

      {/* Interactive Corkboard — Adjusted to fit within screen height */}
      <motion.div 
        ref={boardRef}
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative w-full flex-1 min-h-0 blueprint-board-bg bg-[#e6e2db] border-2 border-dashed border-black/10 rounded-[24px] shadow-inner p-2 md:p-4"
      >
        {/* Subtle grid pattern inside board */}
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.04] pointer-events-none rounded-[24px]"></div>

        {/* Board Pins visual details */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/10 rounded-full w-3.5 h-3.5 border border-black/20"></div>

        {/* Board Instruction Sticky */}
        <div className="absolute top-2 right-2 md:right-4 bg-white border border-black/5 p-1.5 md:p-2 rounded shadow-sm text-[10px] md:text-xs font-handwriting text-[#666] max-w-[120px] transform rotate-3 select-none pointer-events-none z-10">
          📌 Drag any note around!
        </div>

        {/* Interactive Sticky Notes */}
        <div className="relative w-full h-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4 lg:gap-6 pt-6 overflow-hidden md:overflow-visible">
          {skillCategories.map((cat, i) => {
            const formattedText = `${cat.title.toUpperCase()}\n--------------------\n` + cat.skills.map(s => `• ${s}`).join('\n');
            
            return (
              <div key={i} className="flex items-center justify-center w-full h-full">
                <StickyNote
                  text={formattedText}
                  initialX={0}
                  initialY={0}
                  rotation={cat.rotation}
                  color={cat.color}
                  delay={i * 0.15}
                  floatDuration={cat.floatDuration}
                  dragConstraints={boardRef}
                  isAbsolute={false}
                  className="w-full max-w-[320px] md:max-w-full !text-[14px] md:!text-[17px] !p-4 md:!p-6 !pt-6 md:!pt-8 !leading-[1.5] md:!leading-[1.6] font-semibold"
                />
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
