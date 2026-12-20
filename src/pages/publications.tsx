import { PublicationsBrowser } from '@/components/sections/publications-browser'
import { PageBody, PageHeader } from '@/components/ui/section-heading'
import { publications } from '@/data/realmData'
import { principalInvestigator } from '@/lib/realm'

const fmt = new Intl.NumberFormat('en-US')

/** "25 Q1 and 5 Q2" from the papers' own quartile or CORE rank; labels with no papers are left out. */
function tally<T extends string>(labels: readonly T[], pick: (p: (typeof publications)[number]) => T | undefined): string {
  const parts = labels.map((l) => ({ l, n: publications.filter((p) => pick(p) === l).length })).filter((x) => x.n > 0).map((x) => `${x.n} ${x.l}`)
  return parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}` : (parts[0] ?? '')
}

/** Citation figures come from the PI's metrics in realmData (update them by hand). */
function RecordNote() {
  const pi = principalInvestigator
  const m = pi?.metrics
  const journals = tally(['Q1', 'Q2', 'Q3'] as const, (p) => p.quartile)
  const conferences = tally(['A*', 'A', 'B', 'C'] as const, (p) => p.coreRank)
  return (
    <p className="-mt-4 max-w-3xl">
      {publications.length} publications.
      {pi && m && (
        <>
          {' '}
          {pi.name}'s{' '}
          {pi.links?.googleScholar ? (
            <a href={pi.links.googleScholar} target="_blank" rel="noopener noreferrer" className="link">
              Google Scholar profile
            </a>
          ) : (
            'Google Scholar profile'
          )}{' '}
          lists {fmt.format(m.googleScholarCitations)} citations (h-index {m.googleScholarHIndex}); Scopus lists{' '}
          {fmt.format(m.scopusCitations)} (h-index {m.scopusHIndex}).
        </>
      )}
      {journals && <> Indexed journals: {journals}.</>}
      {conferences && <> CORE-ranked conferences: {conferences}.</>}
    </p>
  )
}

type PublicationsPageProps = { area: string | null; application: string | null; paper: string | null }

export function PublicationsPage({ area, application, paper }: PublicationsPageProps) {
  return (
    <>
      <PageHeader title="Publications" />
      <PageBody>
        <RecordNote />
        <PublicationsBrowser area={area} application={application} paper={paper} />
      </PageBody>
    </>
  )
}
