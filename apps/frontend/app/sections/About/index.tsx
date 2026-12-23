'use client';

import React from 'react';
import { MapPin, BookOpen, CheckCircle2, Briefcase, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../../config/personal';
import { MotionReveal, MotionCard } from '../Shared/MotionReveal';

const HIGHLIGHTS = [
  {
    label: 'Primary Focus',
    value: 'Manual, API & Playwright',
    Icon: CheckCircle2,
    accent: 'text-[#10B981]',
  },
  {
    label: 'QA Internships',
    value: 'Silicon Hub · Frontbooth',
    Icon: Briefcase,
    accent: 'text-[#38BDF8]',
  },
  {
    label: 'Education',
    value: 'BCA @ Tribhuvan Univ.',
    Icon: BookOpen,
    accent: 'text-zinc-200',
  },
  {
    label: 'Based In',
    value: PERSONAL_INFO.location,
    Icon: MapPin,
    accent: 'text-[#38BDF8]',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-container">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Bio Card */}
        <MotionReveal className="bento-card lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="section-tag">About Me</div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-100 leading-tight">
              Focused on{' '}
              <span className="gradient-text">Software Quality</span>
            </h2>

            <div className="space-y-3 text-zinc-400 text-sm sm:text-base leading-relaxed">
              <p>
                I&apos;m <span className="text-zinc-100 font-medium">Tulman Tamang</span>,
                a BCA student at{' '}
                <span className="text-zinc-200">Reliance College, Tribhuvan University</span>{' '}
                with hands-on QA internship experience in manual testing, API
                testing with Postman, and UI automation with Playwright.
              </p>
              <p>
                During my QA internship at Silicon Hub, I tested SaaS portal
                modules end to end—writing test cases, running functional,
                regression, UI, exploratory, negative, and edge-case checks, and
                logging clear defects with severity and priority. I also completed
                a QA internship in fintech at Frontbooth.
              </p>
              <p>
                My <span className="text-zinc-200">MERN development background</span>{' '}
                is a supporting strength: understanding how React UIs, Express
                APIs, and databases work together helps me think deeper about
                edge cases and root causes.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={PERSONAL_INFO.resumeUrl}
              download
              id="about-download-resume"
              className="btn-primary"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
            <a href="#contact" id="about-contact" className="btn-ghost">
              Let&apos;s Talk
            </a>
          </div>
        </MotionReveal>

        {/* Factual Highlight Tiles (2x2 Bento) */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {HIGHLIGHTS.map((item, idx) => (
            <MotionCard
              key={item.label}
              delay={idx * 0.06}
              className="bento-card p-5 flex flex-col justify-between gap-4"
            >
              <div className="w-9 h-9 rounded-xl bg-[#0D0D10] border border-[#222227] flex items-center justify-center">
                <item.Icon className={`w-4 h-4 ${item.accent}`} />
              </div>
              <div className="space-y-1">
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  {item.label}
                </div>
                <div className="text-base font-semibold text-zinc-100 leading-snug">
                  {item.value}
                </div>
              </div>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
