import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import {
  ANDROID_APPS,
  ArchitectureHighlight,
  COURSEWORK_PROJECTS,
  MACOS_APPS,
  WEB_SYSTEMS,
} from '../data/portfolio';

export type ProjectFilter = 'all' | 'pet-projects' | 'apps' | 'coursework';

interface ProjectsSectionProps {
  activeFilter: ProjectFilter;
  onChangeFilter: (filter: ProjectFilter) => void;
}

function StatusIndicator({ status }: { status: 'Live' | 'Source' }) {
  const isLive = status === 'Live';
  return (
    <span
      className="inline-flex items-center gap-1.5 font-mono text-[0.74rem] font-medium"
      style={{ color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}
    >
      <span
        className="h-1.5 w-1.5 shrink-0 rounded-full"
        style={{
          backgroundColor: isLive ? 'var(--green-dot)' : 'var(--text-muted)',
          opacity: isLive ? 1 : 0.65,
        }}
      />
      <span>{status}</span>
    </span>
  );
}

function ArchitectureDrawer({
  id,
  highlights,
  isOpen,
  onToggle,
}: {
  id: string;
  highlights: ArchitectureHighlight[];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={id}
        className="-ml-2 mb-2.5 inline-flex items-center gap-1 rounded-md px-2 py-1 text-[0.81rem] font-medium transition-colors hover:bg-[var(--accent-tint)]"
        style={{ color: 'var(--accent)' }}
      >
        <span>Architecture Highlights</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          id={id}
          className="animate-drawer mb-3.5 rounded-lg p-3.5 text-[0.83rem] leading-[1.55]"
          style={{
            backgroundColor: 'var(--surface-inset)',
            border: '1px solid var(--border)',
          }}
        >
          <ul className="ml-4 list-disc space-y-2">
            {highlights.map((item) => (
              <li key={item.title} style={{ color: 'var(--text-muted)' }}>
                <strong className="font-semibold" style={{ color: 'var(--text-main)' }}>
                  {item.title}:
                </strong>{' '}
                {item.description}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

const FILTER_TABS: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: `All (${WEB_SYSTEMS.length + MACOS_APPS.length + ANDROID_APPS.length + COURSEWORK_PROJECTS.length})` },
  { id: 'pet-projects', label: `Web Systems (${WEB_SYSTEMS.length})` },
  { id: 'apps', label: `Native Apps (${MACOS_APPS.length + ANDROID_APPS.length})` },
  { id: 'coursework', label: `Coursework (${COURSEWORK_PROJECTS.length})` },
];

export function ProjectsSection({ activeFilter, onChangeFilter }: ProjectsSectionProps) {
  const [openDrawers, setOpenDrawers] = useState<Record<string, boolean>>({});

  const toggleDrawer = (id: string) => {
    setOpenDrawers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const showTier = (tier: Exclude<ProjectFilter, 'all'>) =>
    activeFilter === 'all' || activeFilter === tier;

  return (
    <section id="projects" className="mt-20">
      <h2
        className="mb-6 border-b pb-3 text-[1.38rem] font-semibold tracking-[-0.025em]"
        style={{ borderColor: 'var(--border)', color: 'var(--text-main)' }}
      >
        Selected Projects &amp; Systems
      </h2>

      {/* macOS Segmented Control */}
      <div
        role="tablist"
        aria-label="Project Filtering Tabs"
        className="mb-8 inline-flex flex-wrap items-center gap-1 rounded-[10px] p-1"
        style={{
          backgroundColor: 'var(--surface-inset)',
          border: '1px solid var(--border)',
        }}
      >
        {FILTER_TABS.map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChangeFilter(tab.id)}
              className="rounded-[7px] px-3.5 py-1.5 text-[0.82rem] transition-colors"
              style={{
                fontVariantNumeric: 'tabular-nums',
                fontWeight: isActive ? 600 : 500,
                backgroundColor: isActive ? 'var(--surface)' : 'transparent',
                color: isActive ? 'var(--text-main)' : 'var(--text-muted)',
                border: isActive ? '1px solid var(--border)' : '1px solid transparent',
                boxShadow: isActive ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tier 1: Web Systems (Pet & Personal Projects) */}
      {showTier('pet-projects') && (
        <div className="mb-12" data-type="pet-projects">
          <h3
            className="mb-4 text-[0.88rem] font-semibold tracking-[-0.01em]"
            style={{ color: 'var(--text-muted)' }}
          >
            Web Systems &amp; Platforms
          </h3>

          <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
            {WEB_SYSTEMS.map((project) => (
              <article
                key={project.id}
                id={`card-${project.id}`}
                className={`mac-surface flex min-w-0 flex-col justify-between rounded-xl text-left ${
                  project.flagship ? 'p-6 md:col-span-2 md:p-[26px]' : 'p-[22px]'
                }`}
              >
                <div>
                  <div className="mb-2.5 flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h4
                        className={`font-semibold leading-[1.3] tracking-[-0.02em] ${
                          project.flagship ? 'text-[1.24rem]' : 'text-[1.08rem]'
                        }`}
                        style={{ color: 'var(--text-main)' }}
                      >
                        {project.title}
                      </h4>
                      {project.flagship && (
                        <span
                          className="rounded-full px-2 py-0.5 font-mono text-[0.7rem] font-semibold"
                          style={{
                            color: 'var(--accent)',
                            backgroundColor: 'var(--accent-tint)',
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          Flagship System
                        </span>
                      )}
                    </div>
                    <div className="flex shrink-0 items-center gap-2.5">
                      <StatusIndicator status={project.status} />
                      <span
                        className="whitespace-nowrap font-mono text-[0.76rem]"
                        style={{ color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}
                      >
                        {project.year}
                      </span>
                    </div>
                  </div>

                  <p
                    className={`mb-3.5 leading-[1.58] ${
                      project.flagship ? 'max-w-[78ch] text-[0.93rem]' : 'text-[0.89rem]'
                    }`}
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {project.description}
                  </p>

                  {project.metrics && (
                    <div
                      aria-label={`${project.title} Key Metrics`}
                      className="mb-3.5 grid grid-cols-1 overflow-hidden rounded-lg sm:grid-cols-3"
                      style={{
                        backgroundColor: 'var(--surface-inset)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      {project.metrics.map((metric, idx) => (
                        <div
                          key={metric.label}
                          className={`flex items-baseline gap-2 px-3.5 py-2.5 ${
                            idx > 0 ? 'border-t sm:border-l sm:border-t-0' : ''
                          }`}
                          style={{ borderColor: 'var(--border)' }}
                        >
                          <span
                            className="font-mono text-[0.88rem] font-semibold"
                            style={{ color: 'var(--text-main)', fontVariantNumeric: 'tabular-nums' }}
                          >
                            {metric.value}
                          </span>
                          <span className="text-[0.79rem]" style={{ color: 'var(--text-muted)' }}>
                            {metric.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {project.highlights && (
                    <ArchitectureDrawer
                      id={`${project.id}-details`}
                      highlights={project.highlights}
                      isOpen={!!openDrawers[project.id]}
                      onToggle={() => toggleDrawer(project.id)}
                    />
                  )}
                </div>

                <div className="mt-auto pt-2">
                  <div className="mb-3.5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tech-pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div
                    className="flex flex-wrap items-center gap-2 border-t pt-3.5"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary h-8 px-3 text-[0.81rem]"
                    >
                      <span>Live Site</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    {project.sourceUrl && (
                      <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary h-8 px-3 text-[0.81rem]"
                      >
                        <span>Source Code</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Tier 2: Native Apps (macOS & Android CSE489) */}
      {showTier('apps') && (
        <div id="apps-tier" className="mb-12" data-type="apps">
          <h3
            className="mb-4 text-[0.88rem] font-semibold tracking-[-0.01em]"
            style={{ color: 'var(--text-muted)' }}
          >
            Native Apps
          </h3>

          {/* Sub-Group 1: macOS Applications */}
          <div>
            <div
              className="mb-3.5 border-b pb-2 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.04em]"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--text-muted)',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              macOS Applications
            </div>

            <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
              {MACOS_APPS.map((app) => (
                <article
                  key={app.id}
                  id={`card-${app.id}`}
                  className="mac-surface flex min-w-0 flex-col justify-between rounded-xl p-[22px] text-left"
                >
                  <div>
                    <div className="mb-2.5 flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4
                          className="text-[1.08rem] font-semibold leading-[1.3] tracking-[-0.02em]"
                          style={{ color: 'var(--text-main)' }}
                        >
                          {app.title}
                        </h4>
                        <span
                          className="inline-flex items-center whitespace-nowrap rounded-full px-2 py-0.5 font-mono text-[0.72rem] font-medium"
                          style={{
                            backgroundColor: 'var(--surface-inset)',
                            border: '1px solid var(--border)',
                            color: 'var(--text-muted)',
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          {app.platformBadge}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2.5">
                        <StatusIndicator status={app.status} />
                        <span
                          className="whitespace-nowrap font-mono text-[0.76rem]"
                          style={{ color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}
                        >
                          {app.meta}
                        </span>
                      </div>
                    </div>

                    <p className="mb-3.5 text-[0.89rem] leading-[1.58]" style={{ color: 'var(--text-muted)' }}>
                      {app.description}
                    </p>

                    {app.highlights && (
                      <ArchitectureDrawer
                        id={`${app.id}-details`}
                        highlights={app.highlights}
                        isOpen={!!openDrawers[app.id]}
                        onToggle={() => toggleDrawer(app.id)}
                      />
                    )}
                  </div>

                  <div className="mt-auto pt-2">
                    <div className="mb-3.5 flex flex-wrap gap-1.5">
                      {app.tags.map((tag) => (
                        <span key={tag} className="tech-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div
                      className="flex flex-wrap items-center gap-2 border-t pt-3.5"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      {app.githubPageUrl && (
                        <a
                          href={app.githubPageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary h-8 px-3 text-[0.81rem]"
                        >
                          <span>GitHub Page</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href={app.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary h-8 px-3 text-[0.81rem]"
                      >
                        <span>Source Code</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Sub-Group 2: Android Applications · CSE489 Coursework */}
          <div className="mt-7">
            <div
              className="mb-3.5 border-b pb-2 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.04em]"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--text-muted)',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              Android Applications · CSE489 Coursework
            </div>

            <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
              {ANDROID_APPS.map((app) => (
                <article
                  key={app.id}
                  id={`card-${app.id}`}
                  className="mac-surface flex min-w-0 flex-col justify-between rounded-xl p-[22px] text-left"
                >
                  <div>
                    <div className="mb-2.5 flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4
                          className="text-[1.08rem] font-semibold leading-[1.3] tracking-[-0.02em]"
                          style={{ color: 'var(--text-main)' }}
                        >
                          {app.title}
                        </h4>
                        <span
                          className="inline-flex items-center whitespace-nowrap rounded-full px-2 py-0.5 font-mono text-[0.72rem] font-medium"
                          style={{
                            backgroundColor: 'var(--surface-inset)',
                            border: '1px solid var(--border)',
                            color: 'var(--text-muted)',
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          {app.platformBadge}
                        </span>
                      </div>
                      <span
                        className="shrink-0 whitespace-nowrap font-mono text-[0.76rem]"
                        style={{ color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}
                      >
                        {app.meta}
                      </span>
                    </div>

                    <p className="mb-3.5 text-[0.89rem] leading-[1.58]" style={{ color: 'var(--text-muted)' }}>
                      {app.description}
                    </p>

                    {app.highlights && (
                      <ArchitectureDrawer
                        id={`${app.id}-details`}
                        highlights={app.highlights}
                        isOpen={!!openDrawers[app.id]}
                        onToggle={() => toggleDrawer(app.id)}
                      />
                    )}
                  </div>

                  <div className="mt-auto pt-2">
                    <div className="mb-3.5 flex flex-wrap gap-1.5">
                      {app.tags.map((tag) => (
                        <span key={tag} className="tech-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div
                      className="flex flex-wrap items-center gap-2 border-t pt-3.5"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <a
                        href={app.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary h-8 px-3 text-[0.81rem]"
                      >
                        <span>Source Code</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tier 3: Academic Coursework & Systems */}
      {showTier('coursework') && (
        <div data-type="coursework">
          <h3
            className="mb-4 text-[0.88rem] font-semibold tracking-[-0.01em]"
            style={{ color: 'var(--text-muted)' }}
          >
            Academic Coursework &amp; Systems
          </h3>

          <div className="flex flex-col gap-4">
            {COURSEWORK_PROJECTS.map((project) => (
              <article key={project.id} id={`card-${project.id}`} className="mac-surface rounded-xl p-6">
                <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <h4
                      className="text-[1.05rem] font-semibold tracking-[-0.02em]"
                      style={{ color: 'var(--text-main)' }}
                    >
                      {project.title}
                    </h4>
                    <StatusIndicator status={project.status} />
                  </div>
                  <span
                    className="font-mono text-[0.77rem]"
                    style={{ color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}
                  >
                    {project.meta}
                  </span>
                </div>

                <p
                  className="mb-3.5 max-w-[78ch] text-[0.9rem] leading-[1.58]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {project.description}
                </p>

                {project.highlights && (
                  <ArchitectureDrawer
                    id={`${project.id}-details`}
                    highlights={project.highlights}
                    isOpen={!!openDrawers[project.id]}
                    onToggle={() => toggleDrawer(project.id)}
                  />
                )}

                <div
                  className="flex flex-col items-start justify-between gap-3 border-t pt-3.5 sm:flex-row sm:items-center"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tech-pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex shrink-0 items-center gap-2 sm:ml-auto">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary h-8 px-3 text-[0.81rem]"
                      >
                        <span>Live Site</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary h-8 px-3 text-[0.81rem]"
                    >
                      <span>Source Code</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
