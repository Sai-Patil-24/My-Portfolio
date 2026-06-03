import React, { useState } from 'react';
import { motion } from 'framer-motion';
import StickyNote from './StickyNote';
import Navbar from './Navbar';

export default function HeroSection() {
  const [draggedZ, setDraggedZ] = useState({
    polaroid: 18,
  });

  const name = "Sai Patil";
  const [typedText, setTypedText] = useState("");
  
  React.useEffect(() => {
    const fullText = `Hey! I'm ${name}`;
    let currentText = "";
    let isDeleting = false;
    let i = 0;
    let timer: any;
    
    const tick = () => {
      if (!isDeleting && i < fullText.length) {
        currentText = fullText.slice(0, i + 1);
        setTypedText(currentText);
        i++;
        timer = setTimeout(tick, 120);
      } else if (!isDeleting && i === fullText.length) {
        isDeleting = true;
        timer = setTimeout(tick, 3000); // Pause before deleting
      } else if (isDeleting && i > 0) {
        currentText = fullText.slice(0, i - 1);
        setTypedText(currentText);
        i--;
        timer = setTimeout(tick, 60); // Delete faster
      } else if (isDeleting && i === 0) {
        isDeleting = false;
        timer = setTimeout(tick, 800); // Pause before typing again
      }
    };
    
    timer = setTimeout(tick, 500);
    return () => clearTimeout(timer);
  }, []);

  const updateZ = (item: string) => {
    setDraggedZ(prev => ({
      ...prev,
      [item]: Math.max(...Object.values(prev)) + 1
    }));
  };

  const mainTitleTop = "AI & ML";
  const mainTitleBottom = "FULL-STACK DEVELOPER";

  const stickyNotes: Array<{id: string, text: string, x: string, y: string, rotation: number, color: string, delay: number, icon?: 'smile' | 'sparkle' | 'none', floatDuration?: number}> = [
    { id: 'note1', text: 'Why does the\nAI model\nhallucinate?', x: '16%', y: '19%', rotation: -4, color: '#fce3b8', delay: 0.3, icon: 'smile', floatDuration: 4.2 },
    { id: 'note2', text: 'What if every\nboring task had\nan AI agent?', x: '70%', y: '18%', rotation: -3, color: '#fff9c4', delay: 0.5, floatDuration: 3.6 },
    { id: 'note3', text: 'Late night idea:\nbuild it first,\nsleep later.', x: '10%', y: '64%', rotation: -4, color: '#ffdf98', delay: 0.7, floatDuration: 4.8 },
  ];

  return (
    <section className="p-4 md:p-6 w-full relative">
      <div className="relative w-full min-h-[calc(100vh-2rem)] md:min-h-[calc(100vh-3rem)] rounded-[24px] md:rounded-[32px] overflow-hidden bg-primary shadow-2xl">
        {/* Dotted Grid Overlay */}
        <div className="absolute inset-0 bg-grid-pattern pointer-events-none"></div>

        {/* Navbar */}
        <Navbar />

        {/* Central Text Container */}
        <div className="relative z-20 flex flex-col items-center justify-center pt-20 pb-12 h-full min-h-[75vh] max-w-4xl mx-auto pointer-events-none">
          
          <div className="relative flex flex-col items-center mt-16 md:mt-24">

            {/* Greeting text wrapper with fixed height to prevent vertical jitter during typing */}
            <div className="h-8 md:h-10 flex items-center justify-center mb-1 relative z-30">
              <p className="text-2xl md:text-3xl text-white font-semibold drop-shadow-sm pointer-events-auto flex items-center">
                {typedText}
                <span className="inline-block w-1 h-6 md:h-7 ml-1 bg-white animate-pulse"></span>
              </p>
            </div>

            {/* Main Title */}
            <div className="relative z-20 mt-1">



              <motion.h1
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.1, type: 'spring' }}
                className="text-center font-display uppercase text-white tracking-wide select-none relative z-20"
                style={{
                  fontSize: 'clamp(40px, 9vw, 110px)',
                  lineHeight: 0.85,
                  textShadow: '0 8px 30px rgba(0,0,0,0.1)'
                }}
              >
                {mainTitleTop}<br />{mainTitleBottom}
              </motion.h1>



            </div>

          </div>

        </div>

        {/* Bottom Right Polaroid — outer div floats via CSS, inner motion.div handles drag */}
        <div
          className="absolute hidden sm:block w-[160px] animate-float pointer-events-none z-10"
          style={{ right: '10%', bottom: '10%', animationDuration: '5s' }}
        >
          <motion.div
            drag
            dragMomentum={false}
            dragElastic={0.1}
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: -4 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileDrag={{ scale: 1.08, zIndex: 60 }}
            className="cursor-grab active:cursor-grabbing pointer-events-auto"
            style={{ position: 'relative' }}
          >
            <div className="bg-white p-2 pb-5 relative" style={{
              boxShadow: '0 15px 35px rgba(0,0,0,0.2), 0 4px 10px rgba(0,0,0,0.1)',
            }}>
              <div className="border border-gray-200 overflow-hidden">
                <img 
                  src="/Images/WhatsApp Image 2026-06-02 at 4.04.48 PM.jpeg" 
                  alt="Sai Patil" 
                  draggable={false}
                  className="w-full h-auto object-cover pointer-events-none saturate-150 select-none" 
                />
              </div>
            </div>
          </motion.div>
        </div>





        {/* Draggable Sticky Notes — pointer-events-none wrapper so it doesn't block polaroid */}
        <div className="absolute inset-0 pointer-events-none z-10">
          {stickyNotes.map((note) => (
            <StickyNote
              key={note.id}
              text={note.text}
              initialX={note.x}
              initialY={note.y}
              rotation={note.rotation}
              color={note.color}
              delay={note.delay}
              icon={note.icon}
              floatDuration={note.floatDuration}
              className="!max-w-[260px] !text-[18px] md:!text-[20px] !p-6 !pt-8 !pb-6 pointer-events-auto"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
