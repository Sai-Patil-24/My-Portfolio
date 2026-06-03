import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ProjectsSection from '@/components/ProjectsSection';
import CertificatesSection from '@/components/CertificatesSection';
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
      <div className="h-[75vh] w-full pointer-events-none" aria-hidden="true" />
      
      {/* About Me */}
      <StickySection zIndex={10} className="rounded-t-[48px]">
        <AboutMe />
      </StickySection>
      <div className="h-[75vh] w-full pointer-events-none" aria-hidden="true" />
        
      {/* Skills Board */}
      <StickySection zIndex={20} className="rounded-t-[48px]">
        <SkillsBoard />
      </StickySection>
      
      {/* Scroll Lock Spacer for Workspace */}
      {/* This forces the user to explicitly scroll 75vh past the board before the Projects section appears */}
      <div className="h-[75vh] w-full pointer-events-none" aria-hidden="true" />

        
      {/* Experience & Projects Toggle */}
      <StickySection zIndex={30} className="rounded-t-[48px]">
        <ProjectsSection />
      </StickySection>
      <div className="h-[75vh] w-full pointer-events-none" aria-hidden="true" />

      {/* Certificates — Scroll-Driven Stacked Deck */}
      <StickySection zIndex={40} className="rounded-t-[48px]">
        <CertificatesSection />
      </StickySection>
        
      {/* Footer */}
      <StickySection zIndex={50} className="rounded-t-[48px]">
        <Footer />
      </StickySection>
      
    </main>
  );
}
