import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import '../globals.css';
import Providers from './providers';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import Footer from './components/Footer';
import { PERSONAL_INFO } from './config/personal';

// ── Fonts ─────────────────────────────────────────────────────────────────────
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  weight: ['400', '500', '600'],
  display: 'swap',
});

// ── SEO Metadata ──────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: {
    default: `${PERSONAL_INFO.name} | Aspiring QA Engineer`,
    template: `%s | ${PERSONAL_INFO.name}`,
  },
  description:
    'BCA student with QA internship experience in manual testing, API testing with Postman, and Playwright automation. Open to Junior QA roles and QA internships in Kathmandu, Nepal.',
  keywords: [
    'Tulman Tamang',
    'Aspiring QA Engineer',
    'Junior QA',
    'QA Intern Nepal',
    'Software Testing',
    'Manual Testing',
    'Playwright Automation',
    'Postman API Testing',
    'BCA Tribhuvan University',
    'Kathmandu Nepal',
  ],
  authors: [{ name: PERSONAL_INFO.name, url: PERSONAL_INFO.github }],
  creator: PERSONAL_INFO.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: `${PERSONAL_INFO.name} Portfolio`,
    title: `${PERSONAL_INFO.name} | Aspiring QA Engineer`,
    description:
      'BCA student with QA internship experience in manual testing, API testing, and Playwright automation — open to Junior QA roles and QA internships.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PERSONAL_INFO.name} | Aspiring QA Engineer`,
    description:
      'BCA student with QA internship experience in manual testing, API testing, and Playwright automation.',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#09090B',
  width: 'device-width',
  initialScale: 1,
};

// ── Root Layout ───────────────────────────────────────────────────────────────
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-[#09090B] text-zinc-100">
        <Providers>
          <ScrollProgress />
          <Navbar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
