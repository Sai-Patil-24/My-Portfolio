import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<'experience' | 'projects'>('experience');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  /* ── Experience Data ── */
  const experience = {
    title: 'ServiceNow Virtual Intern',
    subtitle: 'Enterprise workflow automation & IT service management',
    tags: ['servicenow', 'workflows', 'internship'],
    image: '/Images/SERVICE NOW INTERNSHIP.png',
    date: 'May 2026',
    accentColor: '#81C784',
  };

  /* ── Project Data ── */
  const project = {
    title: 'Finova – Financial Intelligence',
    subtitle: 'AI-Powered Full-Stack App • Multi-agent reasoning',
    tags: ['react', 'fastapi', 'langgraph'],
    image: '/Images/Gemini_Generated_Image_nhhkzlnhhkzlnhhk.png',
    accentColor: '#CE93D8',
    liveLink: 'https://finova-ai-agent.vercel.app/',
    githubLink: 'https://github.com/Sai-Patil-24/Finova.git',
    linkedinLink:
      'https://www.linkedin.com/posts/sai-patil-aa2306399_ai-fintech-fullstackdevelopment-ugcPost-7460673030130708481-sOw8/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAGHBYpoBNjiDCGFI_CSHKCezO_aY7ChZZH0',
  };

  const currentItem = activeTab === 'experience' ? experience : project;
  const menuId = `${activeTab}-0`;

  return (
    <section
      id="case-studies"
      className="h-screen min-h-[100vh] max-h-screen flex flex-col justify-center py-12 md:py-8 px-6 md:px-12 w-full max-w-7xl mx-auto overflow-hidden relative"
    >
      {/* ── Toggle Header ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mb-6 md:mb-8 flex flex-col items-center md:items-start gap-3"
      >
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 md:gap-6">
          <button
            onClick={() => setActiveTab('experience')}
            className={`text-3xl md:text-5xl font-sans font-black uppercase tracking-tighter transition-all duration-300 cursor-pointer select-none ${
              activeTab === 'experience'
                ? 'text-primary scale-100'
                : 'text-black/25 hover:text-black/40 scale-95'
            }`}
          >
            Experience
          </button>

          {/* Interactive Toggle Switch */}
          <div
            onClick={() =>
              setActiveTab((prev) => (prev === 'projects' ? 'experience' : 'projects'))
            }
            className="w-14 h-8 bg-black/5 hover:bg-black/10 border border-black/10 rounded-full p-1 flex items-center cursor-pointer transition-colors relative"
            title="Toggle projects view"
          >
            <motion.div
              layout
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className="w-6 h-6 bg-primary rounded-full shadow-md"
              animate={{
                x: activeTab === 'experience' ? 0 : 22,
              }}
            />
          </div>

          <button
            onClick={() => setActiveTab('projects')}
            className={`text-3xl md:text-5xl font-sans font-black uppercase tracking-tighter transition-all duration-300 cursor-pointer select-none ${
              activeTab === 'projects'
                ? 'text-primary scale-100'
                : 'text-black/25 hover:text-black/40 scale-95'
            }`}
          >
            Projects
          </button>
        </div>

        <p className="text-[#6b6b6b] text-base md:text-lg font-medium text-center md:text-left mt-2">
          {activeTab === 'projects'
            ? 'building AI-powered applications and scalable web solutions'
            : 'gaining real-world skills through hands-on industry exposure'}
        </p>
      </motion.div>

      {/* ── Card Display ── */}
      <div className="flex justify-center items-center w-full h-[380px] md:h-[440px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.97 }}
            transition={{ duration: 0.5, type: 'spring', bounce: 0.1 }}
            className="w-full max-w-[480px] md:max-w-[600px] h-full"
          >
            {/* Premium Card */}
            <div 
              className="group sticky-note-realistic relative rounded-[2px] border border-black/[0.08] shadow-[0_8px_20px_rgba(0,0,0,0.12),_0_2px_6px_rgba(0,0,0,0.08)] transition-shadow duration-500 hover:shadow-[0_12px_30px_rgba(0,0,0,0.15),_0_4px_10px_rgba(0,0,0,0.1)] w-full h-full flex flex-col"
              style={{ backgroundColor: `color-mix(in srgb, ${currentItem.accentColor} 10%, white)` }}
            >
              {/* Washi tape */}
              <div
                className="washi-tape z-10"
                style={{
                  top: '-8px',
                  left: '50%',
                  transform: 'translateX(-50%) rotate(1deg)',
                  opacity: 0.85,
                  backgroundColor: `${currentItem.accentColor}50`,
                  width: '110px',
                  height: '24px',
                }}
              />

              {/* Card content */}
              <div className="relative z-[2] p-5 md:p-6 flex flex-col h-full overflow-hidden">
                {/* Header */}
                <div className="mb-2">
                  {'date' in currentItem && currentItem.date && (
                    <span className="font-handwriting text-primary text-base md:text-lg font-bold tracking-wider block mb-1">
                      {currentItem.date}
                    </span>
                  )}
                  <h3 className="text-2xl md:text-3xl font-bold text-[#1a1a1a] tracking-tight font-sans leading-tight">
                    {currentItem.title}
                  </h3>
                  <p className="text-[#4a4a4a] text-base md:text-lg mt-1 font-sans leading-relaxed">
                    {currentItem.subtitle}
                  </p>
                </div>

                {/* Tags (Moved ABOVE the image) */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {currentItem.tags.map((tag, tagIndex) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#333] border border-black/5 shadow-sm rounded-[2px]"
                      style={{
                        backgroundColor: tagIndex % 2 === 0 ? '#fff9c4' : '#ffe0b2',
                        transform: `rotate(${tagIndex % 2 === 0 ? -1 : 2}deg)`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Image (Object contain, no background box) */}
                <div className="flex-1 min-h-0 w-full flex items-center justify-center">
                  <img
                    src={currentItem.image}
                    alt={currentItem.title}
                    className="w-full h-full object-contain drop-shadow-sm"
                  />
                </div>
              </div>

              {/* ── Project Actions Menu (only for Projects tab) ── */}
              {activeTab === 'projects' && (
                <div className="absolute top-5 right-5 md:top-6 md:right-6 z-30">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setOpenMenuId(openMenuId === menuId ? null : menuId);
                    }}
                    className="w-12 h-12 bg-white/90 backdrop-blur-md border border-white/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-primary"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`transition-transform duration-300 ${
                        openMenuId === menuId ? 'rotate-45 text-red-500' : ''
                      }`}
                    >
                      {openMenuId === menuId ? (
                        <path d="M18 6L6 18M6 6l12 12" />
                      ) : (
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      )}
                    </svg>
                  </button>

                  {/* Popover Menu */}
                  <AnimatePresence>
                    {openMenuId === menuId && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: -10, x: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: -10, x: 10 }}
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                        className="absolute top-14 right-0 bg-white/95 backdrop-blur-xl border border-white/50 shadow-2xl rounded-2xl p-2 min-w-[220px] flex flex-col gap-1 origin-top-right z-50"
                      >
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 px-4 py-3 hover:bg-black/5 rounded-xl transition-colors text-sm font-medium text-gray-800"
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                            <polyline points="15 3 21 3 21 9"></polyline>
                            <line x1="10" y1="14" x2="21" y2="3"></line>
                          </svg>
                          Live Link
                        </a>
                        <a
                          href={project.linkedinLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 px-4 py-3 hover:bg-black/5 rounded-xl transition-colors text-sm font-medium text-gray-800"
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                            <rect x="2" y="9" width="4" height="12"></rect>
                            <circle cx="4" cy="4" r="2"></circle>
                          </svg>
                          LinkedIn Post
                        </a>
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 px-4 py-3 hover:bg-black/5 rounded-xl transition-colors text-sm font-medium text-gray-800"
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                          </svg>
                          GitHub Repo
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
