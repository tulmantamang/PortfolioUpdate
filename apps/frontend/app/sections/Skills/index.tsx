'use client';

import React from 'react';
import {
  CheckSquare,
  Zap,
  Database,
  Wrench,
  Layers,
  Code2,
} from 'lucide-react';
import { MotionReveal, MotionCard } from '../Shared/MotionReveal';

const SKILL_CARDS = [
  {
    id: 'testing',
    label: 'Testing',
    span: 'lg:col-span-2',
    Icon: CheckSquare,
    accent: 'text-[#10B981]',
    skills: [
      'Manual',
      'Functional',
      'Regression',
      'Exploratory',
      'Smoke and Sanity',
      'Test Case Design',
      'Bug Reporting',
    ],
  },
  {
    id: 'api-automation',
    label: 'API and Automation',
    span: 'lg:col-span-1',
    Icon: Zap,
    accent: 'text-[#38BDF8]',
    skills: ['Postman', 'REST API Testing', 'Playwright (POM, assertions, fixtures)'],
  },
  {
    id: 'database',
    label: 'Database',
    span: 'lg:col-span-1',
    Icon: Database,
    accent: 'text-[#38BDF8]',
    skills: ['MySQL', 'MongoDB', 'Database Testing'],
  },
  {
    id: 'tools',
    label: 'Tools',
    span: 'lg:col-span-1',
    Icon: Wrench,
    accent: 'text-[#10B981]',
    skills: ['Jira', 'Zephyr', 'ClickUp', 'Git', 'GitHub', 'Chrome DevTools', 'JMeter'],
  },
  {
    id: 'process',
    label: 'Process',
    span: 'lg:col-span-1',
    Icon: Layers,
    accent: 'text-zinc-300',
    skills: ['SDLC', 'STLC', 'Agile/Scrum', 'CI/CD basics'],
  },
];

const DEV_SKILLS = ['React', 'Node.js', 'Express', 'Tailwind'];

const MARQUEE_ITEMS = [
  'Playwright',
  'Postman',
  'REST API Testing',
  'Jira',
  'Zephyr',
  'ClickUp',
  'JMeter',
  'MySQL',
  'MongoDB',
  'Chrome DevTools',
  'Git & GitHub',
  'SDLC / STLC',
];

export default function SkillsSection() {
  return (
    <section id="skills" className="section-container">
      <MotionReveal className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <div className="section-tag">QA Skills</div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-100">
            Testing &amp; <span className="gradient-text">Toolkit</span>
          </h2>
        </div>
        <p className="text-zinc-400 text-sm max-w-sm">
          Core QA methodologies, automation tools, and supporting development
          fundamentals.
        </p>
      </MotionReveal>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
        {SKILL_CARDS.map((cat, idx) => (
          <MotionCard
            key={cat.id}
            delay={idx * 0.05}
            className={`bento-card p-5 sm:p-6 flex flex-col gap-4 ${cat.span}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#0D0D10] border border-[#222227] flex items-center justify-center">
                  <cat.Icon className={`w-4 h-4 ${cat.accent}`} />
                </div>
                <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-zinc-200">
                  {cat.label}
                </h3>
              </div>
              <span className="font-mono text-[10px] text-zinc-600">
                0{idx + 1}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span key={skill} className="tech-pill">
                  {skill}
                </span>
              ))}
            </div>
          </MotionCard>
        ))}
      </div>

      {/* Supporting Development Strip (smaller) */}
      <MotionReveal
        delay={0.18}
        className="bento-card px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6"
      >
        <div className="flex items-center gap-2.5">
          <Code2 className="w-4 h-4 text-zinc-400" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            Development (Supporting)
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {DEV_SKILLS.map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 rounded-md bg-[#0D0D10] border border-[#222227] font-mono text-[11px] text-zinc-400"
            >
              {skill}
            </span>
          ))}
        </div>
      </MotionReveal>

      {/* Smooth Infinite Horizontal Marquee of Core QA Tools */}
      <div
        aria-label="Core QA tools marquee"
        className="marquee-track relative overflow-hidden rounded-2xl border border-[#222227] bg-[#111114]/60 py-3"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#09090B] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#09090B] to-transparent z-10" />
        <div className="marquee-inner flex w-max animate-marquee gap-3">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D0D10] border border-[#222227] font-mono text-xs text-zinc-300 whitespace-nowrap"
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  i % 2 === 0 ? 'bg-[#38BDF8]' : 'bg-[#10B981]'
                }`}
              />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
