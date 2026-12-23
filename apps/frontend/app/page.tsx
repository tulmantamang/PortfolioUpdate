import React from 'react';
import HeroSection from './sections/Hero/HeroContent';
import AboutSection from './sections/About';
import ExperienceSection from './sections/Experience';
import SkillsSection from './sections/Skills';
import ProjectsSection from './sections/Projects';
import EducationSection from './sections/Education';
import GitHubSection from './sections/GitHub';
import ContactSection from './sections/Contact';

/**
 * Homepage — composes all portfolio sections.
 * Server component: Navbar and Footer are in the layout.
 */
export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#09090B] ambient-canvas relative overflow-x-clip">
      <div className="ambient-aurora" aria-hidden="true" />
      <div className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <GitHubSection />
        <ContactSection />
      </div>
    </main>
  );
}
