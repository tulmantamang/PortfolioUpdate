'use client';

import React, { useEffect, useState } from 'react';
import { Star, GitFork, Code2, ExternalLink } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import { PERSONAL_INFO } from '../../config/personal';
import { MotionReveal, MotionCard } from '../Shared/MotionReveal';

const GITHUB_USERNAME = PERSONAL_INFO.githubUsername;

const LANG_COLORS: Record<string, string> = {
  JavaScript: '#facc15',
  TypeScript: '#38BDF8',
  Python: '#3b82f6',
  HTML: '#f97316',
  CSS: '#a78bfa',
  Shell: '#10B981',
};

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
}

export default function GitHubSection() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`
    )
      .then((res) => {
        if (!res.ok) throw new Error('GitHub API returned ' + res.status);
        return res.json();
      })
      .then((data: Repo[]) => {
        setRepos(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  return (
    <section id="github" className="section-container">
      <MotionReveal className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <div className="section-tag">GitHub</div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-100">
            Code &amp; <span className="gradient-text">Repositories</span>
          </h2>
        </div>
        <a
          href={PERSONAL_INFO.github}
          target="_blank"
          rel="noreferrer"
          id="github-profile-cta"
          className="btn-ghost w-fit"
        >
          <FiGithub className="w-4 h-4" />
          github.com/{GITHUB_USERNAME}
          <ExternalLink className="w-3.5 h-3.5 opacity-60" />
        </a>
      </MotionReveal>

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="bento-card p-5 h-32 animate-pulse flex flex-col justify-between"
            >
              <div className="h-4 w-2/3 rounded bg-zinc-800" />
              <div className="h-3 w-full rounded bg-zinc-800/70" />
              <div className="h-3 w-1/3 rounded bg-zinc-800/60" />
            </div>
          ))}
        </div>
      )}

      {error && !loading && (
        <div className="bento-card p-8 text-center">
          <FiGithub className="w-8 h-8 mx-auto mb-3 text-zinc-600" />
          <p className="text-zinc-400 text-sm">
            Couldn&apos;t load repositories right now.{' '}
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="text-[#38BDF8] hover:underline"
            >
              Visit github.com/{GITHUB_USERNAME} →
            </a>
          </p>
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {repos.map((repo, idx) => (
            <MotionCard key={repo.id} delay={idx * 0.05}>
              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="bento-card p-5 h-full flex flex-col gap-3 group"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Code2 className="w-4 h-4 text-[#38BDF8] flex-shrink-0" />
                    <h3 className="font-mono text-sm font-semibold text-zinc-100 group-hover:text-[#38BDF8] transition-colors truncate">
                      {repo.name}
                    </h3>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-600 group-hover:text-zinc-300 transition-colors flex-shrink-0" />
                </div>

                <p className="text-zinc-400 text-xs leading-relaxed line-clamp-2 flex-1 min-h-[2rem]">
                  {repo.description || 'No description provided.'}
                </p>

                <div className="flex items-center gap-4 font-mono text-[11px] text-zinc-500 pt-2 border-t border-[#222227]">
                  {repo.language && (
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{
                          background: LANG_COLORS[repo.language] ?? '#10B981',
                        }}
                      />
                      {repo.language}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="w-3 h-3" />
                    {repo.forks_count}
                  </span>
                </div>
              </a>
            </MotionCard>
          ))}
        </div>
      )}
    </section>
  );
}
