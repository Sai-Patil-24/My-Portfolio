import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ProjectsSection from '@/components/ProjectsSection';
import SkillsBoard from '@/components/SkillsBoard';
import AboutMe from '@/components/AboutMe';
import Footer from '@/components/Footer';
import StickySection from '@/components/StickySection';

export default function App() {
  return (
    <main className="bg-background selection:bg-primary selection:text-white relative">
      
      {/* Hero Section */}
      <StickySection zIndex={0} className="rounded-b-[48px] shadow-none border-none">
        <HeroSection />
      </StickySection>
      
      {/* About Me */}
      <StickySection zIndex={10} className="rounded-t-[48px]">
        <AboutMe />
      </StickySection>
        
      {/* Skills Board */}
      <StickySection zIndex={20} className="rounded-t-[48px]">
        <SkillsBoard />
      </StickySection>
        
      {/* Case Studies / Projects */}
      <StickySection zIndex={30} className="rounded-t-[48px]">
        <ProjectsSection />
      </StickySection>
        
      {/* Footer */}
      <StickySection zIndex={40} className="rounded-t-[48px]">
        <Footer />
      </StickySection>
      
    </main>
  );
}
