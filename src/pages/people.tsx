import { hasProfileLinks, ProfileLinks } from '@/components/sections/profile-links'
import { Avatar } from '@/components/ui/avatar'
import { Band, PageHeader } from '@/components/ui/section-heading'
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
    <article aria-labelledby="pi-title" className="card grid grid-cols-1 overflow-hidden md:grid-cols-[17rem_1fr]">
      <div className="flex flex-col items-center gap-5 bg-linear-to-b from-navy to-navy-2 p-8">
        <Avatar name={pi.name} src={photoOf(pi)} className="size-48 rounded-full border-4 border-white/90 text-5xl shadow-lg" />
        <ProfileLinks person={pi} large className="text-white [&_a]:text-white/85 [&_a:hover]:text-white" />
      </div>
      <div className="p-7 md:p-9">
        <p className="eyebrow">{GROUP_LABELS.PI}</p>
        <h2 id="pi-title" className="mt-1 text-3xl font-bold">
          {pi.name}
        </h2>
        <p className="mt-1 text-muted-foreground">{pi.role}</p>
        {m && (
          <p className="mt-3 inline-flex flex-wrap gap-x-5 gap-y-1 border-y py-2 text-sm text-muted-foreground">
            <span>
              <span className="font-semibold text-navy">{m.googleScholarCitations.toLocaleString('en-US')}</span> citations
            </span>
            <span>
              <span className="font-semibold text-navy">{m.googleScholarHIndex}</span> h-index
            </span>
            <span>Google Scholar</span>
          </p>
        )}
        {pi.bio && <p className="mt-4 max-w-3xl leading-relaxed">{pi.bio}</p>}
        {pi.interests && pi.interests.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Research interests">
            {pi.interests.map((interest) => (
              <li key={interest} className="rounded-sm bg-surface px-2.5 py-1 text-sm font-medium text-navy">
                {interest}
              </li>
            ))}
          </ul>
        )}

        <details className="group mt-6 border-t pt-4">
          <summary className="flex cursor-pointer list-none items-center gap-2 font-semibold text-navy [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true" className="text-accent transition-transform group-open:rotate-90">
              ▸
            </span>
            Experience, awards and service
          </summary>
          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
            {pi.experience && pi.experience.length > 0 && (
              <div>
                <h3 className="eyebrow">Experience</h3>
                <ol className="mt-2 flex flex-col gap-2.5 border-l-2 pl-4">
                  {pi.experience.map((e) => (
                    <li key={`${e.period}-${e.organization}`} className="text-[0.95rem] leading-snug">
                      <span className="block text-sm text-muted-foreground">{e.period}</span>
                      {e.role}, {e.organization}
                    </li>
                  ))}
                </ol>
              </div>
            )}
            <div className="flex flex-col gap-5">
              {pi.awards && pi.awards.length > 0 && (
                <div>
                  <h3 className="eyebrow">Awards</h3>
                  <ul className="plain-list mt-2 text-[0.95rem]">
                    {pi.awards.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
              )}
              {pi.administration && pi.administration.length > 0 && (
                <div>
                  <h3 className="eyebrow">Service</h3>
                  <ul className="plain-list mt-2 text-[0.95rem]">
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
    </article>
  )
}

export function PeoplePage() {
  const groups = GROUP_ORDER.filter((g) => g !== 'PI' && people[g].length > 0)

  return (
    <>
      <PageHeader title="People" intro="The faculty, students and researchers of REALM, and the alumni who worked with us." />
      <Band tone="grey">
        <div className="flex flex-col gap-14">
          {principalInvestigator && <PiSection pi={principalInvestigator} />}

          {groups.map((group) => (
            <section key={group} aria-labelledby={`group-${group}`}>
              <h2 id={`group-${group}`} className="rule-heading mb-6">
                {GROUP_LABELS[group]}
              </h2>
              <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" role="list">
                {withPhotosFirst(people[group]).map((person) => (
                  <li key={person.id} className="card card-hover flex flex-col overflow-hidden">
                    <Avatar name={person.name} src={photoOf(person)} className="aspect-square w-full border-0 border-b text-4xl" />
                    <div className="flex flex-1 flex-col p-3.5">
                      <p className="font-semibold leading-snug text-navy">{person.name}</p>
                      <p className="text-sm leading-snug text-muted-foreground">{person.role}</p>
                      {hasProfileLinks(person) && <ProfileLinks person={person} className="mt-auto pt-2.5" />}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Band>
    </>
  )
}
