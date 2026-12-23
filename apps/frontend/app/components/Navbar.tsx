'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  User,
  Briefcase,
  Wrench,
  FolderGit2,
  GraduationCap,
  Code2,
  Mail,
  ArrowUp,
  Menu,
  X,
  ChevronDown,
  Download,
} from 'lucide-react';
import { PERSONAL_INFO } from '../config/personal';

const PRIMARY_NAV = [
  { id: 'about',      label: 'About',      Icon: User,       href: '#about' },
  { id: 'experience', label: 'Experience', Icon: Briefcase,  href: '#experience' },
  { id: 'skills',     label: 'Skills',     Icon: Wrench,     href: '#skills' },
  { id: 'projects',   label: 'Projects',   Icon: FolderGit2, href: '#projects' },
  { id: 'contact',    label: 'Contact',    Icon: Mail,       href: '#contact' },
];

const MORE_NAV = [
  { id: 'education', label: 'Education', Icon: GraduationCap, href: '#education' },
  { id: 'github',    label: 'GitHub',    Icon: Code2,         href: '#github' },
];

const ALL_NAV = [
  { id: 'hero', label: 'Home', Icon: Home, href: '#hero' },
  ...PRIMARY_NAV.slice(0, 4),
  ...MORE_NAV,
  PRIMARY_NAV[4],
];

function scrollToSection(href: string) {
  const id = href.replace('#', '');
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 76;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const moreRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const visibilityMap = useRef<Record<string, number>>({});

  // Track active section
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    ALL_NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visibilityMap.current[id] = entry.intersectionRatio;
          });

          const best = Object.entries(visibilityMap.current).reduce(
            (acc, [k, v]) => (v > acc[1] ? [k, v] : acc),
            ['hero', 0]
          );

          if (best[1] > 0.08) {
            setActiveSection(best[0]);
          }
        },
        {
          threshold: [0, 0.08, 0.2, 0.4, 0.6, 0.8, 1.0],
          rootMargin: '-25% 0px -35% 0px',
        }
      );

      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Back to top visibility
  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 550);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close popovers on outside click or Escape
  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
      if (mobileRef.current && !mobileRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMoreOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const isMoreActive = MORE_NAV.some((item) => item.id === activeSection);

  return (
    <>
      {/* ── Compact Desktop Floating Dock ─────────────────────────────────── */}
      <header className="hidden md:flex fixed top-4 left-0 right-0 z-50 justify-center px-4 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#111114]/85 backdrop-blur-md border border-[#222227] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.85)]"
        >
          {/* Brand monogram */}
          <button
            onClick={() => scrollToSection('#hero')}
            aria-label="Scroll to top"
            className="w-8 h-8 rounded-full bg-zinc-100 text-[#09090B] font-bold text-xs flex items-center justify-center mr-1 hover:bg-[#38BDF8] transition-colors flex-shrink-0"
          >
            TT
          </button>

          <div className="w-px h-4 bg-[#222227] mx-0.5" />

          {PRIMARY_NAV.map(({ id, label, href }) => {
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                onClick={() => {
                  setMoreOpen(false);
                  scrollToSection(href);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-zinc-950'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="dock-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-zinc-100 shadow-sm"
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}

          {/* Compact More Popover */}
          <div className="relative" ref={moreRef}>
            <button
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className={`relative inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                isMoreActive
                  ? 'text-[#38BDF8] bg-[#38BDF8]/10 border border-[#38BDF8]/30'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              <span>More</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  moreOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute right-0 mt-2.5 w-48 rounded-2xl bg-[#111114]/95 backdrop-blur-xl border border-[#222227] p-1.5 shadow-2xl"
                >
                  {MORE_NAV.map(({ id, label, Icon, href }) => {
                    const active = activeSection === id;
                    return (
                      <button
                        key={id}
                        role="menuitem"
                        onClick={() => {
                          setMoreOpen(false);
                          scrollToSection(href);
                        }}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                          active
                            ? 'bg-[#38BDF8]/12 text-[#38BDF8]'
                            : 'text-zinc-300 hover:bg-[#1A1A20] hover:text-zinc-100'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                  <div className="my-1 border-t border-[#222227]" />
                  <a
                    href={PERSONAL_INFO.resumeUrl}
                    download
                    onClick={() => setMoreOpen(false)}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-[#10B981] hover:bg-[#10B981]/10 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download CV</span>
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>
      </header>

      {/* ── Compact Mobile Top Floating Bar + Slide-down Menu ────────────── */}
      <div className="md:hidden fixed top-3 left-3 right-3 z-50" ref={mobileRef}>
        <div className="flex items-center justify-between px-3 py-2 rounded-2xl bg-[#111114]/90 backdrop-blur-md border border-[#222227] shadow-[0_12px_32px_rgba(0,0,0,0.75)]">
          <button
            onClick={() => {
              setMobileOpen(false);
              scrollToSection('#hero');
            }}
            className="flex items-center gap-2.5 min-w-0"
          >
            <span className="w-7 h-7 rounded-full bg-zinc-100 text-[#09090B] font-bold text-[11px] flex items-center justify-center flex-shrink-0">
              TT
            </span>
            <span className="text-sm font-semibold text-zinc-100 tracking-[-0.02em] truncate">
              Tulman Tamang
            </span>
          </button>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                scrollToSection('#contact');
              }}
              className="px-2.5 py-1.5 rounded-xl bg-zinc-100 text-[#09090B] text-[11px] font-semibold"
            >
              Contact
            </a>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="w-8 h-8 rounded-xl bg-[#0D0D10] border border-[#222227] flex items-center justify-center text-zinc-200 hover:border-[#38BDF8]/40 transition-colors"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              role="navigation"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 rounded-2xl bg-[#111114]/95 backdrop-blur-xl border border-[#222227] p-3 shadow-2xl space-y-2.5"
            >
              <div className="grid grid-cols-2 gap-1.5">
                {ALL_NAV.map(({ id, label, Icon, href }) => {
                  const isActive = activeSection === id;
                  return (
                    <button
                      key={id}
                      onClick={() => {
                        setMobileOpen(false);
                        scrollToSection(href);
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors text-left ${
                        isActive
                          ? 'bg-[#38BDF8]/12 text-[#38BDF8] border border-[#38BDF8]/30'
                          : 'bg-[#0D0D10] text-zinc-300 border border-[#222227] hover:text-zinc-100'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="truncate">{label}</span>
                    </button>
                  );
                })}
              </div>

              <a
                href={PERSONAL_INFO.resumeUrl}
                download
                onClick={() => setMobileOpen(false)}
                className="btn-primary w-full justify-center !py-2.5 text-xs"
              >
                <Download className="w-3.5 h-3.5" />
                Download CV
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>

      {/* ── Back to Top FAB (Desktop) ────────────────────────────────────── */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 16 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="hidden md:flex fixed bottom-6 right-6 z-40 w-11 h-11 items-center justify-center rounded-full bg-[#111114]/90 backdrop-blur-md border border-[#222227] text-zinc-300 hover:text-[#38BDF8] hover:border-[#38BDF8]/40 transition-colors shadow-xl"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
