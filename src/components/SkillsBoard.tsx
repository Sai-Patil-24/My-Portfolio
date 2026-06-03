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
      x: '2%',
      y: '5%',
      rotation: -3,
      color: '#fff9c4',
      floatDuration: 4.2,
    },
    {
      title: 'Frontend',
      skills: ['React', 'HTML', 'CSS', 'Tailwind CSS'],
      x: '28%',
      y: '8%',
      rotation: 2,
      color: '#c8e6c9',
      floatDuration: 4.8,
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Express.js', 'FastAPI'],
      x: '55%',
      y: '6%',
      rotation: -2,
      color: '#ffe0b2',
      floatDuration: 3.8,
    },
    {
      title: 'Databases',
      skills: ['PostgreSQL', 'Supabase'],
      x: '4%',
      y: '45%',
      rotation: 4,
      color: '#e1bee7',
      floatDuration: 5.0,
    },
    {
      title: 'AI & Machine Learning',
      skills: ['LangChain', 'LangGraph', 'RAG', 'Scikit-Learn', 'Pandas', 'NumPy', 'OpenAI APIs'],
      x: '32%',
      y: '42%',
      rotation: 3,
      color: '#b3e5fc',
      floatDuration: 4.5,
    },
    {
      title: 'Tools & Platforms',
      skills: ['Git', 'GitHub', 'GitHub Actions', 'VS Code', 'Claude Code', 'n8n', 'Vercel'],
      x: '58%',
      y: '45%',
      rotation: -3,
      color: '#ffcdd2',
      floatDuration: 3.6,
    },
    {
      title: 'Education',
      skills: ['VIT Bhopal', 'Integrated M.Tech AI', '2024 – 2029', 'CGPA: 7.09'],
      x: '18%',
      y: '75%',
      rotation: 2,
      color: '#d1c4e9',
      floatDuration: 4.0,
    }
  ];

  return (
    <section className="min-h-[100vh] flex flex-col justify-center py-24 px-4 md:px-12 w-full max-w-7xl mx-auto overflow-hidden">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-8 text-center md:text-left"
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
        className="relative w-full blueprint-board-bg bg-[#e6e2db] border-2 border-dashed border-black/10 rounded-[24px] shadow-inner p-4 md:p-6"
        style={{ height: '80vh', minHeight: '650px' }}
      >
        {/* Subtle grid pattern inside board */}
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.04] pointer-events-none rounded-[24px]"></div>

        {/* Board Pins visual details */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/10 rounded-full w-3.5 h-3.5 border border-black/20"></div>

        {/* Board Instruction Sticky */}
        <div className="absolute top-4 right-4 md:right-6 bg-white border border-black/5 p-2 md:p-3 rounded shadow-sm text-xs md:text-sm font-handwriting text-[#666] max-w-[140px] transform rotate-3 select-none pointer-events-none z-10">
          📌 Drag any note around to declutter my workspace board!
        </div>

        {/* Interactive Sticky Notes */}
        <div className="absolute inset-4 md:inset-8">
          {skillCategories.map((cat, i) => {
            const formattedText = `${cat.title.toUpperCase()}\n--------------------\n` + cat.skills.map(s => `• ${s}`).join('\n');
            
            return (
              <StickyNote
                key={i}
                text={formattedText}
                initialX={cat.x}
                initialY={cat.y}
                rotation={cat.rotation}
                color={cat.color}
                delay={i * 0.15}
                floatDuration={cat.floatDuration}
                dragConstraints={boardRef}
                className="!max-w-[200px] md:!max-w-[250px] !text-[14px] md:!text-[16px] !p-4 md:!p-5 !pt-6 md:!pt-7 !leading-[1.5] font-semibold"
              />
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
