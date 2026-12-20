import type { ReactNode } from 'react'
import { PageBody, PageHeader } from '@/components/ui/section-heading'
import { datasets, labMetadata, publications } from '@/data/realmData'
import { venueShort, yearLabel } from '@/lib/realm'
import { href, paperHref } from '@/lib/router'

const paperById = new Map(publications.map((p) => [p.id, p]))

/** "From <paper title>, venue year", linking to the paper in the list. */
function PaperLink({ id }: { id: string }) {
  const paper = paperById.get(id)
  if (!paper) return null
  return (
    <p className="text-[0.95rem] text-muted-foreground">
      From{' '}
      <a href={paperHref(paper.id)} className="link">
        {paper.title.split(':')[0]}
      </a>
      , {venueShort(paper)} {yearLabel(paper)}.
    </p>
  )
}

type EntryProps = { title: string; description?: string; paperId?: string; url: string | null; actionLabel: string; pending: ReactNode }

function Entry({ title, description, paperId, url, actionLabel, pending }: EntryProps) {
  return (
    <li>
      <p>
        <span className="font-semibold">{title}</span>{' '}
        {url ? (
          <a href={url} target="_blank" rel="noopener noreferrer" className="link">
            [{actionLabel}]
          </a>
        ) : (
          pending && <span className="text-muted-foreground">({pending})</span>
        )}
      </p>
      {description && <p className="max-w-3xl">{description}</p>}
      {paperId && <PaperLink id={paperId} />}
    </li>
  )
}

function Group({ id, title, empty, children }: { id: string; title: string; empty: string; children: ReactNode[] }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {children.length > 0 ? <ul className="flex flex-col gap-4">{children}</ul> : <p className="text-muted-foreground">{empty}</p>}
    </section>
  )
}

const askForAccess = (
  <>
    not yet public;{' '}
    <a href={href('contact')} className="link">
      ask about access
    </a>
  </>
)

/**
 * Datasets, code and demos. Lists fill in from the data: a dataset or demo gets a link once
 * its url is set, and any paper with a codeUrl appears under Code automatically.
 */
export function ResourcesPage() {
  const code = publications.filter((p) => p.codeUrl)
  return (
    <>
      <PageHeader title="Datasets, code and demos" />
      <PageBody>
        <Group id="datasets" title="Datasets" empty="Datasets will be listed here as they are released.">
          {datasets.map((d) => (
            <Entry key={d.id} title={d.name} description={d.description} paperId={d.relatedPublicationId} url={d.url} actionLabel="Get the dataset" pending={askForAccess} />
          ))}
        </Group>

        <Group id="code" title="Code" empty="Code for our papers will be listed here as it is released.">
          {code.map((p) => (
            <Entry key={p.id} title={p.title.split(':')[0]} paperId={p.id} url={p.codeUrl} actionLabel="Code" pending={null} />
          ))}
        </Group>

        <Group id="demos" title="Demos" empty="Demos will be listed here as they go live.">
          {labMetadata.demos.map((d) => (
            <Entry key={d.id} title={d.title.replace(/ Demo$/, '')} paperId={d.relatedPublicationId} url={d.demoUrl} actionLabel="Open the demo" pending="coming soon" />
          ))}
        </Group>
      </PageBody>
    </>
  )
}
