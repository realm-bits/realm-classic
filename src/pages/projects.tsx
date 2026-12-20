import { Building2, CalendarRange, UserRound } from 'lucide-react'
import { BlockTitle, PageBody, PageHeader } from '@/components/ui/section-heading'
import { TagChips } from '@/components/ui/tag-chips'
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
      <article className="flex w-full flex-col gap-4 rounded-2xl border bg-card p-6">
        <h3 className="text-lg font-medium leading-snug text-pretty">{project.title}</h3>
        {project.summary && !isDraftSummary(project.summary) && (
          <p className="text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
        )}
        <dl className="flex flex-col gap-2 text-sm">
          <div className="flex items-start gap-2">
            <dt className="sr-only">Funded by</dt>
            <Building2 className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <dd>{project.agency}</dd>
          </div>
          <div className="flex items-start gap-2">
            <dt className="sr-only">Duration</dt>
            <CalendarRange className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <dd className="text-muted-foreground">{project.duration}</dd>
          </div>
          <div className="flex items-start gap-2">
            <dt className="sr-only">Role</dt>
            <UserRound className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <dd className="text-muted-foreground">{ROLE_LABELS[project.role]}</dd>
          </div>
        </dl>
        <TagChips area={project.pillarTag} secondArea={project.secondaryPillarTag} applications={project.applications} />
        {related.length > 0 && (
          <div className="mt-auto flex flex-col gap-2 border-t pt-4">
            <h4 className="text-sm text-muted-foreground">Papers from this project</h4>
            <ul className="flex flex-col gap-1.5">
              {related.map((p) => (
                <li key={p.id} className="text-sm leading-snug">
                  <a href={paperHref(p.id)} className="hover:underline hover:underline-offset-4">
                    {p.title.split(':')[0]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>
    </li>
  )
}

function ProjectGroup({ id, title, items }: { id: string; title: string; items: readonly Project[] }) {
  if (items.length === 0) return null
  return (
    <section aria-labelledby={id} className="flex flex-col gap-6">
      <BlockTitle>
        <span id={id}>{title}</span>
      </BlockTitle>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" role="list">
        {items.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </ul>
    </section>
  )
}

export function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects" />
      <PageBody>
        <ProjectGroup id="ongoing" title="Ongoing" items={projects.filter((p) => p.status === 'ongoing')} />
        <ProjectGroup id="completed" title="Completed" items={projects.filter((p) => p.status === 'completed')} />

        <section aria-labelledby="collaborators" className="flex flex-col gap-6">
          <BlockTitle>
            <span id="collaborators">Collaborators</span>
          </BlockTitle>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3" role="list">
            {labMetadata.collaborations.map((c) => (
              <li key={c.id} className="flex flex-col gap-1.5 rounded-2xl border bg-card p-5">
                <span className="font-medium">{c.name}</span>
                <span className="text-sm text-muted-foreground">{c.type === 'industry' ? 'Industry' : 'Academic'}</span>
                {c.focusAreas && c.focusAreas.length > 0 && (
                  <span className="text-sm leading-relaxed text-muted-foreground">
                    Joint work on {c.focusAreas.slice(0, -1).join(', ')} and {c.focusAreas.at(-1)}.
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      </PageBody>
    </>
  )
}
