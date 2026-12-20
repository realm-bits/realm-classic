import { news, publications } from '@/data/realmData'
import { formatPartialDate } from '@/lib/realm'
import { paperHref } from '@/lib/router'

const pubTitle = new Map(publications.map((p) => [p.id, p.title.split(':')[0]]))

// Partial ISO dates ("2026-08-26", "2026-10", "2026") sort newest first as strings;
// a bare year sorts after the dated entries within that year.
export const newsByDate = [...news].sort((a, b) => b.date.localeCompare(a.date))

/** News as a dated list (news page). */
export function NewsList() {
  return (
    <ul className="flex flex-col divide-y">
      {newsByDate.map((item) => (
        <li key={item.id} className="grid grid-cols-1 gap-1 py-5 first:pt-0 md:grid-cols-[9rem_1fr] md:gap-6">
          <time dateTime={item.date} className="text-muted-foreground">
            {formatPartialDate(item.date)}
          </time>
          <div>
            <h2 className="font-sans text-base font-semibold">{item.title}</h2>
            <p className="mt-1 max-w-3xl text-foreground/90">{item.summary}</p>
            {item.link && (
              <p className="mt-1">
                <a href={item.link.href} target="_blank" rel="noopener noreferrer" className="link">
                  {item.link.label}
                </a>
              </p>
            )}
            {item.relatedPublicationIds && item.relatedPublicationIds.some((id) => pubTitle.has(id)) && (
              <p className="mt-1 text-sm">
                Paper:{' '}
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
        </li>
      ))}
    </ul>
  )
}
