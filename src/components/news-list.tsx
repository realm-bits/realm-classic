import { news, publications } from '@/data/realmData'
import { formatPartialDate } from '@/lib/realm'
import { paperHref } from '@/lib/router'

const pubTitle = new Map(publications.map((p) => [p.id, p.title.split(':')[0]]))

// Partial ISO dates ("2026-08-26", "2026-10", "2026") sort newest first as strings;
// a bare year sorts after the dated entries within that year.
export const newsByDate = [...news].sort((a, b) => b.date.localeCompare(a.date))

/** News as a dated timeline of cards (news page). */
export function NewsList() {
  return (
    <ol className="flex flex-col">
      {newsByDate.map((item) => (
        <li key={item.id} className="relative grid grid-cols-1 gap-2 pb-6 md:grid-cols-[9rem_1fr] md:gap-8">
          <time dateTime={item.date} className="eyebrow pt-5">
            {formatPartialDate(item.date)}
          </time>
          <article className="card relative p-5 md:p-6">
            <h2 className="text-lg font-semibold leading-snug">{item.title}</h2>
            <p className="mt-2 max-w-3xl leading-relaxed text-foreground/85">{item.summary}</p>
            {(item.link || (item.relatedPublicationIds && item.relatedPublicationIds.some((id) => pubTitle.has(id)))) && (
              <div className="mt-3 flex flex-col gap-1 border-t pt-3 text-sm">
                {item.link && (
                  <a href={item.link.href} target="_blank" rel="noopener noreferrer" className="link font-medium">
                    {item.link.label} ↗
                  </a>
                )}
                {item.relatedPublicationIds && item.relatedPublicationIds.some((id) => pubTitle.has(id)) && (
                  <p className="text-muted-foreground">
                    Paper{item.relatedPublicationIds.filter((id) => pubTitle.has(id)).length > 1 && 's'}:{' '}
                    {item.relatedPublicationIds
                      .filter((id) => pubTitle.has(id))
                      .map((id, i) => (
                        <span key={id}>
                          {i > 0 && '; '}
                          <a href={paperHref(id)} className="link">
                            {pubTitle.get(id)}
                          </a>
                        </span>
                      ))}
                  </p>
                )}
              </div>
            )}
          </article>
        </li>
      ))}
    </ol>
  )
}
