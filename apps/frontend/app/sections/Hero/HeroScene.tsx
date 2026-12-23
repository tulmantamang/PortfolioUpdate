'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ShieldCheck, Layers } from 'lucide-react';

type Mode = 'qa' | 'mern';

const TERMINAL_VIEWS: Record<
  Mode,
  {
    file: string;
    status: string;
    badge: string;
    lines: { key: string; value: string; color: string }[];
  }
> = {
  qa: {
    file: 'qa-profile.ts',
    status: 'QA checks ready',
    badge: 'Playwright · Postman',
    lines: [
      { key: 'role', value: '"QA (seeking first position)"', color: 'text-[#10B981]' },
      { key: 'testing', value: '["Manual", "Regression", "Exploratory"]', color: 'text-[#38BDF8]' },
      { key: 'automation', value: '["Playwright (POM, fixtures)"]', color: 'text-zinc-200' },
      { key: 'api_perf', value: '["Postman", "REST APIs", "JMeter"]', color: 'text-[#38BDF8]' },
      { key: 'tracking', value: '["Jira", "Zephyr", "ClickUp"]', color: 'text-zinc-200' },
      { key: 'database', value: '["MySQL", "MongoDB", "SQL"]', color: 'text-[#10B981]' },
    ],
  },
  mern: {
    file: 'mern-stack.ts',
    status: 'Supporting dev strength',
    badge: 'React · Node · Express',
    lines: [
      { key: 'focus', value: '"Supporting strength for QA"', color: 'text-[#38BDF8]' },
      { key: 'frontend', value: '["React", "Next.js 14", "Tailwind"]', color: 'text-zinc-200' },
      { key: 'backend', value: '["Node.js", "Express", "REST APIs"]', color: 'text-[#10B981]' },
      { key: 'database', value: '["MongoDB", "MySQL"]', color: 'text-[#38BDF8]' },
      { key: 'tooling', value: '["Git", "GitHub", "Chrome DevTools"]', color: 'text-zinc-200' },
      { key: 'edge', value: '"Reads code to find root causes"', color: 'text-[#10B981]' },
    ],
  },
};

export default function InteractiveTerminalCard() {
  const [mode, setMode] = useState<Mode>('qa');
  const view = TERMINAL_VIEWS[mode];

  return (
    <div className="bento-card h-full flex flex-col overflow-hidden">
      {/* Header with mode toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[#222227] bg-[#0D0D10]/80">
        <div className="flex items-center gap-2 min-w-0">
          <Terminal className="w-3.5 h-3.5 text-[#38BDF8] flex-shrink-0" />
          <span className="font-mono text-[11px] text-zinc-400 truncate">
            {view.file}
          </span>
        </div>

        {/* Toggle pills */}
        <div
          role="tablist"
          aria-label="Switch terminal view"
          className="flex items-center gap-1 p-0.5 rounded-lg bg-[#09090B] border border-[#222227]"
        >
          {(
            [
              { id: 'qa', label: 'QA & Auto', Icon: ShieldCheck },
              { id: 'mern', label: 'MERN', Icon: Layers },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = mode === id;
            return (
              <button
                key={id}
                role="tab"
                aria-selected={active}
                onClick={() => setMode(id)}
                className={`relative flex items-center gap-1 px-2 py-1 rounded-md font-mono text-[10px] font-medium transition-colors ${
                  active ? 'text-[#09090B]' : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="terminal-mode-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className={`absolute inset-0 rounded-md ${
                      id === 'qa' ? 'bg-[#10B981]' : 'bg-[#38BDF8]'
                    }`}
                  />
                )}
                <Icon className="w-3 h-3 relative z-10" />
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated code lines */}
      <div className="p-4 sm:p-5 font-mono text-[12px] leading-6 flex-1 min-h-[196px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-0.5"
          >
            <div className="text-zinc-500 mb-1.5">
              {`const profile = {`}
            </div>
            {view.lines.map((line, i) => (
              <div key={line.key} className="flex items-start gap-3">
                <span className="text-zinc-700 w-4 text-right select-none flex-shrink-0">
                  {i + 1}
                </span>
                <div className="break-words min-w-0">
                  <span className="text-zinc-400">{line.key}: </span>
                  <span className={line.color}>{line.value}</span>
                  <span className="text-zinc-600">,</span>
                </div>
              </div>
            ))}
            <div className="text-zinc-500 mt-1">{'};'}</div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer status strip */}
      <div className="flex items-center justify-between gap-2 px-4 py-2 border-t border-[#222227] bg-[#0D0D10]/70 font-mono text-[10px]">
        <span className="flex items-center gap-1.5 text-[#10B981]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
          {view.status}
        </span>
        <span className="text-zinc-500 truncate">{view.badge}</span>
      </div>
    </div>
  );
}
