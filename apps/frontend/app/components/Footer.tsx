import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FiGithub, FiLinkedin, FiYoutube, FiMail } from 'react-icons/fi';
import { PERSONAL_INFO } from '../config/personal';

const QUICK_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'QA Skills', href: '#skills' },
  { label: 'Dev Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'GitHub', href: '#github' },
  { label: 'Contact', href: '#contact' },
];

const SOCIAL_LINKS = [
  { label: 'GitHub', href: PERSONAL_INFO.github, Icon: FiGithub },
  { label: 'LinkedIn', href: PERSONAL_INFO.linkedin, Icon: FiLinkedin },
  { label: 'YouTube', href: PERSONAL_INFO.youtube, Icon: FiYoutube },
  { label: 'Email', href: `mailto:${PERSONAL_INFO.email}`, Icon: FiMail },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#222227] bg-[#09090B]">
      <div className="max-w-[74rem] mx-auto px-5 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-zinc-100 text-[#09090B] flex items-center justify-center text-xs font-bold">
                TT
              </span>
              <span className="text-zinc-100 font-bold tracking-[-0.02em]">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
              Aspiring QA Engineer &amp; BCA student from Nepal with QA
              internship experience in manual testing, API testing, and
              Playwright automation.
            </p>
            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-[#111114] border border-[#222227] flex items-center justify-center text-zinc-400 hover:text-[#38BDF8] hover:border-[#38BDF8]/40 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-4">
              Sections
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-zinc-400 hover:text-[#38BDF8] text-sm transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-4">
              Get In Touch
            </h4>
            <div>
              <div className="font-mono text-[10px] text-zinc-600 uppercase tracking-wider mb-0.5">
                Email
              </div>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-zinc-300 hover:text-[#38BDF8] text-sm transition-colors break-all"
              >
                {PERSONAL_INFO.email}
              </a>
            </div>
            <div>
              <div className="font-mono text-[10px] text-zinc-600 uppercase tracking-wider mb-0.5">
                Location
              </div>
              <span className="text-zinc-300 text-sm">
                {PERSONAL_INFO.location}
              </span>
            </div>
            <div className="availability-badge w-fit mt-1">
              <span className="availability-dot" />
              Open to Junior QA roles &amp; internships
            </div>
          </div>
        </div>

        <div className="border-t border-[#222227] pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 font-mono text-[11px] text-zinc-500">
          <p>© {year} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p>Next.js 14 · Express · MongoDB</p>
        </div>
      </div>
    </footer>
  );
}
