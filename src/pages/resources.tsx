import type { ReactNode } from 'react'
import { ArrowUpRight, Code2, Database, MonitorPlay } from 'lucide-react'
import { BlockTitle, PageBody, PageHeader } from '@/components/ui/section-heading'
import { datasets, labMetadata, publications } from '@/data/realmData'
import { venueShort, yearLabel } from '@/lib/realm'
import { href, paperHref } from '@/lib/router'

const paperById = new Map(publications.map((p) => [p.id, p]))

/** "Title: subtitle" → "Title", plus venue and year, linking to the paper in the list. */
function PaperLink({ id }: { id: string }) {
  const paper = paperById.get(id)
  if (!paper) return null
  return (
    <p className="text-sm text-muted-foreground">
      From{' '}
      <a href={paperHref(paper.id)} className="text-foreground/90 underline-offset-4 hover:underline">
        {paper.title.split(':')[0]}
      </a>
      , {venueShort(paper)} {yearLabel(paper)}
    </p>
  )
}

type CardProps = {
  icon: ReactNode
  title: string
  description?: string
  paperId?: string
  url: string | null
  actionLabel: string
  pending: ReactNode
}

function ResourceCard({ icon, title, description, paperId, url, actionLabel, pending }: CardProps) {
  return (
    <li className="flex">
      <article className="flex w-full flex-col gap-3 rounded-2xl border bg-card p-5">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 text-accent" aria-hidden="true">
            {icon}
          </span>
          <h3 className="leading-snug font-medium text-pretty">{title}</h3>
        </div>
        {description && <p className="text-sm leading-relaxed text-foreground/85">{description}</p>}
        {paperId && <PaperLink id={paperId} />}
        <div className="mt-auto pt-1 text-sm">
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-full border px-3 transition-colors hover:border-foreground/40"
            >
              {actionLabel}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="text-muted-foreground">{pending}</span>
          )}
        </div>
      </article>
    </li>
  )
}

function Group({ id, title, empty, children }: { id: string; title: string; empty: string; children: ReactNode[] }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-6">
      <BlockTitle>
        <span id={id}>{title}</span>
      </BlockTitle>
      {children.length > 0 ? (
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3" role="list">
          {children}
        </ul>
      ) : (
        <p className="rounded-2xl border border-dashed px-5 py-8 text-sm text-muted-foreground">{empty}</p>
      )}
    </section>
  )
}

const askForAccess = (
  <>
    Not yet public.{' '}
    <a href={href('contact')} className="text-foreground/90 underline-offset-4 hover:underline">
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
      <PageHeader title="Datasets, code and demos" />
      <PageBody>
        <Group id="datasets" title="Datasets" empty="Datasets will be listed here as they are released.">
          {datasets.map((d) => (
            <ResourceCard
              key={d.id}
              icon={<Database className="size-4" />}
              title={d.name}
              description={d.description}
              paperId={d.relatedPublicationId}
              url={d.url}
              actionLabel="Get the dataset"
              pending={askForAccess}
            />
          ))}
        </Group>

        <Group id="code" title="Code" empty="Code for our papers will be listed here as it is released.">
          {code.map((p) => (
            <ResourceCard
              key={p.id}
              icon={<Code2 className="size-4" />}
              title={p.title.split(':')[0]}
              paperId={p.id}
              url={p.codeUrl}
              actionLabel="View code"
              pending={null}
            />
          ))}
        </Group>

        <Group id="demos" title="Demos" empty="Demos will be listed here as they go live.">
          {labMetadata.demos.map((d) => (
            <ResourceCard
              key={d.id}
              icon={<MonitorPlay className="size-4" />}
              title={d.title.replace(/ Demo$/, '')}
              paperId={d.relatedPublicationId}
              url={d.demoUrl}
              actionLabel="Open the demo"
              pending="Coming soon"
            />
          ))}
        </Group>
      </PageBody>
    </>
  )
}
