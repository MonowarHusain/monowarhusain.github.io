import { useCallback, useEffect, useRef, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { ContactForm } from './components/ContactForm';
import { EditorialSections } from './components/EditorialSections';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectFilter, ProjectsSection } from './components/ProjectsSection';
import { PROFILE } from './data/portfolio';

type ThemeMode = 'light' | 'dark';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  const saved = localStorage.getItem('theme');
  if (saved === 'dark' || saved === 'light') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('all');
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const applyThemeClass = useCallback((mode: ThemeMode) => {
    document.documentElement.classList.toggle('dark', mode === 'dark');
    document.documentElement.setAttribute('data-theme', mode);
  }, []);

  useEffect(() => {
    applyThemeClass(theme);
  }, [applyThemeClass, theme]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem('theme')) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsPaletteOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', next);
      return next;
    });
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  }, []);

  const copyEmailFromPalette = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast('Email copied to clipboard');
    } catch {
      showToast('Failed to copy email');
    }
  }, [showToast]);

  return (
    <div className="min-h-screen">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommandPalette={() => setIsPaletteOpen(true)}
      />

      <main className="mx-auto max-w-[1000px] px-4 pb-16 pt-9 sm:px-6 sm:pb-24 sm:pt-14">
        <Hero onNotify={showToast} />
        <ProjectsSection activeFilter={projectFilter} onChangeFilter={setProjectFilter} />
        <EditorialSections />
        <ContactForm />
      </main>

      <footer
        className="mx-auto flex max-w-[1000px] flex-wrap items-center justify-between gap-3 border-t px-4 pb-12 pt-6 text-[0.82rem] sm:px-6"
        style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
      >
        <span className="font-mono" style={{ fontVariantNumeric: 'tabular-nums' }}>
          {PROFILE.fullName} · BRAC University
        </span>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setIsPaletteOpen(true)}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-main)]"
          >
            <span>Command Palette</span>
            <kbd
              className="rounded px-1.5 py-0.5 text-[0.7rem] font-semibold"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--text-muted)',
              }}
            >
              ⌘K
            </kbd>
          </button>
          <a href="#" className="hover:underline" style={{ color: 'var(--accent)' }}>
            Back to top ↑
          </a>
        </div>
      </footer>

      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        onToggleTheme={toggleTheme}
        onCopyEmail={copyEmailFromPalette}
        onSelectFilter={setProjectFilter}
      />

      {/* Global Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-6 right-6 z-[999] rounded-[10px] px-4 py-2.5 text-[0.84rem] font-medium transition-all duration-150 ${
          toastMessage ? 'translate-y-0 opacity-100' : 'translate-y-2.5 opacity-0'
        }`}
        style={{
          backgroundColor: 'var(--toast-bg)',
          color: 'var(--toast-text)',
          border: '1px solid var(--border)',
          boxShadow: 'var(--window-shadow)',
        }}
      >
        {toastMessage || 'Notification'}
      </div>
    </div>
  );
}

export default App;
