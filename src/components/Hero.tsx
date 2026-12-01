import { useState } from 'react';
import { BookOpen, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface HeroProps {
  onNotify: (message: string) => void;
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
  );
}

export function Hero({ onNotify }: HeroProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify('Email copied to clipboard');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify('Failed to copy email');
    }
  };

  return (
    <header className="pt-2 pb-1">
      <div
        className="mb-4 inline-flex items-center rounded-full px-3 py-1 font-mono text-[0.76rem] font-medium"
        style={{
          backgroundColor: 'var(--surface-inset)',
          border: '1px solid var(--border)',
          color: 'var(--text-muted)',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {PROFILE.eyebrow}
      </div>

      <h1
        className="mb-2.5 text-[clamp(2.15rem,4.4vw,2.85rem)] font-bold leading-[1.12] tracking-[-0.03em]"
        style={{ color: 'var(--text-main)' }}
      >
        {PROFILE.fullName}
      </h1>

      <p
        className="mb-3 text-[1.08rem] font-medium leading-snug tracking-[-0.015em]"
        style={{ color: 'var(--text-main)' }}
      >
        {PROFILE.subtitle}
      </p>

      <p
        className="mb-6 max-w-[65ch] text-[0.98rem] leading-[1.62]"
        style={{ color: 'var(--text-muted)' }}
      >
        {PROFILE.bio}
      </p>

      <div className="mb-8 flex flex-wrap items-center gap-2.5">
        <a href="#contact" className="btn-primary h-9 px-3.5 text-[0.83rem]">
          Get in Touch
        </a>

        <div
          className="inline-flex h-9 items-center gap-2 rounded-lg py-1 pl-3 pr-1.5"
          style={{
            backgroundColor: 'var(--surface-inset)',
            border: '1px solid var(--border)',
          }}
        >
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-mono text-[0.8rem] hover:underline"
            style={{ color: 'var(--text-main)', fontVariantNumeric: 'tabular-nums' }}
          >
            {PROFILE.email}
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            title="Copy email address"
            aria-label="Copy email address"
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[0.75rem] font-medium transition-colors"
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              color: copied ? 'var(--green)' : 'var(--text-muted)',
            }}
          >
            {copied ? (
              <Check className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Copy className="h-3 w-3" aria-hidden="true" />
            )}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <div className="inline-flex items-center gap-1.5" role="group" aria-label="External Profiles">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub — github.com/MonowarHusain"
            aria-label="GitHub profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:bg-[var(--surface-inset-hover)]"
            style={{
              backgroundColor: 'var(--surface-inset)',
              border: '1px solid var(--border)',
              color: 'var(--text-muted)',
            }}
          >
            <GitHubIcon />
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn — linkedin.com/in/monowarhusain"
            aria-label="LinkedIn profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:bg-[var(--surface-inset-hover)]"
            style={{
              backgroundColor: 'var(--surface-inset)',
              border: '1px solid var(--border)',
              color: 'var(--text-muted)',
            }}
          >
            <LinkedInIcon />
          </a>
          <a
            href={PROFILE.links.twitter}
            target="_blank"
            rel="noopener noreferrer"
            title="X (Twitter) — @MonowarHusain"
            aria-label="X Twitter profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:bg-[var(--surface-inset-hover)]"
            style={{
              backgroundColor: 'var(--surface-inset)',
              border: '1px solid var(--border)',
              color: 'var(--text-muted)',
            }}
          >
            <XIcon />
          </a>
          <a
            href={PROFILE.links.blog}
            target="_blank"
            rel="noopener noreferrer"
            title="iMono Blog — Technical Writing"
            aria-label="iMono Blog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:bg-[var(--surface-inset-hover)]"
            style={{
              backgroundColor: 'var(--surface-inset)',
              border: '1px solid var(--border)',
              color: 'var(--text-muted)',
            }}
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div
        aria-label="Research and Engineering Summary"
        className="grid grid-cols-1 overflow-hidden rounded-[10px] md:grid-cols-3"
        style={{
          backgroundColor: 'var(--surface-inset)',
          border: '1px solid var(--border)',
        }}
      >
        {PROFILE.heroSpecs.map((spec, idx) => (
          <div
            key={spec.label}
            className={`flex flex-col gap-0.5 px-4 py-3.5 ${
              idx > 0 ? 'border-t md:border-l md:border-t-0' : ''
            }`}
            style={{ borderColor: 'var(--border)' }}
          >
            <span
              className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.04em]"
              style={{ color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}
            >
              {spec.label}
            </span>
            <span
              className="text-[0.86rem] font-medium tracking-[-0.01em]"
              style={{ color: 'var(--text-main)' }}
            >
              {spec.value}
            </span>
          </div>
        ))}
      </div>
    </header>
  );
}
