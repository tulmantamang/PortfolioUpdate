'use client';

import React from 'react';
import { CheckSquare, ExternalLink, FileText } from 'lucide-react';
import { MotionReveal, MotionCard } from '../Shared/MotionReveal';

type QAProject = {
  id: string;
  title: string;
  domain: string;
  description: string;
  testingTypes: string[];
  focusAreas: string[];
  testCasesUrl: string;
  accentText: string;
  accentDot: string;
};

const QA_PROJECTS: QAProject[] = [
  {
    id: 'shopease-qa',
    title: 'Shopease',
    domain: 'E-Commerce',
    description:
      'Manual, functional, UI, exploratory, regression, negative, and edge-case testing of core shopping workflows including product listing, cart, and checkout.',
    testingTypes: [
      'Manual',
      'Functional',
      'UI',
      'Exploratory',
      'Regression',
      'Negative & Edge-Case',
    ],
    focusAreas: ['Product listing', 'Cart', 'Checkout'],
    // TODO: Replace with actual Google Drive link to Shopease test cases
    testCasesUrl: '#TODO-shopease-test-cases',
    accentText: 'text-[#10B981]',
    accentDot: 'bg-[#10B981]',
  },
  {
    id: 'inventory-qa',
    title: 'Inventory Management System',
    domain: 'Business Application',
    description:
      'CRUD scenario testing, data integrity checks, and boundary and validation testing to verify core operations, input handling, and business logic.',
    testingTypes: [
      'CRUD Scenarios',
      'Data Integrity',
      'Boundary Testing',
      'Validation Testing',
    ],
    focusAreas: ['Data operations', 'Input validation', 'Backend verification'],
    // TODO: Replace with actual Google Drive link to Inventory Management System test cases
    testCasesUrl: '#TODO-inventory-test-cases',
    accentText: 'text-[#38BDF8]',
    accentDot: 'bg-[#38BDF8]',
  },
];

export default function QAProjectsSection() {
  return (
    <section id="qa-projects" className="section-container">
      <MotionReveal className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <div className="section-tag">QA Projects</div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-100">
            Testing &amp; <span className="gradient-text">QA Work</span>
          </h2>
        </div>
        <p className="text-zinc-400 text-sm max-w-sm">
          Structured test cases, end-to-end validation, and defect reporting
          across web applications.
        </p>
      </MotionReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {QA_PROJECTS.map((project, idx) => (
          <MotionCard
            key={project.id}
            delay={idx * 0.1}
            className="bento-card p-6 flex flex-col gap-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#0D0D10] border border-[#222227] flex items-center justify-center flex-shrink-0">
                  <CheckSquare className={`w-4 h-4 ${project.accentText}`} />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    {project.domain}
                  </span>
                  <h3 className="text-lg font-bold tracking-[-0.02em] text-zinc-100 leading-tight">
                    {project.title}
                  </h3>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0D0D10] border border-[#222227] font-mono text-[10px] text-zinc-300 flex-shrink-0">
                <span className={`w-1.5 h-1.5 rounded-full ${project.accentDot}`} />
                QA Case
              </span>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed flex-1">
              {project.description}
            </p>

            <div className="space-y-1">
              <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Modules &amp; Scope
              </div>
              <p className="text-xs text-zinc-300">
                {project.focusAreas.join(' · ')}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.testingTypes.map((type) => (
                <span key={type} className="tech-pill">
                  {type}
                </span>
              ))}
            </div>

            <div className="pt-1 space-y-1.5">
              <a
                href={project.testCasesUrl}
                aria-label={`View test cases for ${project.title}`}
                className="btn-ghost w-full justify-center hover:border-[#10B981]/50 hover:text-[#10B981]"
              >
                <FileText className="w-4 h-4" />
                <span>View Test Cases</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>
              <p className="font-mono text-[10px] text-zinc-600 text-center">
                TODO: Add Google Drive URL
              </p>
            </div>
          </MotionCard>
        ))}
      </div>
    </section>
  );
}
