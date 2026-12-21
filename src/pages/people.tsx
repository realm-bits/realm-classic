import { Award, ChevronDown } from 'lucide-react'
import { hasProfileLinks, ProfileLinks } from '@/components/sections/profile-links'
import { Avatar } from '@/components/ui/avatar'
import { BlockTitle, PageBody, PageHeader } from '@/components/ui/section-heading'
import { people, type Person } from '@/data/realmData'
import { GROUP_LABELS, GROUP_ORDER, principalInvestigator } from '@/lib/realm'

function photoOf(person: Person): string | null {
  return person.isPlaceholderPhoto ? null : person.photoPath
}

/** Moves people without a photo to the end of a group, keeping everyone else's order. */
function withPhotosFirst(group: readonly Person[]): Person[] {
  return [...group.filter((p) => photoOf(p) !== null), ...group.filter((p) => photoOf(p) === null)]
}

function PiCard({ pi }: { pi: Person }) {
  const m = pi.metrics
  return (
    <article className="grid grid-cols-1 gap-8 rounded-2xl border bg-card p-6 md:grid-cols-[auto_1fr] md:p-8">
      <div className="flex flex-col items-center gap-4 self-start">
        <Avatar name={pi.name} src={photoOf(pi)} className="size-32 text-3xl md:size-40" />
        <div className="flex gap-2">
          <ProfileLinks person={pi} compact iconSize="icon" />
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <p className="text-sm text-accent">{GROUP_LABELS.PI}</p>
          <h2 className="text-3xl font-medium leading-tight tracking-tight">{pi.name}</h2>
          <p className="text-muted-foreground">{pi.role}</p>
          {m && (
            <p className="text-sm text-muted-foreground">
              Google Scholar: {m.googleScholarCitations.toLocaleString('en-US')} citations, h-index {m.googleScholarHIndex}
            </p>
          )}
        </div>
        {pi.bio && <p className="max-w-prose leading-relaxed text-foreground/90 text-pretty">{pi.bio}</p>}
        {pi.interests && pi.interests.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label="Research interests">
            {pi.interests.map((interest) => (
              <li key={interest} className="rounded-full border px-3 py-1 text-sm text-foreground/85">
                {interest}
              </li>
            ))}
          </ul>
        )}

        <details className="group/details rounded-2xl border bg-background">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/60 [&::-webkit-details-marker]:hidden">
            Experience, awards and service
            <ChevronDown className="size-4 transition-transform group-open/details:rotate-180" aria-hidden="true" />
          </summary>
          <div className="grid grid-cols-1 gap-6 border-t px-4 py-5 md:grid-cols-2">
            {pi.experience && pi.experience.length > 0 && (
              <div className="flex flex-col gap-3">
                <h3 className="text-sm font-medium text-muted-foreground">Experience</h3>
                <ol className="flex flex-col gap-3 border-l pl-4">
                  {pi.experience.map((e) => (
                    <li key={`${e.period}-${e.organization}`} className="flex flex-col text-sm">
                      <span className="text-muted-foreground">{e.period}</span>
                      <span>
                        {e.role}, {e.organization}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            <div className="flex flex-col gap-6">
              {pi.awards && pi.awards.length > 0 && (
                <div className="flex flex-col gap-3">
                  <h3 className="text-sm font-medium text-muted-foreground">Awards</h3>
                  <ul className="flex flex-col gap-2">
                    {pi.awards.map((a) => (
                      <li key={a} className="flex gap-2 text-sm leading-snug">
                        <Award className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {pi.administration && pi.administration.length > 0 && (
                <div className="flex flex-col gap-3">
                  <h3 className="text-sm font-medium text-muted-foreground">Service</h3>
                  <ul className="flex flex-col gap-1.5">
                    {pi.administration.map((a) => (
                      <li key={a} className="text-sm leading-snug text-foreground/85">
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </details>
      </div>
    </article>
  )
}

/** Roles that only repeat the group heading above the card, so the card leaves them out. */
const GROUP_ROLES: ReadonlySet<string> = new Set(['PhD Student', 'Research Assistant', 'Student Researcher', "Master's Student", 'Alumni'])

export function PeoplePage() {
  const groups = GROUP_ORDER.filter((g) => g !== 'PI' && people[g].length > 0)

  return (
    <>
      <PageHeader title="People" />
      <PageBody>
        {principalInvestigator && <PiCard pi={principalInvestigator} />}

        {groups.map((group) => (
          <section key={group} aria-labelledby={`group-${group}`} className="flex flex-col gap-6">
            <BlockTitle>
              <span id={`group-${group}`}>{GROUP_LABELS[group]}</span>
            </BlockTitle>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3" role="list">
              {withPhotosFirst(people[group]).map((person) => (
                <li key={person.id} className="flex items-center gap-4 rounded-2xl border bg-card p-4">
                  <Avatar name={person.name} src={photoOf(person)} className="size-16 text-lg" />
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <p className="text-lg font-medium leading-tight">{person.name}</p>
                    {!GROUP_ROLES.has(person.role) && <p className="text-sm text-muted-foreground">{person.role}</p>}
                    {hasProfileLinks(person) && (
                      <div className="mt-1.5 flex gap-1.5">
                        <ProfileLinks person={person} compact />
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </PageBody>
    </>
  )
}
