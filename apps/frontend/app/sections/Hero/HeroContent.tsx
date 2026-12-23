'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckSquare,
  Download,
  ArrowUpRight,
  MapPin,
} from 'lucide-react';
import { FiGithub, FiLinkedin, FiYoutube, FiMail } from 'react-icons/fi';
import { PERSONAL_INFO } from '../../config/personal';
import { Magnetic } from '../Shared/MotionReveal';
import InteractiveTerminalCard from './HeroScene';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="section-container !pt-20 md:!pt-28 !pb-10 relative overflow-hidden"
    >
      {/* Subtle ambient glow behind bento */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[360px] rounded-full blur-3xl opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(16,185,129,0.08) 55%, transparent 75%)',
        }}
      />

      {/* Asymmetric Editorial Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch relative z-10">
        {/* ── 1. Main Kinetic Headline Card ────────────────────────────── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="bento-card lg:col-span-7 lg:row-span-2 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8"
        >
          <div className="space-y-5">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.05}
              className="availability-badge w-fit"
            >
              <span className="availability-dot" />
              <span>Open to Junior QA roles &amp; internships</span>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.12}
              className="space-y-2"
            >
              <p className="font-mono text-xs text-zinc-500 uppercase tracking-[0.16em]">
                Aspiring QA Engineer
              </p>
              <h1 className="text-4xl sm:text-5xl xl:text-[3.75rem] font-bold tracking-[-0.035em] leading-[1.04] text-zinc-100">
                Tulman{' '}
                <span className="gradient-text">Tamang</span>
              </h1>
            </motion.div>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.2}
              className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-[540px]"
            >
              BCA student with QA internship experience in manual testing, API
              testing and Playwright automation. My MERN background helps me
              understand where bugs come from.
            </motion.p>
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.28}
            className="space-y-6"
          >
            {/* Magnetic CTA buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <Magnetic>
                <a href="#experience" id="hero-view-experience" className="btn-primary">
                  <CheckSquare className="w-4 h-4" />
                  View Experience
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download
                  id="hero-download-cv"
                  className="btn-ghost"
                  onClick={() => {
                    if (typeof window !== 'undefined' && (window as any).gtag) {
                      (window as any).gtag('event', 'download_resume', {
                        event_category: 'engagement',
                        event_label: 'hero_section',
                      });
                    }
                  }}
                >
                  <Download className="w-4 h-4" />
                  Download CV
                </a>
              </Magnetic>

              <a
                href="#contact"
                id="hero-contact"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-zinc-400 hover:text-[#38BDF8] transition-colors"
              >
                Contact Me
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Social links */}
            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[#222227]">
              {[
                { label: 'GitHub', href: PERSONAL_INFO.github, Icon: FiGithub },
                { label: 'LinkedIn', href: PERSONAL_INFO.linkedin, Icon: FiLinkedin },
                { label: 'YouTube', href: PERSONAL_INFO.youtube, Icon: FiYoutube },
                { label: 'Email', href: `mailto:${PERSONAL_INFO.email}`, Icon: FiMail },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D0D10] border border-[#222227] text-zinc-400 hover:text-zinc-100 hover:border-[#38BDF8]/40 text-xs font-mono transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* ── 2. Interactive Profile Bento Card ────────────────────────── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.16}
          className="bento-card bento-card-emerald lg:col-span-5 p-4 flex items-center gap-4 group"
        >
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border border-[#222227] bg-zinc-900 flex-shrink-0">
            <img
              src="/profile.jpg"
              alt="Tulman Tamang"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          <div className="space-y-2 min-w-0">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-400">
              <MapPin className="w-3.5 h-3.5 text-[#38BDF8] flex-shrink-0" />
              <span className="truncate">{PERSONAL_INFO.location}</span>
            </div>
            <div className="text-sm font-semibold text-zinc-100 leading-snug">
              BCA · Tribhuvan University
            </div>
            <div className="font-mono text-[11px] text-[#10B981] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
              Seeking first QA role
            </div>
          </div>
        </motion.div>

        {/* ── 3. Live Interactive Terminal / Stack Card ────────────────── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.24}
          className="lg:col-span-5 flex flex-col"
        >
          <InteractiveTerminalCard />
        </motion.div>
      </div>
    </section>
  );
}
