import { ArrowUpRight } from 'lucide-react'
import { publications } from '@/data/realmData'
import { principalInvestigator } from '@/lib/realm'

const numberFormat = new Intl.NumberFormat('en-US')

/** How many listed papers carry each label; labels with no papers are left out. */
function tally<T extends string>(labels: readonly T[], pick: (p: (typeof publications)[number]) => T | undefined) {
  return labels
    .map((label) => ({ label, value: publications.filter((p) => pick(p) === label).length }))
    .filter((x) => x.value > 0)
}

function CountGrid({ title, items }: { title: string; items: { label: string; value: number }[] }) {
  if (items.length === 0) return null
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-medium">{title}</p>
      <ul className="grid gap-2" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
        {items.map((x) => (
          <li key={x.label} className="flex flex-col items-center rounded-lg border bg-background py-2">
            <span className="font-serif text-xl tabular-nums">{x.value}</span>
            <span className="font-mono text-xs text-muted-foreground">{x.label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * Citation figures come from the PI's metrics in realmData (update them by hand).
 * The paper count and venue counts are worked out from the papers on the site,
 * so they stay current as papers are added or removed.
 */
export function PublicationRecord() {
  const pi = principalInvestigator
  const m = pi?.metrics
  if (!pi || !m) return null

  const headline = [
    { label: 'Google Scholar citations', value: numberFormat.format(m.googleScholarCitations) },
    { label: 'Google Scholar h-index', value: String(m.googleScholarHIndex) },
    { label: 'Scopus citations', value: numberFormat.format(m.scopusCitations) },
    { label: 'Scopus h-index', value: String(m.scopusHIndex) },
  ]
  const journals = tally(['Q1', 'Q2', 'Q3'] as const, (p) => p.quartile)
  const conferences = tally(['A*', 'A', 'B', 'C'] as const, (p) => p.coreRank)

  return (
    // On wide screens the column stays fixed while the paper list scrolls. On a screen
    // too short for the whole column, it scrolls inside itself instead of being cut off.
    <aside
      className="order-first grid grid-cols-1 items-start gap-4 md:grid-cols-2 xl:order-none xl:sticky xl:top-24 xl:flex xl:max-h-[calc(100dvh-7rem)] xl:flex-col xl:items-stretch xl:overflow-y-auto xl:overscroll-contain xl:[scrollbar-width:thin]"
      aria-label="Publication record"
    >
      <section className="flex flex-col gap-5 rounded-2xl border bg-hero p-5 text-hero-foreground">
        <div className="flex flex-col gap-1">
          <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-hero-muted">Publication record</h2>
          <p className="font-serif text-2xl leading-tight">{publications.length} publications</p>
          <p className="text-xs text-hero-muted">Group record led by {pi.name}</p>
        </div>
        <dl className="grid grid-cols-2 gap-4 border-t border-hero-line pt-4">
          {headline.map((h) => (
            <div key={h.label} className="flex flex-col gap-0.5">
              <dt className="text-[0.7rem] leading-tight text-hero-muted">{h.label}</dt>
              <dd className="font-serif text-2xl tabular-nums">{h.value}</dd>
            </div>
          ))}
        </dl>
        {pi.links?.googleScholar && (
          <a
            href={pi.links.googleScholar}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 self-start text-sm text-accent-bright hover:underline hover:underline-offset-4"
          >
            Google Scholar profile
            <ArrowUpRight
              className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        )}
      </section>

      <section className="flex flex-col gap-4 rounded-2xl border bg-card p-5">
        <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Venue profile</h2>
        <CountGrid title="Indexed journals" items={journals} />
        <CountGrid title="CORE-ranked conferences" items={conferences} />
      </section>
    </aside>
  )
}
