import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { Check, ChevronDown, Code2, Copy, Database, ExternalLink, FileText, Quote, Search, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { BibtexDialog } from '@/components/sections/bibtex-dialog'
import { TagChips } from '@/components/ui/tag-chips'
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

const INITIAL_VISIBLE = 10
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
      haystack: [
        p.title,
        p.venue,
        venueLabel,
        p.pillarTag,
        p.secondaryPillarTag ?? '',
        ...(p.applications ?? []),
        p.abstract,
        ...p.authors,
      ]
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

type FilterPillProps = {
  label: string
  active: boolean
  onClick: () => void
  count?: number
}

function FilterPill({ label, active, onClick, count }: FilterPillProps) {
  const isAll = label === 'All'
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-sm transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/60',
        active
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-transparent text-foreground/85 hover:border-foreground/40 hover:text-foreground',
      )}
    >
      {active && !isAll && <Check className="-ml-0.5 size-3.5" aria-hidden="true" />}
      {label}
      {count !== undefined && <span className={cn('text-xs', active ? 'opacity-70' : 'opacity-60')}>{count}</span>}
    </button>
  )
}

function FilterRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-start" role="group" aria-label={`Filter by ${label.toLowerCase()}`}>
      <span className="w-24 shrink-0 pt-1.5 text-sm text-muted-foreground">{label}</span>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  )
}

function rankLabel(p: Publication): string | null {
  if (p.coreRank) return `CORE ${p.coreRank}`
  if (p.quartile) return p.quartile
  return null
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
  const [expanded, setExpanded] = useState(false)
  const [citing, setCiting] = useState<Publication | null>(null)
  const [focusId, setFocusId] = useState<string | null>(null)
  const [hoverId, setHoverId] = useState<string | null>(null)
  const { copiedKey, copy } = useCopy()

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

  const hasFilters = query !== '' || areas.size > 0 || applications.size > 0 || years.size > 0 || venues.size > 0
  const visible = expanded || hasFilters ? filtered : filtered.slice(0, INITIAL_VISIBLE)
  const hiddenCount = filtered.length - visible.length

  // The hovered (or linked, or top) paper gets the orange mark on its left edge.
  const activeId =
    (hoverId && filtered.some((p) => p.id === hoverId) ? hoverId : null) ?? focusId ?? filtered[0]?.id ?? null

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
  // Make sure the paper is listed (clear filters, expand), then scroll to it.
  useEffect(() => {
    if (!paper || !indexed.some((p) => p.id === paper)) return
    clearFilters()
    setExpanded(true)
    setFocusId(paper)
  }, [paper, clearFilters])

  useEffect(() => {
    if (!focusId) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(`pub-${focusId}`)?.scrollIntoView({ behavior: 'instant', block: 'center' })
    })
    const timer = window.setTimeout(() => setFocusId(null), 2400)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [focusId])

  const venueList =
    showAllVenues || secondaryVenues.some((v) => venues.has(v.label)) ? venueOptions : primaryVenues

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 rounded-2xl border bg-card p-4 md:p-5">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <label htmlFor="publication-search" className="sr-only">
            Search publications
          </label>
          <Input
            id="publication-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, author, venue or keyword"
            className="h-11 rounded-full bg-background pl-10"
            autoComplete="off"
          />
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-sm text-muted-foreground">You can pick more than one option in each row.</p>
          <FilterRow label="Area">
            <FilterPill label="All" active={areas.size === 0} onClick={() => setAreas(new Set())} />
            {researchPillars.map((p) => (
              <FilterPill key={p.id} label={p.title} active={areas.has(p.tag)} onClick={() => setAreas((s) => toggled(s, p.tag))} />
            ))}
          </FilterRow>
          <FilterRow label="Application">
            <FilterPill label="All" active={applications.size === 0} onClick={() => setApplications(new Set())} />
            {applicationOptions.map((a) => (
              <FilterPill
                key={a.label}
                label={a.label}
                count={a.count}
                active={applications.has(a.label)}
                onClick={() => setApplications((s) => toggled(s, a.label))}
              />
            ))}
          </FilterRow>
          <FilterRow label="Year">
            <FilterPill label="All" active={years.size === 0} onClick={() => setYears(new Set())} />
            {yearOptions.map((y) => (
              <FilterPill key={y} label={y} active={years.has(y)} onClick={() => setYears((s) => toggled(s, y))} />
            ))}
          </FilterRow>
          <FilterRow label="Venue">
            <FilterPill label="All" active={venues.size === 0} onClick={() => setVenues(new Set())} />
            {venueList.map((v) => (
              <FilterPill
                key={v.label}
                label={v.label}
                count={v.count}
                active={venues.has(v.label)}
                onClick={() => setVenues((s) => toggled(s, v.label))}
              />
            ))}
            {secondaryVenues.length > 0 && venueList.length !== venueOptions.length && (
              <button
                type="button"
                onClick={() => setShowAllVenues(true)}
                className="h-8 rounded-full px-2 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                +{secondaryVenues.length} more
              </button>
            )}
            {showAllVenues && (
              <button
                type="button"
                onClick={() => setShowAllVenues(false)}
                className="h-8 rounded-full px-2 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                Fewer
              </button>
            )}
          </FilterRow>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <p aria-live="polite">
          {filtered.length} {filtered.length === 1 ? 'paper' : 'papers'}
          {hasFilters && ` of ${indexed.length}`}
        </p>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Clear filters
          </Button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed py-16 text-center">
          <p className="text-lg">No papers match</p>
          <p className="text-sm text-muted-foreground">Try a different search or clear the filters.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border bg-card">
          <div
            aria-hidden="true"
            className="hidden grid-cols-[1fr_4.5rem_7.5rem_5.5rem] gap-4 border-b px-5 py-3 text-sm text-muted-foreground md:grid"
          >
            <span>Paper</span>
            <span>Year</span>
            <span>Venue</span>
            <span>Ranking</span>
          </div>
          <ol className="flex flex-col divide-y">
            {visible.map((p) => {
              const isActive = p.id === activeId
              const rank = rankLabel(p)
              return (
                <li
                  key={p.id}
                  id={`pub-${p.id}`}
                  onMouseEnter={() => setHoverId(p.id)}
                  onFocus={() => setHoverId(p.id)}
                  className={cn(
                    'relative grid scroll-mt-28 grid-cols-1 gap-3 px-5 py-5 transition-colors duration-300 md:grid-cols-[1fr_4.5rem_7.5rem_5.5rem] md:gap-4 md:py-6',
                    focusId === p.id ? 'bg-accent/15' : 'hover:bg-foreground/[0.03]',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-y-0 left-0 w-0.5 bg-accent transition-opacity duration-300',
                      isActive ? 'opacity-100' : 'opacity-0',
                    )}
                  />

                  <div className="flex min-w-0 flex-col gap-2.5">
                    {/* Meta line for phones, where the side columns collapse. */}
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground md:hidden">
                      <span className="text-foreground/90">{p.venueLabel}</span>
                      {p.venueLabel !== p.yearKey && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{p.yearKey}</span>
                        </>
                      )}
                      {rank && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{rank}</span>
                        </>
                      )}
                    </p>
                    <h3 className="text-lg leading-snug font-medium tracking-tight text-pretty">
                      {p.featured && (
                        <Star className="mr-1.5 inline size-3.5 -translate-y-0.5 fill-accent text-accent" aria-label="Featured" />
                      )}
                      {p.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {p.authors.join(', ')}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <span className="italic">{p.venue}</span>
                    </p>
                    <TagChips area={p.pillarTag} secondArea={p.secondaryPillarTag} applications={p.applications} />

                    {p.abstract && (
                    <details className="group text-sm">
                      <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/60 [&::-webkit-details-marker]:hidden">
                        <ChevronDown className="size-3.5 transition-transform group-open:rotate-180" aria-hidden="true" />
                        Abstract
                      </summary>
                      <p className="mt-2 max-w-prose leading-relaxed text-foreground/85">{p.abstract}</p>
                    </details>
                    )}

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {p.pdfUrl && (
                        <Button
                          variant="outline"
                          size="xs"
                          className="rounded-full"
                          nativeButton={false}
                          render={<a href={p.pdfUrl} target="_blank" rel="noopener noreferrer" aria-label={`PDF of ${p.title}`} />}
                        >
                          <FileText data-icon="inline-start" />
                          PDF
                        </Button>
                      )}
                      {p.pageUrl && (
                        <Button
                          variant="outline"
                          size="xs"
                          className="rounded-full"
                          nativeButton={false}
                          render={
                            <a href={p.pageUrl} target="_blank" rel="noopener noreferrer" aria-label={`Publisher page for ${p.title}`} />
                          }
                        >
                          <ExternalLink data-icon="inline-start" />
                          Paper
                        </Button>
                      )}
                      {p.codeUrl && (
                        <Button
                          variant="outline"
                          size="xs"
                          className="rounded-full"
                          nativeButton={false}
                          render={<a href={p.codeUrl} target="_blank" rel="noopener noreferrer" aria-label={`Code for ${p.title}`} />}
                        >
                          <Code2 data-icon="inline-start" />
                          Code
                        </Button>
                      )}
                      {datasetPaperIds.has(p.id) && (
                        <Button
                          variant="outline"
                          size="xs"
                          className="rounded-full"
                          nativeButton={false}
                          render={<a href={href('resources')} aria-label={`Dataset from ${p.title}`} />}
                        >
                          <Database data-icon="inline-start" />
                          Dataset
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="xs"
                        className="rounded-full"
                        onClick={() => copy(p.id, p.bibtex)}
                        aria-label={`Copy BibTeX citation for ${p.title}`}
                      >
                        {copiedKey === p.id ? <Check data-icon="inline-start" /> : <Copy data-icon="inline-start" />}
                        {copiedKey === p.id ? 'Copied' : 'BibTeX'}
                      </Button>
                      <Button
                        variant="ghost"
                        size="xs"
                        className="rounded-full"
                        onClick={() => setCiting(p)}
                        aria-label={`View BibTeX citation for ${p.title}`}
                      >
                        <Quote data-icon="inline-start" />
                        Cite
                      </Button>
                    </div>
                  </div>

                  <span className="hidden self-start pt-1 text-sm tabular-nums md:block">{p.yearKey}</span>
                  <span className="hidden self-start pt-1 text-sm break-words md:block">{p.venueLabel === FORTHCOMING ? <span className="text-muted-foreground">—</span> : p.venueLabel}</span>
                  <span className="hidden self-start pt-0.5 md:block">
                    {rank ? (
                      <span
                        className="inline-flex rounded-full border px-2 py-0.5 text-xs whitespace-nowrap"
                        title={p.coreRank ? 'CORE conference ranking' : 'Journal quartile'}
                      >
                        {rank}
                      </span>
                    ) : (
                      <span className="text-sm text-muted-foreground">—</span>
                    )}
                  </span>
                </li>
              )
            })}
          </ol>
        </div>
      )}

      {hiddenCount > 0 && (
        <Button variant="outline" size="lg" className="h-11 self-center rounded-full px-5" onClick={() => setExpanded(true)}>
          Show all {filtered.length} papers
          <ChevronDown data-icon="inline-end" aria-hidden="true" />
        </Button>
      )}

      <p className="sr-only" aria-live="polite">
        {copiedKey ? 'BibTeX copied to clipboard' : ''}
      </p>

      <BibtexDialog publication={citing} onOpenChange={(open) => !open && setCiting(null)} />
    </div>
  )
}
