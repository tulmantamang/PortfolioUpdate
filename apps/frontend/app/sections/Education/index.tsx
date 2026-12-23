'use client';

import React from 'react';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { MotionReveal, MotionCard } from '../Shared/MotionReveal';

const TRAINING_AND_EDUCATION = [
  {
    id: 'techaxis',
    type: 'Training',
    title: 'Software QA Training',
    institution: 'TechAxis',
    location: 'Lalitpur',
    period: '',
    logo: '/logos/techaxis.png',
    logoAlt: 'TechAxis logo',
    logoBg: 'bg-[#124e66]',
    description:
      'Hands-on training covering manual, API, performance, security, and automation testing.',
    tags: ['Manual Testing', 'API Testing', 'Performance', 'Security', 'Automation'],
    Icon: Award,
    accent: 'text-[#10B981]',
  },
  {
    id: 'bca',
    type: 'Education',
    title: 'Bachelor in Computer Application (BCA)',
    institution: 'Reliance College, Tribhuvan University',
    location: 'Kathmandu',
    period: '2022 – Present',
    logo: '',
    logoAlt: '',
    logoBg: '',
    description:
      'Undergraduate degree building foundations in software development, databases, web technologies, and computer systems.',
    tags: ['Tribhuvan University', 'Software Development', 'Databases'],
    Icon: GraduationCap,
    accent: 'text-[#38BDF8]',
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="section-container">
      <MotionReveal className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <div className="section-tag">Training &amp; Education</div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-100">
            Learning &amp; <span className="gradient-text">Credentials</span>
          </h2>
        </div>
        <p className="text-zinc-400 text-sm max-w-sm">
          Formal Software QA training paired with an ongoing computer
          applications degree.
        </p>
      </MotionReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {TRAINING_AND_EDUCATION.map((item, idx) => (
          <MotionCard
            key={item.id}
            delay={idx * 0.1}
            className="bento-card p-6 flex flex-col gap-5"
          >
            <div className="flex items-start gap-4">
              {item.logo ? (
                <div
                  className={`w-24 h-12 rounded-xl ${item.logoBg} p-1.5 flex items-center justify-center flex-shrink-0 ring-1 ring-white/10 overflow-hidden`}
                >
                  <img
                    src={item.logo}
                    alt={item.logoAlt}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              ) : (
                <div className="w-12 h-12 rounded-xl bg-[#0D0D10] border border-[#222227] flex items-center justify-center flex-shrink-0">
                  <item.Icon className={`w-5 h-5 ${item.accent}`} />
                </div>
              )}

              <div className="min-w-0">
                <span
                  className={`font-mono text-[10px] uppercase tracking-wider font-medium ${item.accent}`}
                >
                  {item.type}
                </span>
                <h3 className="text-lg font-bold tracking-[-0.02em] text-zinc-100 leading-snug mt-0.5">
                  {item.title}
                </h3>
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-zinc-200 text-sm font-medium">
                {item.institution}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-zinc-500">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3 h-3" />
                  {item.location}
                </span>
                {item.period && (
                  <span className="inline-flex items-center gap-1.5 text-zinc-400">
                    <Calendar className={`w-3 h-3 ${item.accent}`} />
                    {item.period}
                  </span>
                )}
              </div>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed flex-1">
              {item.description}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span key={tag} className="tech-pill">
                  {tag}
                </span>
              ))}
            </div>
          </MotionCard>
        ))}
      </div>
    </section>
  );
}
