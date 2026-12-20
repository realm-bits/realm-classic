import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  applicationOrder,
  datasets,
  publications,
  researchPillars,
  type Application,
  type Publication,
  type ResearchPillarTag,
} from '@/data/realmData'
import { FORTHCOMING, inArea, venueShort, yearLabel } from '@/lib/realm'
import { href } from '@/lib/router'
import { useCopy } from '@/lib/use-copy'
import { cn } from '@/lib/utils'

const PRIMARY_VENUE_MIN_COUNT = 2

type Indexed = Publication & { venueLabel: string; yearKey: string; haystack: string }

const indexed: readonly Indexed[] = [...publications]
  // Newest first; forthcoming papers lead, featured papers first within a year.
  .sort(
    (a, b) =>
      (b.year ?? Number.MAX_SAFE_INTEGER) - (a.year ?? Number.MAX_SAFE_INTEGER) ||
      Number(b.featured) - Number(a.featured) ||
      a.title.localeCompare(b.title),
  )
  .map((p) => {
    const venueLabel = venueShort(p)
    return {
      ...p,
      venueLabel,
      yearKey: yearLabel(p),
      haystack: [p.title, p.venue, venueLabel, p.pillarTag, p.secondaryPillarTag ?? '', ...(p.applications ?? []), p.abstract, ...p.authors]
        .join(' ')
        .toLowerCase(),
    }
  })

const yearOptions: string[] = Array.from(new Set(indexed.map((p) => p.yearKey))).sort((a, b) => {
  if (a === FORTHCOMING) return -1
  if (b === FORTHCOMING) return 1
  return Number(b) - Number(a)
})

const venueCounts = indexed.reduce<Map<string, number>>((acc, p) => {
  acc.set(p.venueLabel, (acc.get(p.venueLabel) ?? 0) + 1)
  return acc
}, new Map())

const venueOptions = [...venueCounts.entries()]
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .map(([label, count]) => ({ label, count }))
const primaryVenues = venueOptions.filter((v) => v.count >= PRIMARY_VENUE_MIN_COUNT)
const secondaryVenues = venueOptions.filter((v) => v.count < PRIMARY_VENUE_MIN_COUNT)

// Applications in a fixed order, with how many papers carry each; unused ones are left out.
const applicationOptions = applicationOrder
  .map((label) => ({ label, count: indexed.filter((p) => p.applications?.includes(label)).length }))
  .filter((a) => a.count > 0)

const datasetPaperIds = new Set(datasets.map((d) => d.relatedPublicationId))

// Address values may list several, comma-separated (?area=nlp,vision).
const listParam = (value: string | null): string[] => (value ?? '').split(',').map((v) => v.trim()).filter(Boolean)

const tagsForParam = (value: string | null): Set<ResearchPillarTag> =>
  new Set(listParam(value).flatMap((slug) => researchPillars.filter((p) => p.slug === slug).map((p) => p.tag)))

const applicationsForParam = (value: string | null): Set<Application> =>
  new Set(listParam(value).flatMap((v) => applicationOrder.filter((a) => a === v)))

/** Adds the value if missing, removes it if present. */
function toggled<T>(set: Set<T>, value: T): Set<T> {
  const next = new Set(set)
  if (next.has(value)) next.delete(value)
  else next.add(value)
  return next
}

function Check({ label, checked, onChange, count }: { label: string; checked: boolean; onChange: () => void; count?: number }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap">
      <input type="checkbox" checked={checked} onChange={onChange} className="size-3.5 accent-[var(--link)]" />
      {label}
      {count !== undefined && <span className="text-muted-foreground">({count})</span>}
    </label>
  )
}

function FilterRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <fieldset className="grid grid-cols-1 gap-1 sm:grid-cols-[6.5rem_1fr] sm:gap-3">
      <legend className="sr-only">Filter by {label.toLowerCase()}</legend>
      <span aria-hidden="true" className="font-semibold">
        {label}
      </span>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">{children}</div>
    </fieldset>
  )
}

function rankLabel(p: Publication): string | null {
  if (p.coreRank) return `CORE ${p.coreRank}`
  if (p.quartile) return p.quartile
  return null
}

/** A text link in square brackets, e.g. [PDF]. */
function Bracket({ children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a {...props} className="link">
      [{children}]
    </a>
  )
}

function BracketButton({ children, pressed, onClick, label }: { children: ReactNode; pressed: boolean; onClick: () => void; label: string }) {
  return (
    <button type="button" onClick={onClick} aria-expanded={pressed} aria-label={label} className="link cursor-pointer">
      [{children}]
    </button>
  )
}

function PaperEntry({ p, highlighted }: { p: Indexed; highlighted: boolean }) {
  const [open, setOpen] = useState<'abstract' | 'bibtex' | null>(null)
  const { copiedKey, copy } = useCopy()
  const rank = rankLabel(p)
  const toggle = (what: 'abstract' | 'bibtex') => setOpen((o) => (o === what ? null : what))

  return (
    <li id={`pub-${p.id}`} className={cn('-mx-2 px-2 py-1 transition-colors duration-700', highlighted && 'bg-[#fff4c2]')}>
      <p className="font-semibold leading-snug">{p.title}</p>
      <p className="leading-snug">{p.authors.join(', ')}</p>
      <p className="leading-snug text-muted-foreground">
        <span className="italic">{p.venue}</span>
        {rank && <span title={p.coreRank ? 'CORE conference ranking' : 'Journal quartile'}> ({rank})</span>}
      </p>
      <p className="mt-0.5 flex flex-wrap gap-x-2 text-[0.95rem]">
        {p.pdfUrl && (
          <Bracket href={p.pdfUrl} target="_blank" rel="noopener noreferrer" aria-label={`PDF of ${p.title}`}>
            PDF
          </Bracket>
        )}
        {p.pageUrl && (
          <Bracket href={p.pageUrl} target="_blank" rel="noopener noreferrer" aria-label={`Publisher page for ${p.title}`}>
            Paper
          </Bracket>
        )}
        {p.codeUrl && (
          <Bracket href={p.codeUrl} target="_blank" rel="noopener noreferrer" aria-label={`Code for ${p.title}`}>
            Code
          </Bracket>
        )}
        {datasetPaperIds.has(p.id) && (
          <Bracket href={href('resources')} aria-label={`Dataset from ${p.title}`}>
            Dataset
          </Bracket>
        )}
        {p.abstract && (
          <BracketButton pressed={open === 'abstract'} onClick={() => toggle('abstract')} label={`Abstract of ${p.title}`}>
            Abstract
          </BracketButton>
        )}
        <BracketButton pressed={open === 'bibtex'} onClick={() => toggle('bibtex')} label={`BibTeX citation for ${p.title}`}>
          BibTeX
        </BracketButton>
      </p>
      {open === 'abstract' && <p className="mt-2 mb-1 max-w-3xl border-l-2 pl-3 text-[0.95rem] text-foreground/90">{p.abstract}</p>}
      {open === 'bibtex' && (
        <div className="mt-2 mb-1">
          <pre className="overflow-x-auto border bg-muted p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap">{p.bibtex}</pre>
          <button type="button" className="plain-button mt-1.5" onClick={() => copy(p.id, p.bibtex)}>
            {copiedKey === p.id ? 'Copied' : 'Copy BibTeX'}
          </button>
          <span className="sr-only" aria-live="polite">
            {copiedKey === p.id ? 'BibTeX copied to clipboard' : ''}
          </span>
        </div>
      )}
    </li>
  )
}

type PublicationsBrowserProps = {
  /** Area slug from the address (#/publications?area=…). */
  area: string | null
  /** Application name from the address (#/publications?application=…). */
  application: string | null
  /** Paper id from the address (#/publications?paper=…): listed, highlighted and scrolled to. */
  paper: string | null
}

export function PublicationsBrowser({ area: areaSlug, application: applicationParam, paper }: PublicationsBrowserProps) {
  const [query, setQuery] = useState('')
  const [areas, setAreas] = useState<Set<ResearchPillarTag>>(() => tagsForParam(areaSlug))
  const [applications, setApplications] = useState<Set<Application>>(() => applicationsForParam(applicationParam))
  const [years, setYears] = useState<Set<string>>(() => new Set())
  const [venues, setVenues] = useState<Set<string>>(() => new Set())
  const [showAllVenues, setShowAllVenues] = useState(false)
  const [focusId, setFocusId] = useState<string | null>(null)

  const filtered = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    return indexed.filter((p) => {
      // Within a row any choice matches; each row narrows the list further.
      if (areas.size > 0 && ![...areas].some((a) => inArea(p, a))) return false
      if (applications.size > 0 && !p.applications?.some((a) => applications.has(a))) return false
      if (years.size > 0 && !years.has(p.yearKey)) return false
      if (venues.size > 0 && !venues.has(p.venueLabel)) return false
      return terms.every((t) => p.haystack.includes(t))
    })
  }, [query, areas, applications, years, venues])

  const byYear = useMemo(
    () => yearOptions.map((y) => ({ year: y, papers: filtered.filter((p) => p.yearKey === y) })).filter((g) => g.papers.length > 0),
    [filtered],
  )

  const hasFilters = query !== '' || areas.size > 0 || applications.size > 0 || years.size > 0 || venues.size > 0

  const clearFilters = useCallback(() => {
    setQuery('')
    setAreas(new Set())
    setApplications(new Set())
    setYears(new Set())
    setVenues(new Set())
  }, [])

  // The address changed to another area or application (e.g. a link from the Research page).
  useEffect(() => {
    setAreas(tagsForParam(areaSlug))
  }, [areaSlug])
  useEffect(() => {
    setApplications(applicationsForParam(applicationParam))
  }, [applicationParam])

  // Links elsewhere (home, news, research) open #/publications?paper=<id>.
  // Make sure the paper is listed (clear filters), then scroll to it.
  useEffect(() => {
    if (!paper || !indexed.some((p) => p.id === paper)) return
    clearFilters()
    setFocusId(paper)
  }, [paper, clearFilters])

  useEffect(() => {
    if (!focusId) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(`pub-${focusId}`)?.scrollIntoView({ block: 'center' })
    })
    const timer = window.setTimeout(() => setFocusId(null), 2500)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [focusId])

  const venueList = showAllVenues || secondaryVenues.some((v) => venues.has(v.label)) ? venueOptions : primaryVenues

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3 border bg-muted p-4 text-[0.95rem]">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
          <label htmlFor="publication-search" className="font-semibold sm:w-[6.5rem] sm:shrink-0">
            Search
          </label>
          <input
            id="publication-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Title, author, venue or keyword"
            className="w-full max-w-md border border-input bg-white px-2 py-1.5"
            autoComplete="off"
          />
        </div>
        <FilterRow label="Area">
          {researchPillars.map((p) => (
            <Check key={p.id} label={p.title} checked={areas.has(p.tag)} onChange={() => setAreas((s) => toggled(s, p.tag))} />
          ))}
        </FilterRow>
        <FilterRow label="Application">
          {applicationOptions.map((a) => (
            <Check
              key={a.label}
              label={a.label}
              count={a.count}
              checked={applications.has(a.label)}
              onChange={() => setApplications((s) => toggled(s, a.label))}
            />
          ))}
        </FilterRow>
        <FilterRow label="Year">
          {yearOptions.map((y) => (
            <Check key={y} label={y} checked={years.has(y)} onChange={() => setYears((s) => toggled(s, y))} />
          ))}
        </FilterRow>
        <FilterRow label="Venue">
          {venueList.map((v) => (
            <Check key={v.label} label={v.label} count={v.count} checked={venues.has(v.label)} onChange={() => setVenues((s) => toggled(s, v.label))} />
          ))}
          {secondaryVenues.length > 0 && venueList.length !== venueOptions.length && (
            <button type="button" onClick={() => setShowAllVenues(true)} className="link cursor-pointer">
              {secondaryVenues.length} more
            </button>
          )}
          {showAllVenues && (
            <button type="button" onClick={() => setShowAllVenues(false)} className="link cursor-pointer">
              fewer
            </button>
          )}
        </FilterRow>
        <p className="flex flex-wrap items-center gap-x-3 text-muted-foreground" aria-live="polite">
          Showing {filtered.length} of {indexed.length} papers.
          {hasFilters && (
            <button type="button" onClick={clearFilters} className="link cursor-pointer">
              Clear all filters
            </button>
          )}
        </p>
      </div>

      {filtered.length === 0 ? (
        <p>No papers match. Try a different search or clear the filters.</p>
      ) : (
        byYear.map((g) => (
          <section key={g.year} aria-labelledby={`year-${g.year}`}>
            <h2 id={`year-${g.year}`} className="section-title">
              {g.year}
            </h2>
            <ol className="flex flex-col gap-4">
              {g.papers.map((p) => (
                <PaperEntry key={p.id} p={p} highlighted={focusId === p.id} />
              ))}
            </ol>
          </section>
        ))
      )}
    </div>
  )
}
