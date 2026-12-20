import { PageBody, PageHeader } from '@/components/ui/section-heading'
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

function ProjectEntry({ project }: { project: Project }) {
  const related = publications.filter((p) => p.projectId === project.id)
  return (
    <li>
      <p className="font-semibold leading-snug">{project.title}</p>
      <p className="text-muted-foreground">
        {project.agency}. {project.duration}. {ROLE_LABELS[project.role]}.
      </p>
      {project.summary && !isDraftSummary(project.summary) && <p className="mt-1 max-w-3xl">{project.summary}</p>}
      {related.length > 0 && (
        <p className="mt-1 text-[0.95rem]">
          Papers:{' '}
          {related.map((p, i) => (
            <span key={p.id}>
              {i > 0 && '; '}
              <a href={paperHref(p.id)} className="link">
                {p.title.split(':')[0]}
              </a>
            </span>
          ))}
        </p>
      )}
    </li>
  )
}

function ProjectGroup({ id, title, items }: { id: string; title: string; items: readonly Project[] }) {
  if (items.length === 0) return null
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="section-title">
        {title}
      </h2>
      <ul className="flex flex-col gap-5">
        {items.map((project) => (
          <ProjectEntry key={project.id} project={project} />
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
        <ProjectGroup id="ongoing" title="Ongoing projects" items={projects.filter((p) => p.status === 'ongoing')} />
        <ProjectGroup id="completed" title="Completed projects" items={projects.filter((p) => p.status === 'completed')} />

        <section aria-labelledby="collaborators">
          <h2 id="collaborators" className="section-title">
            Collaborators
          </h2>
          <ul className="plain-list">
            {labMetadata.collaborations.map((c) => (
              <li key={c.id}>
                <span className="font-semibold">{c.name}</span>{' '}
                <span className="text-muted-foreground">({c.type === 'industry' ? 'industry' : 'academic'})</span>
                {c.focusAreas && c.focusAreas.length > 0 && (
                  <>
                    : joint work on {c.focusAreas.length > 1 ? `${c.focusAreas.slice(0, -1).join(', ')} and ${c.focusAreas.at(-1)}` : c.focusAreas[0]}.
                  </>
                )}
              </li>
            ))}
          </ul>
        </section>
      </PageBody>
    </>
  )
}
