import {
  CERTIFICATION_ENTRIES,
  EDUCATION_ENTRIES,
  EditorialEntry,
  SERVICE_ENTRIES,
  SKILL_ROWS,
} from '../data/portfolio';

function EditorialList({ entries }: { entries: EditorialEntry[] }) {
  return (
    <div className="flex flex-col border-b" style={{ borderColor: 'var(--border)' }}>
      {entries.map((entry, idx) => (
        <div
          key={entry.id}
          className={`grid grid-cols-1 gap-1.5 py-6 md:grid-cols-[170px_1fr] md:gap-6 ${
            idx === 0 ? 'pt-1' : 'border-t'
          }`}
          style={{ borderColor: 'var(--border)' }}
        >
          <div
            className="pt-0.5 font-mono text-[0.8rem] leading-normal"
            style={{ color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}
          >
            {entry.meta}
          </div>
          <div>
            <h3
              className="mb-1 text-[1.03rem] font-semibold tracking-[-0.02em]"
              style={{ color: 'var(--text-main)' }}
            >
              {entry.title}
            </h3>
            <div className="mb-2.5 text-[0.89rem] font-medium" style={{ color: 'var(--text-muted)' }}>
              {entry.organization}
            </div>
            {entry.description && (
              <p
                className="max-w-[70ch] text-[0.92rem] leading-[1.58]"
                style={{ color: 'var(--text-muted)' }}
              >
                {entry.description}
              </p>
            )}
            {entry.bullets && (
              <ul className="ml-[18px] list-disc space-y-1.5">
                {entry.bullets.map((bullet) => (
                  <li
                    key={bullet.label}
                    className="text-[0.91rem] leading-[1.58]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <strong className="font-semibold" style={{ color: 'var(--text-main)' }}>
                      {bullet.label}:
                    </strong>{' '}
                    {bullet.text}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export function EditorialSections() {
  return (
    <>
      {/* Education */}
      <section id="education" className="mt-20">
        <h2
          className="mb-6 border-b pb-3 text-[1.38rem] font-semibold tracking-[-0.025em]"
          style={{ borderColor: 'var(--border)', color: 'var(--text-main)' }}
        >
          Education
        </h2>
        <EditorialList entries={EDUCATION_ENTRIES} />
      </section>

      {/* Research Interests & Skills Matrix (Elevated Surface Card) */}
      <section id="skills" className="mt-20">
        <h2
          className="mb-6 border-b pb-3 text-[1.38rem] font-semibold tracking-[-0.025em]"
          style={{ borderColor: 'var(--border)', color: 'var(--text-main)' }}
        >
          Research Interests &amp; Skills
        </h2>

        <div className="mac-surface overflow-hidden rounded-xl">
          {SKILL_ROWS.map((row, idx) => (
            <div
              key={row.label}
              className={`grid grid-cols-1 items-start gap-1.5 px-[18px] py-4 md:grid-cols-[176px_1fr] md:gap-5 md:px-6 md:py-[18px] ${
                idx > 0 ? 'border-t' : ''
              }`}
              style={{ borderColor: 'var(--border)' }}
            >
              <div
                className="pt-1 font-mono text-[0.78rem] font-semibold"
                style={{ color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}
              >
                {row.label}
              </div>
              <div>
                {row.prose && (
                  <p className="text-[0.91rem] leading-[1.58]" style={{ color: 'var(--text-main)' }}>
                    {row.prose}
                  </p>
                )}
                {row.tags && (
                  <div className="flex flex-wrap gap-1.5">
                    {row.tags.map((tag) => (
                      <span key={tag} className="tech-pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership & Academic Service */}
      <section id="service" className="mt-20">
        <h2
          className="mb-6 border-b pb-3 text-[1.38rem] font-semibold tracking-[-0.025em]"
          style={{ borderColor: 'var(--border)', color: 'var(--text-main)' }}
        >
          Leadership &amp; Academic Service
        </h2>
        <EditorialList entries={SERVICE_ENTRIES} />
      </section>

      {/* Certifications & Honors */}
      <section id="certifications" className="mt-20">
        <h2
          className="mb-6 border-b pb-3 text-[1.38rem] font-semibold tracking-[-0.025em]"
          style={{ borderColor: 'var(--border)', color: 'var(--text-main)' }}
        >
          Certifications &amp; Honors
        </h2>
        <EditorialList entries={CERTIFICATION_ENTRIES} />
      </section>
    </>
  );
}
