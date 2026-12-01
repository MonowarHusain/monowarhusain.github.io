import { useEffect, useState } from 'react';
import { Moon, Sun, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
}

const NAV_ITEMS = [
  { id: 'projects', label: 'Projects', essential: true },
  { id: 'education', label: 'Education', essential: false },
  { id: 'skills', label: 'Skills', essential: false },
  { id: 'service', label: 'Experience', essential: false },
  { id: 'contact', label: 'Contact', essential: true },
];

export function Navbar({ theme, onToggleTheme, onOpenCommandPalette }: NavbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        setScrollProgress(Math.min((window.scrollY / total) * 100, 100));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.getAttribute('id') || '');
          }
        });
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-[60] h-[2px] bg-[#007AFF] transition-[width] duration-75 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <nav
        aria-label="Main Navigation"
        className="sticky top-0 z-50 border-b backdrop-blur-xl transition-colors"
        style={{
          backgroundColor: 'var(--nav-bg)',
          borderColor: 'var(--border)',
          backdropFilter: 'saturate(180%) blur(20px)',
          WebkitBackdropFilter: 'saturate(180%) blur(20px)',
        }}
      >
        <div className="mx-auto flex max-w-[1060px] items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
          <a
            href="#"
            title={PROFILE.shortName}
            className="-ml-2 inline-flex shrink-0 items-center gap-2.5 rounded-lg px-2 py-1 text-[0.94rem] font-semibold tracking-tight transition-colors hover:bg-[var(--surface-inset)]"
            style={{ color: 'var(--text-main)' }}
          >
            <span
              className="inline-flex h-6 w-6 items-center justify-center rounded-md font-mono text-[0.72rem] font-semibold"
              style={{
                backgroundColor: 'var(--surface-inset)',
                border: '1px solid var(--border)',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {PROFILE.monogram}
            </span>
            <span className="hidden sm:inline">{PROFILE.shortName}</span>
          </a>

          <div className="flex items-center gap-2">
            <div className="mr-1 flex items-center gap-0.5 text-[0.84rem]">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`${item.essential ? 'inline-flex' : 'hidden md:inline-flex'} items-center rounded-md px-2.5 py-1 font-medium transition-colors`}
                    style={{
                      color: isActive ? 'var(--accent)' : 'var(--text-muted)',
                      backgroundColor: isActive ? 'var(--accent-tint)' : 'transparent',
                      fontWeight: isActive ? 600 : 500,
                    }}
                  >
                    {item.label}
                  </a>
                );
              })}

              <a
                href={PROFILE.links.blog}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-0.5 rounded-md px-2.5 py-1 font-medium transition-colors hover:bg-[var(--surface-inset)] md:inline-flex"
                style={{ color: 'var(--text-muted)' }}
              >
                <span>Blog</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open quick jump command palette (Command K)"
              title="Quick Jump (⌘K)"
              className="inline-flex h-8 shrink-0 items-center gap-2 rounded-lg px-2.5 text-[0.78rem] font-medium transition-colors hover:bg-[var(--surface-inset-hover)]"
              style={{
                backgroundColor: 'var(--surface-inset)',
                border: '1px solid var(--border)',
                color: 'var(--text-muted)',
              }}
            >
              <span className="hidden sm:inline">Quick Jump</span>
              <kbd
                className="rounded px-1.5 py-0.5 text-[0.7rem] font-semibold leading-tight"
                style={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-muted)',
                }}
              >
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-[var(--surface-inset-hover)]"
              style={{
                backgroundColor: 'var(--surface-inset)',
                border: '1px solid var(--border)',
                color: 'var(--text-main)',
              }}
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
