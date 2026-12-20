import { PublicationsBrowser } from '@/components/sections/publications-browser'
import { Band, PageHeader } from '@/components/ui/section-heading'
import { publications } from '@/data/realmData'
import { principalInvestigator } from '@/lib/realm'

const fmt = new Intl.NumberFormat('en-US')

/** "25 Q1 · 5 Q2" from the papers' own quartile or CORE rank; labels with no papers are left out. */
function tally<T extends string>(labels: readonly T[], pick: (p: (typeof publications)[number]) => T | undefined): string {
  return labels
    .map((l) => ({ l, n: publications.filter((p) => pick(p) === l).length }))
    .filter((x) => x.n > 0)
    .map((x) => `${x.n} ${x.l}`)
    .join(' · ')
}

/**
 * The publication record as one quiet row of facts. Citation figures come from the PI's
 * metrics in realmData (update them by hand); the rest is counted from the papers.
 */
function Record() {
  const pi = principalInvestigator
  const m = pi?.metrics
  const facts: Array<{ value: string; label: string }> = [{ value: String(publications.length), label: 'Publications on this site' }]
  if (m) {
    facts.push({ value: fmt.format(m.googleScholarCitations), label: `Google Scholar citations · h-index ${m.googleScholarHIndex}` })
    facts.push({ value: fmt.format(m.scopusCitations), label: `Scopus citations · h-index ${m.scopusHIndex}` })
  }
  const journals = tally(['Q1', 'Q2', 'Q3'] as const, (p) => p.quartile)
  const conferences = tally(['A*', 'A', 'B', 'C'] as const, (p) => p.coreRank)

  return (
    <section aria-label="Publication record" className="card overflow-hidden">
      <dl className="grid grid-cols-1 divide-y sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {facts.map((f) => (
          <div key={f.label} className="flex flex-col-reverse px-6 py-5">
            <dt className="mt-1 text-sm text-muted-foreground">{f.label}</dt>
            <dd className="text-3xl font-bold text-navy tabular-nums">{f.value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-col gap-x-8 gap-y-1 border-t bg-surface/60 px-6 py-3 text-sm text-muted-foreground md:flex-row md:items-center">
        {journals && (
          <p>
            <span className="font-semibold text-navy">Indexed journals:</span> {journals}
          </p>
        )}
        {conferences && (
          <p>
            <span className="font-semibold text-navy">CORE-ranked conferences:</span> {conferences}
          </p>
        )}
        {pi?.links?.googleScholar && (
          <a href={pi.links.googleScholar} target="_blank" rel="noopener noreferrer" className="link md:ml-auto">
            Google Scholar profile
          </a>
        )}
      </div>
    </section>
  )
}

type PublicationsPageProps = { area: string | null; application: string | null; paper: string | null }

export function PublicationsPage({ area, application, paper }: PublicationsPageProps) {
  return (
    <>
      <PageHeader title="Publications" intro="Papers from the group, newest first. Search, or narrow the list by area, application, year or venue." />
      <Band tone="grey">
        <div className="flex flex-col gap-10">
          <Record />
          <PublicationsBrowser area={area} application={application} paper={paper} />
        </div>
      </Band>
    </>
  )
}
