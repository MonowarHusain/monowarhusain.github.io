import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, CornerDownLeft, Search } from 'lucide-react';
import {
  ANDROID_APPS,
  COURSEWORK_PROJECTS,
  MACOS_APPS,
  PROFILE,
  WEB_SYSTEMS,
} from '../data/portfolio';
import { ProjectFilter } from './ProjectsSection';

interface CommandItem {
  id: string;
  group: string;
  title: string;
  hint: string;
  keywords: string;
  action: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  onCopyEmail: () => void;
  onSelectFilter: (filter: ProjectFilter) => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  onToggleTheme,
  onCopyEmail,
  onSelectFilter,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<CommandItem[]>(() => {
    const scrollTo = (selector: string) => {
      document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
    };

    const openUrl = (url: string) => {
      window.open(url, '_blank', 'noopener,noreferrer');
    };

    const navCommands: CommandItem[] = [
      {
        id: 'nav-projects',
        group: 'Navigation',
        title: 'Jump to Projects & Systems',
        hint: '#projects',
        keywords: 'work portfolio apps systems',
        action: () => scrollTo('#projects'),
      },
      {
        id: 'nav-apps',
        group: 'Navigation',
        title: 'Jump to Native Apps (macOS & Android)',
        hint: 'Apps Tier',
        keywords: 'macos android kotlin cse489 cleankeys macstats agui bashacare vangtichai',
        action: () => {
          onSelectFilter('apps');
          window.setTimeout(() => scrollTo('#apps-tier'), 20);
        },
      },
      {
        id: 'nav-education',
        group: 'Navigation',
        title: 'Jump to Education',
        hint: '#education',
        keywords: 'bracu university degree coursework',
        action: () => scrollTo('#education'),
      },
      {
        id: 'nav-skills',
        group: 'Navigation',
        title: 'Jump to Research & Skills',
        hint: '#skills',
        keywords: 'domains languages frameworks stack',
        action: () => scrollTo('#skills'),
      },
      {
        id: 'nav-service',
        group: 'Navigation',
        title: 'Jump to Leadership & Experience',
        hint: '#service',
        keywords: 'buhc microsoft iaac service',
        action: () => scrollTo('#service'),
      },
      {
        id: 'nav-certifications',
        group: 'Navigation',
        title: 'Jump to Certifications & Honors',
        hint: '#certifications',
        keywords: 'hackerrank awards honors',
        action: () => scrollTo('#certifications'),
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        title: 'Jump to Correspondence',
        hint: '#contact',
        keywords: 'message email contact form',
        action: () => scrollTo('#contact'),
      },
    ];

    const quickCommands: CommandItem[] = [
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        title: 'Copy Email Address',
        hint: PROFILE.email,
        keywords: 'clipboard mail contact',
        action: onCopyEmail,
      },
      {
        id: 'act-theme',
        group: 'Quick Actions',
        title: 'Toggle Light / Dark Theme',
        hint: 'Appearance',
        keywords: 'mode dark light theme',
        action: onToggleTheme,
      },
    ];

    const macOsCommands: CommandItem[] = MACOS_APPS.flatMap((app) => {
      const items: CommandItem[] = [];
      if (app.githubPageUrl) {
        items.push({
          id: `mac-page-${app.id}`,
          group: 'Native Apps (macOS & Android)',
          title: `${app.title} — GitHub Page`,
          hint: 'GitHub Pages ↗',
          keywords: `${app.title} ${app.tags.join(' ')} page live`,
          action: () => openUrl(app.githubPageUrl!),
        });
      }
      items.push({
        id: `mac-src-${app.id}`,
        group: 'Native Apps (macOS & Android)',
        title: `${app.title} — Source Repo`,
        hint: 'github.com ↗',
        keywords: `${app.title} ${app.tags.join(' ')} source repo`,
        action: () => openUrl(app.sourceUrl),
      });
      return items;
    });

    const androidCommands: CommandItem[] = ANDROID_APPS.map((app) => ({
      id: `android-${app.id}`,
      group: 'Native Apps (macOS & Android)',
      title: `Open ${app.title} (GitHub)`,
      hint: `${app.platformBadge} ↗`,
      keywords: `${app.title} ${app.tags.join(' ')} cse489`,
      action: () => openUrl(app.sourceUrl),
    }));

    const webAndProfileCommands: CommandItem[] = [
      ...WEB_SYSTEMS.map((proj) => ({
        id: `web-${proj.id}`,
        group: 'Live Deployments & Profiles',
        title: `Open ${proj.title}`,
        hint: `${proj.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')} ↗`,
        keywords: `${proj.title} ${proj.tags.join(' ')}`,
        action: () => openUrl(proj.liveUrl),
      })),
      ...COURSEWORK_PROJECTS.map((proj) => ({
        id: `cw-${proj.id}`,
        group: 'Live Deployments & Profiles',
        title: `Open ${proj.title.split(':')[0]}`,
        hint: proj.liveUrl ? `${proj.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')} ↗` : 'github.com ↗',
        keywords: `${proj.title} ${proj.tags.join(' ')} coursework`,
        action: () => openUrl(proj.liveUrl || proj.sourceUrl),
      })),
      {
        id: 'prof-github',
        group: 'Live Deployments & Profiles',
        title: 'Open GitHub Profile',
        hint: '@MonowarHusain ↗',
        keywords: 'code repositories',
        action: () => openUrl(PROFILE.links.github),
      },
      {
        id: 'prof-linkedin',
        group: 'Live Deployments & Profiles',
        title: 'Open LinkedIn Profile',
        hint: 'linkedin.com ↗',
        keywords: 'career network',
        action: () => openUrl(PROFILE.links.linkedin),
      },
      {
        id: 'prof-blog',
        group: 'Live Deployments & Profiles',
        title: 'Open iMono Blog',
        hint: 'iMono-blog ↗',
        keywords: 'writing articles posts',
        action: () => openUrl(PROFILE.links.blog),
      },
    ];

    return [...navCommands, ...quickCommands, ...macOsCommands, ...androidCommands, ...webAndProfileCommands];
  }, [onCopyEmail, onSelectFilter, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    const tokens = q.split(/\s+/);
    return commands.filter((cmd) => {
      const hay = `${cmd.title} ${cmd.group} ${cmd.hint} ${cmd.keywords}`.toLowerCase();
      return tokens.every((tok) => hay.includes(tok));
    });
  }, [commands, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      window.requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [isOpen]);

  useEffect(() => {
    if (selectedIndex >= filtered.length) {
      setSelectedIndex(0);
    }
  }, [filtered.length, selectedIndex]);

  if (!isOpen) return null;

  const grouped = new Map<string, { item: CommandItem; index: number }[]>();
  filtered.forEach((item, index) => {
    if (!grouped.has(item.group)) grouped.set(item.group, []);
    grouped.get(item.group)!.push({ item, index });
  });

  const executeItem = (index: number) => {
    const target = filtered[index];
    if (!target) return;
    onClose();
    target.action();
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center px-4 pb-6 pt-[12vh] backdrop-blur-sm"
      style={{ backgroundColor: 'var(--backdrop-dim)' }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cmdk-input-label"
        className="animate-palette w-full max-w-[560px] overflow-hidden rounded-xl"
        style={{
          backgroundColor: 'var(--surface)',
          border: '1px solid var(--border)',
          boxShadow: 'var(--palette-shadow)',
        }}
      >
        <div
          className="flex items-center gap-2.5 border-b px-4 py-3"
          style={{ borderColor: 'var(--border)' }}
        >
          <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
          <label id="cmdk-input-label" htmlFor="cmdk-input" className="sr-only">
            Search navigation, actions, and projects
          </label>
          <input
            ref={inputRef}
            id="cmdk-input"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                e.preventDefault();
                onClose();
                return;
              }
              if (!filtered.length) return;
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIndex((prev) => (prev + 1) % filtered.length);
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
              } else if (e.key === 'Enter') {
                e.preventDefault();
                executeItem(selectedIndex);
              }
            }}
            placeholder="Jump to section, project, or action..."
            autoComplete="off"
            spellCheck={false}
            className="flex-1 bg-transparent text-[0.95rem] focus:outline-none"
            style={{ color: 'var(--text-main)' }}
          />
          <kbd
            className="rounded px-1.5 py-0.5 text-[0.7rem] font-semibold"
            style={{
              backgroundColor: 'var(--surface-inset)',
              border: '1px solid var(--border)',
              color: 'var(--text-muted)',
            }}
          >
            esc
          </kbd>
        </div>

        <div
          role="listbox"
          aria-label="Command palette results"
          className="max-h-[360px] overflow-y-auto p-2"
        >
          {!filtered.length ? (
            <div className="px-4 py-7 text-center text-[0.88rem]" style={{ color: 'var(--text-muted)' }}>
              No matching commands for “{query}”.
            </div>
          ) : (
            Array.from(grouped.entries()).map(([groupName, entries]) => (
              <div key={groupName}>
                <div
                  className="px-2.5 pb-1 pt-2 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.05em]"
                  style={{ color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}
                >
                  {groupName}
                </div>
                {entries.map(({ item, index }) => {
                  const selected = index === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => executeItem(index)}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className="flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-[0.88rem] transition-colors"
                      style={{
                        backgroundColor: selected ? 'var(--accent-tint)' : 'transparent',
                        color: 'var(--text-main)',
                      }}
                    >
                      <span
                        className={selected ? 'font-semibold' : 'font-medium'}
                        style={{ color: selected ? 'var(--accent)' : 'var(--text-main)' }}
                      >
                        {item.title}
                      </span>
                      <span
                        className="shrink-0 font-mono text-[0.74rem]"
                        style={{ color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}
                      >
                        {item.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div
          className="flex items-center gap-4 border-t px-4 py-2 text-[0.75rem]"
          style={{
            backgroundColor: 'var(--surface-inset)',
            borderColor: 'var(--border)',
            color: 'var(--text-muted)',
          }}
        >
          <span className="inline-flex items-center gap-1">
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
            <ArrowDown className="h-3 w-3" aria-hidden="true" />
            <span>Navigate</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <CornerDownLeft className="h-3 w-3" aria-hidden="true" />
            <span>Open</span>
          </span>
          <span>esc Close</span>
        </div>
      </div>
    </div>
  );
}
