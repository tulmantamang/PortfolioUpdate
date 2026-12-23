'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { MotionReveal } from '../Shared/MotionReveal';

type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  logo: string;
  logoAlt: string;
  location?: string;
  period?: string;
  domain?: string;
  accentColor: string;
  dotClass: string;
  badgeText: string;
  highlights: string[];
  tools?: string[];
};

const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'silicon-hub',
    role: 'QA Intern',
    company: 'Silicon Hub',
    logo: '/logos/siliconhub.png',
    logoAlt: 'Silicon Hub logo',
    location: 'Kathmandu',
    period: 'Jun 9 – Sep 9, 2026',
    domain: 'SaaS Portals',
    accentColor: 'text-[#10B981]',
    dotClass: 'bg-[#10B981] shadow-[0_0_12px_rgba(16,185,129,0.75)]',
    badgeText: 'QA Internship',
    highlights: [
      'Performed manual testing of SaaS portals covering authentication, dashboard, orders, POS, finance, reports, and master administration modules.',
      'Designed and executed functional, regression, UI, exploratory, negative, and edge-case tests.',
      'Documented and reported defects with clear reproduction steps, expected vs. actual results, severity, and priority.',
      'Performed API, database, and UI automation testing using Postman, SQL, and Playwright.',
    ],
    tools: ['Manual Testing', 'Postman', 'SQL', 'Playwright', 'SaaS Portals'],
  },
  {
    id: 'frontbooth',
    role: 'QA Intern',
    company: 'Frontbooth',
    logo: '/logos/frontbooth.png',
    logoAlt: 'Frontbooth logo',
    period: 'Jul 8 – Oct 20',
    domain: 'Fintech',
    accentColor: 'text-[#38BDF8]',
    dotClass: 'bg-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.75)]',
    badgeText: 'QA Internship · Fintech',
    highlights: [
      'Tested multi-user TMS workflows across Branch Maker, CTO Maker, Swift Maker, Checker, and related approval roles.',
      'Verified end-to-end data flow, status transitions, and handoffs between maker and checker stages.',
      'Validated role-based actions and workflow integrity to ensure accurate data progression across each step.',
    ],
    tools: ['TMS Workflows', 'Maker-Checker', 'Fintech', 'Quality Assurance'],
  },
  {
    id: 'unitech-it',
    role: 'Customer Service Representative',
    company: 'Unitech IT Solution',
    logo: '/logos/unitech-it-solution.png',
    logoAlt: 'Unitech IT Solution logo',
    location: 'Kathmandu',
    period: 'Apr 2022 – Jan 2023',
    accentColor: 'text-zinc-300',
    dotClass: 'bg-zinc-400 shadow-[0_0_10px_rgba(161,161,170,0.5)]',
    badgeText: 'Support Experience',
    highlights: [
      'Provided first-level technical support and handled customer queries related to IT services.',
      "Developed the ability to understand problems from the user's side — directly informing test scenario creation.",
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-container">
      <MotionReveal className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <div className="section-tag">Experience</div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-100">
            Work &amp; <span className="gradient-text">Internships</span>
          </h2>
        </div>
        <p className="text-zinc-400 text-sm max-w-sm">
          Hands-on QA internship experience across SaaS and fintech, backed by
          user-facing technical support.
        </p>
      </MotionReveal>

      <div className="relative md:pl-10">
        {/* Animated gradient timeline rail */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleY: 0, opacity: 0.4 }}
          whileInView={{ scaleY: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:block absolute left-3 top-6 bottom-6 w-px origin-top bg-gradient-to-b from-[#10B981]/80 via-[#38BDF8]/60 to-zinc-700"
        />

        <div className="space-y-4">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              whileHover={{ y: -2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative bento-card p-5 sm:p-6 space-y-4"
            >
              {/* Timeline node dot */}
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: idx * 0.1 + 0.2, duration: 0.3 }}
                className={`hidden md:block absolute -left-[33px] top-8 w-2.5 h-2.5 rounded-full ring-4 ring-[#09090B] ${exp.dotClass}`}
              />

              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex items-start gap-4 min-w-0">
                  <div className="w-24 h-12 sm:w-28 sm:h-14 rounded-xl bg-white p-2 flex items-center justify-center flex-shrink-0 ring-1 ring-white/10 overflow-hidden">
                    <img
                      src={exp.logo}
                      alt={exp.logoAlt}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>

                  <div className="space-y-1 min-w-0">
                    <span
                      className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-wider ${exp.accentColor}`}
                    >
                      <Briefcase className="w-3 h-3" />
                      {exp.badgeText}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold tracking-[-0.02em] text-zinc-100 leading-snug">
                      {exp.role}
                    </h3>
                    <p className="text-zinc-400 text-sm">
                      {exp.company}
                      {exp.domain ? (
                        <span className="text-zinc-500"> · {exp.domain}</span>
                      ) : null}
                    </p>
                  </div>
                </div>

                {(exp.period || exp.location) && (
                  <div className="flex flex-row sm:flex-col sm:items-end gap-3 sm:gap-1 font-mono text-[11px] text-zinc-400 flex-shrink-0 sm:pt-1">
                    {exp.period && (
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className={`w-3 h-3 ${exp.accentColor}`} />
                        {exp.period}
                      </span>
                    )}
                    {exp.location && (
                      <span className="inline-flex items-center gap-1.5 text-zinc-500">
                        <MapPin className="w-3 h-3" />
                        {exp.location}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <ul className="space-y-2 text-sm text-zinc-300 leading-relaxed">
                {exp.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className={`w-4 h-4 ${exp.accentColor} flex-shrink-0 mt-0.5`}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {exp.tools && exp.tools.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {exp.tools.map((tool) => (
                    <span key={tool} className="tech-pill">
                      {tool}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
