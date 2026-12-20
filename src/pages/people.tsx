import { hasProfileLinks, ProfileLinks } from '@/components/sections/profile-links'
import { Avatar } from '@/components/ui/avatar'
import { PageBody, PageHeader } from '@/components/ui/section-heading'
import { people, type Person } from '@/data/realmData'
import { GROUP_LABELS, GROUP_ORDER, principalInvestigator } from '@/lib/realm'

function photoOf(person: Person): string | null {
  return person.isPlaceholderPhoto ? null : person.photoPath
}

/** Moves people without a photo to the end of a group, keeping everyone else's order. */
function withPhotosFirst(group: readonly Person[]): Person[] {
  return [...group.filter((p) => photoOf(p) !== null), ...group.filter((p) => photoOf(p) === null)]
}

function PiSection({ pi }: { pi: Person }) {
  const m = pi.metrics
  return (
    <section aria-labelledby="pi-title">
      <h2 className="section-title">{GROUP_LABELS.PI}</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-[11rem_1fr] md:gap-8">
        <div className="flex flex-col items-start gap-3">
          <Avatar name={pi.name} src={photoOf(pi)} className="size-44 text-4xl" />
          <ProfileLinks person={pi} large />
        </div>
        <div>
          <h3 id="pi-title" className="text-2xl">
            {pi.name}
          </h3>
          <p className="text-muted-foreground">{pi.role}</p>
          {m && (
            <p className="text-sm text-muted-foreground">
              Google Scholar: {m.googleScholarCitations.toLocaleString('en-US')} citations, h-index {m.googleScholarHIndex}
            </p>
          )}
          {pi.bio && <p className="mt-4 max-w-3xl">{pi.bio}</p>}
          {pi.interests && pi.interests.length > 0 && (
            <p className="mt-3">
              <span className="font-semibold">Research interests:</span> {pi.interests.join(', ')}.
            </p>
          )}

          <details className="mt-4">
            <summary className="link cursor-pointer">Experience, awards and service</summary>
            <div className="mt-3 grid grid-cols-1 gap-6 md:grid-cols-2">
              {pi.experience && pi.experience.length > 0 && (
                <div>
                  <h4 className="font-semibold">Experience</h4>
                  <ul className="plain-list mt-1 text-[0.95rem]">
                    {pi.experience.map((e) => (
                      <li key={`${e.period}-${e.organization}`}>
                        {e.role}, {e.organization} <span className="text-muted-foreground">({e.period})</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="flex flex-col gap-5">
                {pi.awards && pi.awards.length > 0 && (
                  <div>
                    <h4 className="font-semibold">Awards</h4>
                    <ul className="plain-list mt-1 text-[0.95rem]">
                      {pi.awards.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {pi.administration && pi.administration.length > 0 && (
                  <div>
                    <h4 className="font-semibold">Service</h4>
                    <ul className="plain-list mt-1 text-[0.95rem]">
                      {pi.administration.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </details>
        </div>
      </div>
    </section>
  )
}

export function PeoplePage() {
  const groups = GROUP_ORDER.filter((g) => g !== 'PI' && people[g].length > 0)

  return (
    <>
      <PageHeader title="People" />
      <PageBody>
        {principalInvestigator && <PiSection pi={principalInvestigator} />}

        {groups.map((group) => (
          <section key={group} aria-labelledby={`group-${group}`}>
            <h2 id={`group-${group}`} className="section-title">
              {GROUP_LABELS[group]}
            </h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5" role="list">
              {withPhotosFirst(people[group]).map((person) => (
                <li key={person.id} className="flex flex-col items-center text-center">
                  <Avatar name={person.name} src={photoOf(person)} className="aspect-square w-full max-w-36 text-3xl" />
                  <p className="mt-2 leading-snug font-semibold">{person.name}</p>
                  <p className="text-sm leading-snug text-muted-foreground">{person.role}</p>
                  {hasProfileLinks(person) && <ProfileLinks person={person} className="mt-1.5" />}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </PageBody>
    </>
  )
}
