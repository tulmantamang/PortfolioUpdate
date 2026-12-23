'use client';

import React, { useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, X, Code2 } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import { PERSONAL_INFO } from '../../config/personal';
import { MotionReveal } from '../Shared/MotionReveal';

type Project = {
  id: string;
  title: string;
  category: 'Full Stack' | 'Frontend';
  description: string;
  highlights: string[];
  techStack: string[];
  github: string;
  accentHex: string;
};

const PROJECTS: Project[] = [
  {
    id: 'inv',
    title: 'Inventory Management System',
    category: 'Full Stack',
    description:
      'Full-stack MERN inventory system with product tracking, supplier management, sales/purchase orders, stock adjustments, and an analytics dashboard. Built as my BCA final-year college project.',
    highlights: [
      'Product, supplier, and stock adjustment workflows',
      'Sales and purchase order management',
      'Analytics dashboard backed by Express & MongoDB',
    ],
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    github: 'https://github.com/tulmantamang/inventory-management',
    accentHex: '#10B981',
  },
  {
    id: 'ecom',
    title: 'MERN E-Commerce Website',
    category: 'Full Stack',
    description:
      'Complete e-commerce platform with product catalog, cart management, user authentication, JWT-secured checkout, and an admin panel for product/order management.',
    highlights: [
      'Product catalog and shopping cart flows',
      'JWT authentication and secured checkout',
      'Admin panel for managing products and orders',
    ],
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Stripe'],
    github: 'https://github.com/tulmantamang/mern-ecommerce',
    accentHex: '#38BDF8',
  },
  {
    id: 'portfolio',
    title: 'Portfolio Website',
    category: 'Full Stack',
    description:
      'This very site — a Next.js 14 portfolio with an Express backend, MongoDB, GitHub integration, and Nodemailer contact system.',
    highlights: [
      'Next.js 14 App Router with TypeScript & Tailwind CSS',
      'Express + MongoDB + Nodemailer contact backend',
      'Live GitHub repositories integration',
    ],
    techStack: ['Next.js', 'TypeScript', 'Express', 'MongoDB', 'Tailwind'],
    github: 'https://github.com/tulmantamang/portfolio',
    accentHex: '#38BDF8',
  },
  {
    id: 'student',
    title: 'Student Dashboard App',
    category: 'Full Stack',
    description:
      'Academic tracking web app for students to manage assignments, grades, attendance, and course progress.',
    highlights: [
      'Assignment, grade, and attendance tracking',
      'Course progress visualization with Chart.js',
      'Responsive dashboard interface',
    ],
    techStack: ['React', 'Node.js', 'MongoDB', 'Chart.js', 'Tailwind'],
    github: 'https://github.com/tulmantamang/student-dashboard',
    accentHex: '#10B981',
  },
];

const CATEGORIES = ['All', 'Full Stack'] as const;

function TiltProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (p: Project) => void;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 22 });
  const springY = useSpring(y, { stiffness: 260, damping: 22 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-4, 4]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="bento-card p-5 sm:p-6 flex flex-col gap-4 group cursor-pointer"
      onClick={() => onOpen(project)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
            style={{ background: project.accentHex }}
          />
          <h3 className="text-base sm:text-lg font-bold tracking-[-0.02em] text-zinc-100 group-hover:text-[#38BDF8] transition-colors truncate">
            {project.title}
          </h3>
        </div>
        <span className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-[#0D0D10] border border-[#222227] text-zinc-400 flex-shrink-0">
          {project.category}
        </span>
      </div>

      <p className="text-zinc-400 text-sm leading-relaxed flex-1">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {project.techStack.map((tech) => (
          <span key={tech} className="tech-pill">
            {tech}
          </span>
        ))}
      </div>

      <div
        className="flex items-center justify-between gap-2 pt-3 border-t border-[#222227]"
        onClick={(e) => e.stopPropagation()}
      >
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-[#38BDF8] transition-colors"
        >
          <FiGithub className="w-3.5 h-3.5" />
          Source Code
        </a>

        <button
          onClick={() => onOpen(project)}
          className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors"
        >
          Details
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    if (selected) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <section id="projects" className="section-container">
      <MotionReveal className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
        <div>
          <div className="section-tag">Development Projects</div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-100">
            Supporting <span className="gradient-text">Dev Work</span>
          </h2>
          <p className="text-zinc-400 text-sm mt-2 max-w-md">
            MERN and Next.js projects I&apos;ve built — helping me understand
            application architecture, APIs, and where bugs originate.
          </p>
        </div>

        {/* Filter tabs with layoutId pill */}
        <div
          role="tablist"
          aria-label="Filter development projects"
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#111114] border border-[#222227] w-fit"
        >
          {CATEGORIES.map((cat) => {
            const active = activeFilter === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(cat)}
                className={`relative px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                  active ? 'text-[#09090B]' : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-zinc-100"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </MotionReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((project, idx) => (
          <TiltProjectCard
            key={project.id}
            project={project}
            index={idx}
            onOpen={setSelected}
          />
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <a
          href={PERSONAL_INFO.github}
          target="_blank"
          rel="noreferrer"
          id="projects-github-cta"
          className="btn-ghost"
        >
          <FiGithub className="w-4 h-4" />
          View All Projects on GitHub
        </a>
      </div>

      {/* ── Project Detail Modal Drawer ──────────────────────────────────── */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-[#111114] border border-[#222227] p-6 space-y-5 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#0D0D10] border border-[#222227] flex items-center justify-center flex-shrink-0">
                    <Code2 className="w-4 h-4 text-[#38BDF8]" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      {selected.category}
                    </span>
                    <h3
                      id="project-modal-title"
                      className="text-xl font-bold tracking-[-0.02em] text-zinc-100 leading-tight"
                    >
                      {selected.title}
                    </h3>
                  </div>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  aria-label="Close project details"
                  className="w-8 h-8 rounded-lg bg-[#0D0D10] border border-[#222227] flex items-center justify-center text-zinc-400 hover:text-zinc-100 transition-colors flex-shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-zinc-300 text-sm leading-relaxed">
                {selected.description}
              </p>

              <div className="space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Key Components
                </div>
                <ul className="space-y-1.5 text-sm text-zinc-400">
                  {selected.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span
                        className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                        style={{ background: selected.accentHex }}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selected.techStack.map((tech) => (
                    <span key={tech} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2 border-t border-[#222227]">
                <a
                  href={selected.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary flex-1 justify-center"
                >
                  <FiGithub className="w-4 h-4" />
                  Open on GitHub
                </a>
                <button
                  onClick={() => setSelected(null)}
                  className="btn-ghost"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
