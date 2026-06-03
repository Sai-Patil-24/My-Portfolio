import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface StickyNoteProps {
  text: string;
  initialX: string | number;
  initialY: string | number;
  rotation?: number;
  color?: string;
  delay?: number;
  className?: string;
  icon?: 'smile' | 'sparkle' | 'none';
  floatDuration?: number;
  dragConstraints?: React.RefObject<any>;
  isAbsolute?: boolean;
}

export default function StickyNote({
  text,
  initialX,
  initialY,
  rotation = 0,
  color = '#fff9c4',
  delay = 0,
  className = '',
  icon = 'none',
  floatDuration = 4,
  dragConstraints,
  isAbsolute = true,
}: StickyNoteProps) {
  const [isDragging, setIsDragging] = useState(false);

  const playPopSound = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      const audioCtx = new AudioContext();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(600, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.1);
      
      gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
      
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.1);
    } catch(e) {
      console.warn("Audio context not supported or blocked");
    }
  };

  return (
    /* Outer wrapper: positioned absolutely if isAbsolute is true + CSS float animation on the whole card */
    <div
      className={`${isAbsolute ? 'absolute ' : ''}animate-float`}
      style={{
        ...(isAbsolute ? { left: initialX, top: initialY } : {}),
        animationDuration: `${floatDuration}s`,
        animationDelay: `${delay}s`,
      }}
    >
      {/* Inner motion.div: handles drag, entrance animation, hover */}
      <motion.div
        drag
        dragConstraints={dragConstraints}
        dragMomentum={false}
        dragElastic={0.1}
        onDragStart={() => { setIsDragging(true); playPopSound(); }}
        onDragEnd={() => setIsDragging(false)}
        initial={{ opacity: 0, scale: 0.8, rotate: rotation }}
        animate={{ opacity: 1, scale: 1, rotate: rotation }}
        transition={{ delay, duration: 0.4, type: 'spring', stiffness: 200 }}
        whileHover={{ scale: 1.05, rotate: rotation + 1 }}
        whileDrag={{ scale: 1.08 }}
        className={`cursor-grab active:cursor-grabbing font-handwriting text-[#333] text-[15px] leading-[1.4] p-5 pt-7 pb-5 sticky-note-realistic max-w-[220px] origin-center select-none rounded-[2px] border border-black/5 ${className}`}
        style={{
          backgroundColor: color,
          zIndex: isDragging ? 50 : 10,
          boxShadow: '0 8px 20px rgba(0,0,0,0.12), 0 2px 6px rgba(0,0,0,0.08)',
          position: 'relative',
        }}
      >
        {/* Tape Graphic centered at the top of the note */}
        <div 
          className="washi-tape"
          style={{
            top: '-8px',
            left: '50%',
            transform: 'translateX(-50%) rotate(1deg)',
            opacity: 0.75,
          }}
        />

        {text.split('\n').map((line, i) => (
          <React.Fragment key={i}>
            {line}
            {i < text.split('\n').length - 1 && <br />}
          </React.Fragment>
        ))}

        {/* Hand-drawn SVG Icons */}
        {icon === 'smile' && (
          <svg viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" className="absolute bottom-3 right-3 w-6 h-6">
            <circle cx="7" cy="9" r="1.5" fill="#333" stroke="none" />
            <circle cx="15" cy="9" r="1.5" fill="#333" stroke="none" />
            <path d="M6 14c2.5 3 6.5 3 9 0" />
          </svg>
        )}
        
        {icon === 'sparkle' && (
          <svg viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="absolute bottom-3 right-3 w-5 h-5">
            <path d="M12 3l1 5 5 1-5 1-1 5-1-5-5-1 5-1z" fill="#333" />
          </svg>
        )}
      </motion.div>
    </div>
  );
}
