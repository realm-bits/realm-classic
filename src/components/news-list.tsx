import { ArrowUpRight } from 'lucide-react'
import { news, publications } from '@/data/realmData'
import { formatPartialDate } from '@/lib/realm'
import { paperHref } from '@/lib/router'
import { cn } from '@/lib/utils'

const pubTitle = new Map(publications.map((p) => [p.id, p.title.split(':')[0]]))

// Partial ISO dates ("2026-08-26", "2026-10", "2026") sort newest first as strings;
// a bare year sorts after the dated entries within that year.
export const newsByDate = [...news].sort((a, b) => b.date.localeCompare(a.date))

/** News as cards (home page). */
export function NewsCards({ limit }: { limit: number }) {
  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-3" role="list">
      {newsByDate.slice(0, limit).map((item) => (
        <li key={item.id} className="flex flex-col gap-3 rounded-2xl border bg-card p-6">
          <time dateTime={item.date} className="text-sm text-accent">
            {formatPartialDate(item.date)}
          </time>
          <h3 className="text-lg font-medium leading-snug text-pretty">{item.title}</h3>
          <p className="line-clamp-4 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
          {item.link && (
            <a href={item.link.href} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-1 text-sm text-accent hover:underline hover:underline-offset-4">
              {item.link.label}
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </li>
      ))}
    </ul>
  )
}

/** News as a dated list (news page). */
export function NewsList() {
  return (
    <ol className="flex flex-col">
      {newsByDate.map((item, i) => (
        <li
          key={item.id}
          className={cn('grid grid-cols-1 gap-2 py-7 md:grid-cols-[10rem_1fr] md:gap-8', i > 0 && 'border-t')}
        >
          <time dateTime={item.date} className="pt-0.5 text-sm text-accent">
            {formatPartialDate(item.date)}
          </time>
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-medium leading-snug text-pretty">{item.title}</h2>
            <p className="max-w-prose leading-relaxed text-muted-foreground">{item.summary}</p>
            {item.link && (
              <a href={item.link.href} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-1 text-accent hover:underline hover:underline-offset-4">
                {item.link.label}
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            {item.relatedPublicationIds && item.relatedPublicationIds.length > 0 && (
              <ul className="flex flex-wrap gap-2 pt-1" aria-label="Papers">
                {item.relatedPublicationIds
                  .filter((id) => pubTitle.has(id))
                  .map((id) => (
                    <li key={id}>
                      <a
                        href={paperHref(id)}
                        className="inline-flex min-h-8 items-center rounded-full border px-3 py-1 text-sm transition-colors hover:border-foreground/40"
                      >
                        {pubTitle.get(id)}
                      </a>
                    </li>
                  ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
