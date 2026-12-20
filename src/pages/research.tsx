import { useEffect } from 'react'
import { CONTAINER, PageHeader } from '@/components/ui/section-heading'
import { applicationOrder, projects, publications, researchPillars } from '@/data/realmData'
import { inArea } from '@/lib/realm'
import { href, paperHref } from '@/lib/router'
import { cn } from '@/lib/utils'

/** One research area: summary and topics on the left, papers and projects on the right. */
function Area({ pillar, index }: { pillar: (typeof researchPillars)[number]; index: number }) {
  // Papers whose main or second area is this one; main-area papers lead the selection.
  const papers = publications.filter((p) => inArea(p, pillar.tag))
  const selected = [...papers]
    .sort(
      (a, b) =>
        Number(b.pillarTag === pillar.tag) - Number(a.pillarTag === pillar.tag) ||
        Number(b.featured) - Number(a.featured) ||
        (b.year ?? 9999) - (a.year ?? 9999),
    )
    .slice(0, 3)
  const related = projects.filter((p) => inArea(p, pillar.tag))
  const applications = applicationOrder
    .map((label) => ({ label, count: papers.filter((p) => p.applications?.includes(label)).length }))
    .filter((a) => a.count > 0)

  return (
    <section id={pillar.slug} aria-labelledby={`${pillar.slug}-title`} className={cn(index % 2 === 0 ? 'bg-white' : 'bg-surface')}>
      <div className={cn(CONTAINER, 'grid grid-cols-1 gap-10 py-14 md:py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-14')}>
        <div>
          <p className="eyebrow">Research area {String(index + 1).padStart(2, '0')}</p>
          <h2 id={`${pillar.slug}-title`} className="section-heading mt-1.5">
            {pillar.title}
          </h2>
          <p className="mt-6 text-[1.05rem] leading-relaxed text-foreground/90">{pillar.summary}</p>
          <h3 className="eyebrow mt-7 text-muted-foreground!">Topics</h3>
          <ul className="mt-2.5 flex flex-wrap gap-2">
            {pillar.legacyThemes.map((t) => (
              <li key={t} className="rounded-sm border bg-white px-2.5 py-1 text-sm font-medium text-navy">
                {t}
              </li>
            ))}
          </ul>
          <a href={href('publications', { area: pillar.slug })} className="btn btn-navy mt-8">
            All {papers.length} papers in this area
          </a>
        </div>

        <div className="card flex flex-col divide-y self-start">
          {selected.length > 0 && (
            <div className="p-6">
              <h3 className="eyebrow">Selected papers</h3>
              <ul className="mt-3 flex flex-col gap-3">
                {selected.map((p) => (
                  <li key={p.id}>
                    <a href={paperHref(p.id)} className="font-medium leading-snug text-navy hover:underline hover:underline-offset-4">
                      {p.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {applications.length > 0 && (
            <div className="p-6">
              <h3 className="eyebrow">Applications</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {applications.map((a) => (
                  <li key={a.label}>
                    <a
                      href={href('publications', { area: pillar.slug, application: a.label })}
                      className="inline-flex items-center gap-1.5 rounded-sm bg-surface px-2.5 py-1 text-sm text-navy transition-colors hover:bg-navy hover:text-white"
                      aria-label={`${a.label}: ${a.count} ${a.count === 1 ? 'paper' : 'papers'}`}
                    >
                      {a.label}
                      <span className="text-xs opacity-60">{a.count}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {related.length > 0 && (
            <div className="p-6">
              <h3 className="eyebrow">Projects</h3>
              <ul className="mt-3 flex flex-col gap-3">
                {related.map((p) => (
                  <li key={p.id} className="leading-snug">
                    <a href={href('projects')} className="font-medium text-navy hover:underline hover:underline-offset-4">
                      {p.title}
                    </a>
                    <span className="block text-sm text-muted-foreground">
                      {p.agency}
                      {p.status === 'completed' && ' · Completed'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export function ResearchPage({ area }: { area: string | null }) {
  // Links such as #/research?area=computer-vision scroll to that area.
  useEffect(() => {
    if (!area) return
    const frame = requestAnimationFrame(() => document.getElementById(area)?.scrollIntoView({ block: 'start', behavior: 'instant' }))
    return () => cancelAnimationFrame(frame)
  }, [area])

  return (
    <>
      <PageHeader title="Research" intro="Our work falls into four research areas, with papers, projects and partners in each." />
      <nav aria-label="Research areas" className="border-b bg-white">
        <ul className={cn(CONTAINER, 'flex flex-wrap gap-x-8 gap-y-2 py-4 text-sm font-semibold')}>
          {researchPillars.map((p, i) => (
            <li key={p.id}>
              <a href={href('research', { area: p.slug })} className="text-navy/75 hover:text-navy">
                <span className="mr-1.5 text-accent-ink">{String(i + 1).padStart(2, '0')}</span>
                {p.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {researchPillars.map((p, i) => (
        <Area key={p.id} pillar={p} index={i} />
      ))}
    </>
  )
}
