import React, { useRef, useEffect, useState, ReactNode } from 'react';

interface StickySectionProps {
  children: ReactNode;
  zIndex: number;
  className?: string;
}

export default function StickySection({ children, zIndex, className = '' }: StickySectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState('0px');

  useEffect(() => {
    const handleResize = () => {
      if (ref.current) {
        const height = ref.current.offsetHeight;
        const vh = window.innerHeight;
        // If content is taller than viewport, stick to bottom. Otherwise, stick to top.
        if (height > vh) {
          setOffset(`calc(100vh - ${height}px)`);
        } else {
          setOffset('0px');
        }
      }
    };
    
    // Initial calculation
    handleResize();
    
    // Listen to window resizes
    window.addEventListener('resize', handleResize);
    
    // Listen to content changes (e.g. tabs switching or images loading)
    const observer = new MutationObserver(handleResize);
    if (ref.current) {
      observer.observe(ref.current, { childList: true, subtree: true, attributes: true });
    }
    
    return () => {
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
    };
  }, []);

  return (
    <div 
      ref={ref}
      className={`sticky w-full shadow-[0_-15px_40px_rgba(0,0,0,0.1)] border-t border-black/5 bg-background ${className}`}
      style={{ top: offset, zIndex }}
    >
      {children}
    </div>
  );
}
