'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  Mail,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { FiGithub, FiLinkedin, FiYoutube } from 'react-icons/fi';
import { api } from '../../lib/api';
import { PERSONAL_INFO } from '../../config/personal';
import { MotionReveal } from '../Shared/MotionReveal';

type FormData = { name: string; email: string; message: string };
type Status = 'idle' | 'loading' | 'success' | 'error' | 'invalid-email';

export default function ContactSection() {
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<Status>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status === 'invalid-email' || status === 'error') setStatus('idle');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setStatus('invalid-email');
      return;
    }

    setStatus('loading');

    try {
      await api.post('/contacts', form);
      setForm({ name: '', email: '', message: '' });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section-container">
      <MotionReveal className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <div className="section-tag">Contact</div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-100">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
        </div>
        <p className="text-zinc-400 text-sm max-w-sm">
          Hiring for a Junior QA role or QA internship, or want to connect? My
          inbox is always open.
        </p>
      </MotionReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: Info & Availability Bento */}
        <MotionReveal className="lg:col-span-5 flex flex-col gap-4">
          <div className="bento-card p-6 space-y-5 flex-1">
            <h3 className="text-base font-semibold text-zinc-100">
              Get In Touch
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#0D0D10] border border-[#222227] flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-[#38BDF8]" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider mb-0.5">
                    Email
                  </div>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-zinc-200 text-sm hover:text-[#38BDF8] transition-colors break-all"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#0D0D10] border border-[#222227] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-[#10B981]" />
                </div>
                <div>
                  <div className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider mb-0.5">
                    Location
                  </div>
                  <span className="text-zinc-200 text-sm">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-[#222227] pt-4">
              <div className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider mb-3">
                Socials
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'GitHub', href: PERSONAL_INFO.github, Icon: FiGithub },
                  { label: 'LinkedIn', href: PERSONAL_INFO.linkedin, Icon: FiLinkedin },
                  { label: 'YouTube', href: PERSONAL_INFO.youtube, Icon: FiYoutube },
                ].map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0D0D10] border border-[#222227] text-zinc-400 hover:text-zinc-100 hover:border-[#38BDF8]/40 text-xs font-mono transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="bento-card bento-card-emerald p-5 space-y-2">
            <div className="flex items-center gap-2">
              <span className="availability-dot" />
              <span className="font-mono text-xs text-[#34D399] font-medium">
                Currently Available
              </span>
            </div>
            <p className="text-zinc-400 text-xs leading-relaxed">
              Open to Junior QA roles and QA internships — ready to contribute
              with manual testing, API testing, and Playwright automation.
            </p>
          </div>
        </MotionReveal>

        {/* Right: Glassmorphic Contact Form */}
        <MotionReveal delay={0.1} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="bento-card p-6 sm:p-7 space-y-4 h-full flex flex-col"
            noValidate
          >
            <h3 className="text-base font-semibold text-zinc-100">
              Send a Message
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[10px] text-zinc-500 uppercase tracking-wider mb-1.5"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="form-input"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[10px] text-zinc-500 uppercase tracking-wider mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="form-input"
                />
              </div>
            </div>

            <div className="flex-1 flex flex-col">
              <label
                htmlFor="contact-message"
                className="block font-mono text-[10px] text-zinc-500 uppercase tracking-wider mb-1.5"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the QA role, internship, or just say hello..."
                required
                rows={5}
                className="form-input resize-none flex-1"
              />
            </div>

            <motion.button
              type="submit"
              id="contact-submit"
              whileTap={{ scale: 0.985 }}
              disabled={status === 'loading' || status === 'success'}
              className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending...
                </span>
              ) : status === 'success' ? (
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  Message Sent!
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Send className="w-4 h-4" />
                  Send Message
                </span>
              )}
            </motion.button>

            <AnimatePresence mode="wait">
              {status === 'success' && (
                <motion.div
                  key="success"
                  role="status"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 p-3 rounded-xl bg-[#10B981]/10 border border-[#10B981]/25 text-[#34D399] text-sm"
                >
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  Thank you! Your message has been sent.
                </motion.div>
              )}

              {status === 'invalid-email' && (
                <motion.div
                  key="invalid"
                  role="alert"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-300 text-sm"
                >
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  Please enter a valid email address so I can reply to you.
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div
                  key="error"
                  role="alert"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-3 rounded-xl bg-red-500/10 border border-red-500/25 text-red-300 text-sm"
                >
                  Failed to send. Please email me directly:{' '}
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="underline hover:text-red-200"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </MotionReveal>
      </div>
    </section>
  );
}
