import { useEffect } from 'react'
import { PageBody, PageHeader } from '@/components/ui/section-heading'
import { applicationOrder, projects, publications, researchPillars } from '@/data/realmData'
import { inArea } from '@/lib/realm'
import { href, paperHref } from '@/lib/router'

/** One research area: summary, topics, applications, selected papers and projects. */
function Area({ pillar }: { pillar: (typeof researchPillars)[number] }) {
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
    <section id={pillar.slug} aria-labelledby={`${pillar.slug}-title`}>
      <h2 id={`${pillar.slug}-title`} className="section-title">
        {pillar.title}
      </h2>
      <p className="max-w-3xl">{pillar.summary}</p>

      <dl className="mt-4 flex flex-col gap-3">
        <div>
          <dt className="font-semibold">Topics</dt>
          <dd>{pillar.legacyThemes.join('; ')}.</dd>
        </div>
        {applications.length > 0 && (
          <div>
            <dt className="font-semibold">Applications</dt>
            <dd>
              {applications.map((a, i) => (
                <span key={a.label}>
                  {i > 0 && '; '}
                  <a href={href('publications', { area: pillar.slug, application: a.label })} className="link">
                    {a.label}
                  </a>{' '}
                  <span className="text-muted-foreground">({a.count})</span>
                </span>
              ))}
            </dd>
          </div>
        )}
        {selected.length > 0 && (
          <div>
            <dt className="font-semibold">Selected papers</dt>
            <dd>
              <ul className="plain-list mt-1">
                {selected.map((p) => (
                  <li key={p.id}>
                    <a href={paperHref(p.id)} className="link">
                      {p.title}
                    </a>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        )}
        {related.length > 0 && (
          <div>
            <dt className="font-semibold">Projects</dt>
            <dd>
              <ul className="plain-list mt-1">
                {related.map((p) => (
                  <li key={p.id}>
                    <a href={href('projects')} className="link">
                      {p.title}
                    </a>
                    <span className="text-muted-foreground">
                      {' '}
                      ({p.agency}
                      {p.status === 'completed' && ', completed'})
                    </span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        )}
      </dl>

      <p className="mt-4">
        <a href={href('publications', { area: pillar.slug })} className="link">
          All {papers.length} papers in this area
        </a>
      </p>
    </section>
  )
}

export function ResearchPage({ area }: { area: string | null }) {
  // Links such as #/research?area=computer-vision scroll to that area.
  useEffect(() => {
    if (!area) return
    const frame = requestAnimationFrame(() => document.getElementById(area)?.scrollIntoView({ block: 'start' }))
    return () => cancelAnimationFrame(frame)
  }, [area])

  return (
    <>
      <PageHeader title="Research" />
      <PageBody>
        <nav aria-label="Research areas" className="-mt-2">
          <ul className="plain-list">
            {researchPillars.map((p) => (
              <li key={p.id}>
                <a href={href('research', { area: p.slug })} className="link">
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {researchPillars.map((p) => (
          <Area key={p.id} pillar={p} />
        ))}
      </PageBody>
    </>
  )
}
