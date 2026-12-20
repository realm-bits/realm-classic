import type { ReactNode } from 'react'
import { Band, BlockTitle, PageHeader } from '@/components/ui/section-heading'
import { datasets, labMetadata, publications } from '@/data/realmData'
import { venueShort, yearLabel } from '@/lib/realm'
import { href, paperHref } from '@/lib/router'

const paperById = new Map(publications.map((p) => [p.id, p]))

/** "From <paper title>, venue year", linking to the paper in the list. */
function PaperLink({ id }: { id: string }) {
  const paper = paperById.get(id)
  if (!paper) return null
  return (
    <p className="text-sm text-muted-foreground">
      From{' '}
      <a href={paperHref(paper.id)} className="link">
        {paper.title.split(':')[0]}
      </a>
      , {venueShort(paper)} {yearLabel(paper)}
    </p>
  )
}

type CardProps = { kind: string; title: string; description?: string; paperId?: string; url: string | null; actionLabel: string; pending: ReactNode }

function ResourceCard({ kind, title, description, paperId, url, actionLabel, pending }: CardProps) {
  return (
    <li className="flex">
      <article className="card card-hover flex w-full flex-col gap-2.5 p-5">
        <p className="eyebrow">{kind}</p>
        <h3 className="font-semibold leading-snug">{title}</h3>
        {description && <p className="text-[0.95rem] leading-relaxed text-foreground/85">{description}</p>}
        {paperId && <PaperLink id={paperId} />}
        <div className="mt-auto pt-2 text-sm">
          {url ? (
            <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-outline min-h-9 px-3.5 text-sm">
              {actionLabel} ↗
            </a>
          ) : (
            <span className="text-muted-foreground">{pending}</span>
          )}
        </div>
      </article>
    </li>
  )
}

function Group({ id, title, empty, children, tone }: { id: string; title: string; empty: string; children: ReactNode[]; tone: 'white' | 'grey' }) {
  return (
    <Band tone={tone} labelledBy={id}>
      <BlockTitle id={id}>{title}</BlockTitle>
      {children.length > 0 ? (
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3" role="list">
          {children}
        </ul>
      ) : (
        <p className="rounded-sm border border-dashed bg-white/60 px-5 py-6 text-muted-foreground">{empty}</p>
      )}
    </Band>
  )
}

const askForAccess = (
  <>
    Not yet public.{' '}
    <a href={href('contact')} className="link">
      Ask about access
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
      <PageHeader title="Datasets, code and demos" intro="Data, code and demos released with our papers." />
      <Group id="datasets" title="Datasets" empty="Datasets will be listed here as they are released." tone="grey">
        {datasets.map((d) => (
          <ResourceCard key={d.id} kind="Dataset" title={d.name} description={d.description} paperId={d.relatedPublicationId} url={d.url} actionLabel="Get the dataset" pending={askForAccess} />
        ))}
      </Group>
      <Group id="code" title="Code" empty="Code for our papers will be listed here as it is released." tone="white">
        {code.map((p) => (
          <ResourceCard key={p.id} kind="Code" title={p.title.split(':')[0]} paperId={p.id} url={p.codeUrl} actionLabel="View code" pending={null} />
        ))}
      </Group>
      <Group id="demos" title="Demos" empty="Demos will be listed here as they go live." tone="grey">
        {labMetadata.demos.map((d) => (
          <ResourceCard key={d.id} kind="Demo" title={d.title.replace(/ Demo$/, '')} paperId={d.relatedPublicationId} url={d.demoUrl} actionLabel="Open the demo" pending="Coming soon" />
        ))}
      </Group>
    </>
  )
}
