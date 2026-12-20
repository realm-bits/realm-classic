import { Band, BlockTitle, PageHeader } from '@/components/ui/section-heading'
import { labMetadata, projects, publications, type Project } from '@/data/realmData'
import { paperHref } from '@/lib/router'

/** Project summaries still marked as drafts are not shown publicly. */
function isDraftSummary(summary: string): boolean {
  return /draft placeholder/i.test(summary)
}

const ROLE_LABELS: Record<Project['role'], string> = {
  PI: 'Prof. Narang as principal investigator',
  'Co-PI': 'Prof. Narang as co-investigator',
}

function ProjectCard({ project }: { project: Project }) {
  const related = publications.filter((p) => p.projectId === project.id)
  return (
    <li className="flex">
      <article className="card card-hover flex w-full flex-col border-t-[3px] border-t-navy p-6">
        <p className="eyebrow">{project.agency.split(',')[0]}</p>
        <h3 className="mt-2 text-lg font-semibold leading-snug">{project.title}</h3>
        <dl className="mt-3 grid grid-cols-[5.5rem_1fr] gap-x-3 gap-y-1 text-sm">
          <dt className="text-muted-foreground">Funded by</dt>
          <dd>{project.agency}</dd>
          <dt className="text-muted-foreground">Duration</dt>
          <dd>{project.duration}</dd>
          <dt className="text-muted-foreground">Role</dt>
          <dd>{ROLE_LABELS[project.role]}</dd>
        </dl>
        {project.summary && !isDraftSummary(project.summary) && <p className="mt-4 text-[0.95rem] leading-relaxed text-foreground/85">{project.summary}</p>}
        {related.length > 0 && (
          <div className="mt-auto pt-5">
            <div className="border-t pt-4">
              <h4 className="eyebrow text-muted-foreground!">Papers from this project</h4>
              <ul className="mt-2 flex flex-col gap-1.5 text-sm">
                {related.map((p) => (
                  <li key={p.id}>
                    <a href={paperHref(p.id)} className="link">
                      {p.title.split(':')[0]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </article>
    </li>
  )
}

function ProjectGroup({ id, eyebrow, title, items, tone }: { id: string; eyebrow: string; title: string; items: readonly Project[]; tone: 'white' | 'grey' }) {
  if (items.length === 0) return null
  return (
    <Band tone={tone} labelledBy={id}>
      <BlockTitle eyebrow={eyebrow} id={id}>
        {title}
      </BlockTitle>
      <ul className="grid grid-cols-1 gap-6 md:grid-cols-2" role="list">
        {items.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </ul>
    </Band>
  )
}

export function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects" intro="Sponsored research with government agencies and industry, and the collaborators we work with." />
      <ProjectGroup id="ongoing" eyebrow="Current" title="Ongoing projects" items={projects.filter((p) => p.status === 'ongoing')} tone="grey" />
      <ProjectGroup id="completed" eyebrow="Past" title="Completed projects" items={projects.filter((p) => p.status === 'completed')} tone="white" />

      <Band tone="grey" labelledBy="collaborators">
        <BlockTitle eyebrow="Partners" id="collaborators">
          Collaborators
        </BlockTitle>
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {labMetadata.collaborations.map((c) => (
            <li key={c.id} className="card p-5">
              <p className="font-semibold text-navy">{c.name}</p>
              <p className="eyebrow mt-1 text-muted-foreground!">{c.type === 'industry' ? 'Industry' : 'Academic'}</p>
              {c.focusAreas && c.focusAreas.length > 0 && (
                <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                  Joint work on {c.focusAreas.length > 1 ? `${c.focusAreas.slice(0, -1).join(', ')} and ${c.focusAreas.at(-1)}` : c.focusAreas[0]}.
                </p>
              )}
            </li>
          ))}
        </ul>
      </Band>
    </>
  )
}
