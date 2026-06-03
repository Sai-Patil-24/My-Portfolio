import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<'experience' | 'projects'>('experience');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  type ProjectItem = {
    title: string;
    desc: string;
    tags: string[];
    bgColor: string;
    tapeColor: string;
    link: string; // Used as liveLink by default
    githubLink?: string;
    linkedinLink?: string;
    tilt: number;
    image?: string;
    video?: string;
    date?: string;
  };

  const projectsList: ProjectItem[] = [
    {
      title: 'Finova – Financial Intelligence',
      desc: 'AI-Powered Full-Stack App • Multi-agent reasoning',
      tags: ['react', 'fastapi', 'langgraph'],
      bgColor: '#fdfbfa', // Warm paper color
      tapeColor: 'rgba(218, 199, 245, 0.7)',
      image: '/Images/Gemini_Generated_Image_nhhkzlnhhkzlnhhk.png',
      link: 'https://finova-ai-agent.vercel.app/',
      githubLink: 'https://github.com/Sai-Patil-24/Finova.git',
      linkedinLink: 'https://www.linkedin.com/posts/sai-patil-aa2306399_ai-fintech-fullstackdevelopment-ugcPost-7460673030130708481-sOw8/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAGHBYpoBNjiDCGFI_CSHKCezO_aY7ChZZH0',
      tilt: -1.5
    }
  ];

  const experienceList: ProjectItem[] = [
    {
      title: 'ServiceNow Virtual Intern',
      desc: 'Enterprise workflow automation & IT service management',
      tags: ['servicenow', 'workflows', 'internship'],
      bgColor: '#fafcf9',
      tapeColor: 'rgba(202, 224, 195, 0.7)',
      image: '/Images/SERVICE NOW INTERNSHIP.png',
      link: '#',
      tilt: 1.5,
      date: 'May 2026'
    },
    {
      title: 'Introduction to Generative AI Studio',
      desc: 'Hands-on knowledge of generative AI concepts & Vertex AI',
      tags: ['genai', 'vertex ai', 'simplilearn'],
      bgColor: '#fcfbf7',
      tapeColor: 'rgba(251, 236, 198, 0.8)',
      image: '/Images/GEN AI STUDIO.png',
      link: '#',
      tilt: -1,
      date: 'May 2026'
    },
    {
      title: 'GenAI Powered Data Analytics',
      desc: 'Tata Data Analytics Job Simulation',
      tags: ['data analytics', 'forage'],
      bgColor: '#f6fbfe',
      tapeColor: 'rgba(200, 230, 250, 0.7)',
      image: '/Images/FORGED.png',
      link: '#',
      tilt: 1.2,
      date: 'Apr 2026'
    },
    {
      title: 'AI for Beginners',
      desc: 'Foundational understanding of AI\'s impact & ethics',
      tags: ['ai ethics', 'hp life'],
      bgColor: '#fcf8f2',
      tapeColor: 'rgba(250, 218, 198, 0.8)',
      image: '/Images/AI FOR BEGINNER HP.jpg',
      link: '#',
      tilt: -1.5,
      date: 'Mar 2026'
    },
    {
      title: 'Claude 101',
      desc: 'Prompt Engineering & Agentic Workflows via Anthropic',
      tags: ['claude', 'prompt engineering'],
      bgColor: '#f5faf5',
      tapeColor: 'rgba(198, 235, 210, 0.7)',
      image: '/Images/Screenshot 2026-06-02 181930.png',
      link: '#',
      tilt: 1,
      date: 'Mar 2026'
    },
    {
      title: 'Data Structures & Algorithms',
      desc: 'Certified in DSA with real-world problem solving',
      tags: ['dsa', 'simplilearn'],
      bgColor: '#fdfbfa',
      tapeColor: 'rgba(218, 199, 245, 0.7)',
      image: '/Images/BASICS OF DSA SIMPLELEARN.png',
      link: '#',
      tilt: -2,
      date: 'Sep 2025'
    },
    {
      title: 'Programming in JAVA',
      desc: 'Strong command over Java and application logic',
      tags: ['java', 'vit'],
      bgColor: '#fafcf9',
      tapeColor: 'rgba(202, 224, 195, 0.7)',
      image: '/Images/Programming in JAVA.png',
      link: '#',
      tilt: 2,
      date: 'Nov 2025'
    },
    {
      title: 'Fundamentals Of AI And ML',
      desc: 'Core algorithms, models, and real-world AI applications',
      tags: ['machine learning', 'vit'],
      bgColor: '#fcfbf7',
      tapeColor: 'rgba(251, 236, 198, 0.8)',
      image: '/Images/Fundamentals Of AI And ML Certificate.png',
      link: '#',
      tilt: -1.2,
      date: 'Sep 2025'
    },
    {
      title: 'Python Essentials',
      desc: 'Foundation in core Python programming via Vityarthi',
      tags: ['python', 'vit'],
      bgColor: '#f6fbfe',
      tapeColor: 'rgba(200, 230, 250, 0.7)',
      image: '/Images/PYTHON ESSENTIAL VITYARTHI.png',
      link: '#',
      tilt: 1.5,
      date: 'Sep 2024'
    }
  ];

  const currentList = activeTab === 'projects' ? projectsList : experienceList;

  return (
    <section id="case-studies" className="min-h-[100vh] flex flex-col justify-center py-24 px-6 md:px-12 w-full max-w-7xl mx-auto overflow-hidden">
      {/* Scroll Trigger Header with Switch Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mb-16 flex flex-col items-center md:items-start gap-4"
      >
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 md:gap-6">
          <button
            onClick={() => setActiveTab('experience')}
            className={`text-3xl md:text-5xl font-sans font-black uppercase tracking-tighter transition-all duration-300 cursor-pointer select-none ${
              activeTab === 'experience' ? 'text-primary scale-100' : 'text-black/25 hover:text-black/40 scale-95'
            }`}
          >
            Experience
          </button>

          {/* Interactive Toggle Switch */}
          <div 
            onClick={() => setActiveTab(prev => prev === 'projects' ? 'experience' : 'projects')}
            className="w-14 h-8 bg-black/5 hover:bg-black/10 border border-black/10 rounded-full p-1 flex items-center cursor-pointer transition-colors relative"
            title="Toggle projects view"
          >
            <motion.div 
              layout
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className="w-6 h-6 bg-primary rounded-full shadow-md"
              animate={{
                x: activeTab === 'experience' ? 0 : 22
              }}
            />
          </div>

          <button
            onClick={() => setActiveTab('projects')}
            className={`text-3xl md:text-5xl font-sans font-black uppercase tracking-tighter transition-all duration-300 cursor-pointer select-none ${
              activeTab === 'projects' ? 'text-primary scale-100' : 'text-black/25 hover:text-black/40 scale-95'
            }`}
          >
            Projects
          </button>
        </div>
        
        <p className="text-[#6b6b6b] text-base md:text-lg font-medium text-center md:text-left mt-2">
          {activeTab === 'projects' 
            ? 'building AI-powered applications and scalable web solutions' 
            : 'continuously exploring emerging AI tools and modern software engineering'}
        </p>
      </motion.div>

      {/* Case Study Cards Redesigned as Paper/Notebook Notes with AnimatePresence for Tab Switching */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 min-h-[640px]">
        <AnimatePresence mode="wait">
          {currentList.map((project, i) => (
            <motion.div
              key={`${activeTab}-${i}`}
              initial={{ opacity: 0, y: 40, rotate: project.tilt * 2 }}
              animate={{ opacity: 1, y: 0, rotate: project.tilt }}
              exit={{ opacity: 0, y: -20, rotate: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, type: 'spring', bounce: 0.1 }}
              whileHover={{ y: -12, rotate: 0, boxShadow: '0 30px 60px rgba(0,0,0,0.12)' }}
              className="group block relative rounded-[4px] p-8 pt-12 pb-6 flex flex-col h-[620px] transition-shadow shadow-[0_10px_35px_rgba(0,0,0,0.05),_0_2px_8px_rgba(0,0,0,0.02)] border border-black/5"
              style={{ 
                backgroundColor: project.bgColor,
              }}
            >
              {/* Washi Tape holding the sheet at the top */}
              <div 
                className="washi-tape"
                style={{
                  top: '-10px',
                  left: '50%',
                  transform: `translateX(-50%) rotate(${project.tilt * -2}deg)`,
                  backgroundColor: project.tapeColor,
                  width: '100px',
                  height: '22px'
                }}
              />

              {/* Ruled notebook line background overlay */}
              <div className="absolute inset-0 notebook-ruled opacity-80 pointer-events-none rounded-[4px] m-4"></div>

              <div className="mb-6 z-10 relative">
                {/* Handwritten style date */}
                {project.date && (
                  <span className="font-handwriting text-primary text-base md:text-lg font-semibold tracking-wider block mb-2 opacity-80">
                    {project.date}
                  </span>
                )}
                
                <h3 className="text-2xl md:text-3xl font-bold text-[#1a1a1a] mb-4 tracking-tight font-sans">
                  {project.title}
                </h3>
                
                <p className="text-[#4a4a4a] text-sm md:text-base leading-relaxed mb-6 max-w-md font-sans">
                  {project.desc}
                </p>
                
                {/* Custom Mini Tape Highlight Tags */}
                <div className="flex flex-wrap gap-2.5">
                  {project.tags.map((tag, tagIndex) => (
                    <span 
                      key={tag} 
                      className="px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#333] border border-black/5 relative shadow-sm"
                      style={{
                        backgroundColor: tagIndex % 2 === 0 ? '#fff9c4' : '#ffe0b2',
                        transform: `rotate(${(tagIndex % 2 === 0 ? -1.5 : 1.5) * (tagIndex + 1)}deg)`,
                        borderRadius: '1px'
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

               <div className="mt-auto relative z-10 w-full flex justify-center items-end flex-grow pt-4 overflow-hidden rounded-[8px]">
                 <motion.div
                   whileHover={{ scale: 1.03 }}
                   transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                   className="relative w-full h-full"
                 >
                   {project.video ? (
                     <video 
                       src={project.video} 
                       autoPlay 
                       loop 
                       muted 
                       playsInline
                       className="w-full h-auto drop-shadow-2xl rounded-t-[16px] object-cover" 
                     />
                   ) : (
                     <img 
                       src={project.image} 
                       alt={project.title} 
                       className="w-full h-full p-2 drop-shadow-2xl rounded-t-[16px] object-contain bg-white" 
                     />
                   )}
                 </motion.div>
              </div>
              
              {/* Interactive Actions Menu */}
              {activeTab === 'projects' && (
                <div className="absolute top-6 right-6 z-30">
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setOpenMenuId(openMenuId === `${activeTab}-${i}` ? null : `${activeTab}-${i}`);
                    }}
                    className="w-12 h-12 bg-white/90 backdrop-blur-md border border-white/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-primary"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-300 ${openMenuId === `${activeTab}-${i}` ? 'rotate-45 text-red-500' : ''}`}>
                      {openMenuId === `${activeTab}-${i}` ? (
                        <path d="M18 6L6 18M6 6l12 12"/>
                      ) : (
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      )}
                    </svg>
                  </button>
                  
                  {/* Popover Menu */}
                  <AnimatePresence>
                    {openMenuId === `${activeTab}-${i}` && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.8, y: -10, x: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: -10, x: 10 }}
                        transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                        className="absolute top-14 right-0 bg-white/95 backdrop-blur-xl border border-white/50 shadow-2xl rounded-2xl p-2 min-w-[220px] flex flex-col gap-1 origin-top-right z-50"
                      >
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 hover:bg-black/5 rounded-xl transition-colors text-sm font-medium text-gray-800">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                          Live Link
                        </a>
                        <a href={project.linkedinLink || '#'} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 hover:bg-black/5 rounded-xl transition-colors text-sm font-medium text-gray-800">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                          LinkedIn Post
                        </a>
                        <a href={project.githubLink || '#'} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 hover:bg-black/5 rounded-xl transition-colors text-sm font-medium text-gray-800">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                          GitHub Repo
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </section>
  );
}
