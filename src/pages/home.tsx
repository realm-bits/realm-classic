import { newsByDate } from '@/components/news-list'
import { Avatar } from '@/components/ui/avatar'
import { Band, BlockTitle, CAMPUS_PHOTO, CONTAINER } from '@/components/ui/section-heading'
import { labMetadata, people, projects, publications, researchPillars } from '@/data/realmData'
import { formatPartialDate, inArea, principalInvestigator, venueShort, yearLabel } from '@/lib/realm'
import { href, paperHref } from '@/lib/router'
import { cn } from '@/lib/utils'

const recentPapers = [...publications]
  .filter((p) => p.year !== null)
  .sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || Number(b.featured) - Number(a.featured))
  .slice(0, 4)

// Funders and collaborators by short name, in the order they appear in the data. A
// collaborator already listed as a funder ("BirdEye" / "BirdEye AI Lab") appears once.
const funders = Array.from(new Set(projects.map((p) => p.agency.split(',')[0].trim())))
const firstWord = (s: string) => s.split(/\s+/)[0].toLowerCase()
const partners = [
  ...funders,
  ...labMetadata.collaborations
    .map((c) => c.name.replace(/\s*\(([^)]+)\)$/, ''))
    .filter((name) => !funders.some((f) => firstWord(f) === firstWord(name))),
]

// Current members with photos, for the team strip.
const teamStrip = [...people.PhD, ...people.ResearchAssistants, ...people.Undergraduates].filter((p) => !p.isPlaceholderPhoto && p.photoPath)

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-[center_45%]" style={{ backgroundImage: `url("${CAMPUS_PHOTO}")` }} />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-navy/80 via-navy/45 to-navy/5" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-navy/50 to-transparent" />
      <div className={cn(CONTAINER, 'flex min-h-[min(78svh,44rem)] flex-col justify-center py-20')}>
        <p className="eyebrow mb-5 text-white! drop-shadow">Department of CSIS · BITS Pilani</p>
        <h1 className="max-w-3xl text-4xl leading-[1.25] font-bold sm:text-5xl md:text-6xl md:leading-[1.2]">
          <span className="block-title">Reasoning Engines &amp; Learning Machines</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-[2.1] md:text-xl md:leading-[2.15]">
          <span className="block-text">An AI research group led by Prof. Pratik Narang, working on language, vision, security and trustworthy AI.</span>
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={href('research')} className="btn btn-accent">
            Our research
          </a>
          <a href={href('publications')} className="btn btn-light bg-navy/30 backdrop-blur-sm">
            Publications
          </a>
        </div>
      </div>
    </section>
  )
}

function About() {
  const pi = principalInvestigator
  return (
    <Band labelledBy="home-about">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div>
          <p className="eyebrow mb-1.5">About the group</p>
          <h2 id="home-about" className="section-heading">
            AI research that meets real problems
          </h2>
          {pi && (
            <a href={href('people')} className="mt-8 flex items-center gap-4">
              <Avatar name={pi.name} src={pi.isPlaceholderPhoto ? null : pi.photoPath} className="size-16 rounded-full" />
              <span>
                <span className="block font-semibold text-navy">{pi.name}</span>
                <span className="block text-sm text-muted-foreground">Principal Investigator</span>
              </span>
            </a>
          )}
        </div>
        <div className="flex flex-col gap-4 text-[1.05rem] leading-relaxed text-foreground/90">
          <p>
            REALM is an AI research group in the {labMetadata.department} at {labMetadata.institution}. Our research covers natural
            language processing, computer vision and multimodal learning, security and digital forensics, and reinforcement learning
            and trustworthy AI.
          </p>
          <p>
            We work with government and industry partners on problems in cybersecurity, law enforcement, public safety and customer
            feedback analysis, and publish at venues such as EMNLP, EACL, AAAI and IEEE Transactions.
          </p>
        </div>
      </div>
      <div className="mt-12 border-t pt-8">
        <p className="eyebrow mb-4 text-muted-foreground!">Partners and funders</p>
        <ul className="flex flex-wrap gap-x-8 gap-y-3 text-[0.95rem] font-semibold text-navy/70">
          {partners.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </Band>
  )
}

function ResearchAreas() {
  return (
    <Band tone="grey" labelledBy="home-research">
      <BlockTitle eyebrow="Research" id="home-research" link={{ href: href('research'), label: 'All research areas' }}>
        Four research areas
      </BlockTitle>
      <ul className="grid grid-cols-1 gap-6 md:grid-cols-2" role="list">
        {researchPillars.map((p, i) => {
          const count = publications.filter((pub) => inArea(pub, p.tag)).length
          return (
            <li key={p.id} className="flex">
              <a href={href('research', { area: p.slug })} className="card group flex w-full flex-col overflow-hidden">
                <div className="relative overflow-hidden bg-linear-to-br from-navy to-navy-2 px-6 py-5">
                  <span aria-hidden="true" className="absolute -top-3 right-4 text-7xl font-bold text-white/[0.07]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="relative text-xl font-semibold text-white">{p.title}</h3>
                  <p className="relative mt-1 text-sm text-white/70">{count} papers</p>
                </div>
                <div className="flex flex-1 flex-col gap-4 px-6 py-5">
                  <p className="line-clamp-4 text-[0.95rem] leading-relaxed text-foreground/85">{p.summary}</p>
                  <span className="eyebrow mt-auto inline-flex items-center gap-1.5">
                    Explore the area
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </a>
            </li>
          )
        })}
      </ul>
    </Band>
  )
}

function NewsAndPapers() {
  return (
    <Band>
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <section aria-labelledby="home-news">
          <BlockTitle eyebrow="Updates" id="home-news" link={{ href: href('news'), label: 'All news' }}>
            Latest news
          </BlockTitle>
          <ol className="flex flex-col">
            {newsByDate.slice(0, 5).map((item) => (
              <li key={item.id} className="relative border-l-2 border-border pb-6 pl-5 last:pb-0">
                <span aria-hidden="true" className="absolute top-1.5 -left-[5px] size-2 rounded-full bg-accent" />
                <time dateTime={item.date} className="eyebrow block">
                  {formatPartialDate(item.date)}
                </time>
                <p className="mt-1 font-medium leading-snug text-navy">{item.title}</p>
                {item.link && (
                  <a href={item.link.href} target="_blank" rel="noopener noreferrer" className="link text-sm">
                    {item.link.label}
                  </a>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="home-papers">
          <BlockTitle eyebrow="Publications" id="home-papers" link={{ href: href('publications'), label: 'All publications' }}>
            Recent papers
          </BlockTitle>
          <ul className="flex flex-col gap-4">
            {recentPapers.map((p) => (
              <li key={p.id}>
                <a href={paperHref(p.id)} className="card group flex flex-col gap-1.5 p-5">
                  <span className="text-xs font-semibold tracking-wide text-accent-ink uppercase">
                    {venueShort(p)} {yearLabel(p)}
                  </span>
                  <span className="font-semibold leading-snug text-navy group-hover:underline group-hover:underline-offset-4">{p.title}</span>
                  <span className="line-clamp-1 text-sm text-muted-foreground">{p.authors.join(', ')}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Band>
  )
}

function Team() {
  return (
    <Band tone="grey" labelledBy="home-team">
      <BlockTitle eyebrow="People" id="home-team" link={{ href: href('people'), label: 'Meet the team' }}>
        Our team
      </BlockTitle>
      <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4 lg:flex lg:flex-wrap lg:gap-x-8" role="list">
        {teamStrip.map((p) => (
          <li key={p.id} className="flex flex-col items-center text-center lg:w-32">
            <Avatar name={p.name} src={p.photoPath} className="aspect-square w-full max-w-32 rounded-full border-4 border-white shadow-md" />
            <p className="mt-3 text-sm font-semibold leading-tight text-navy">{p.name}</p>
            <p className="text-xs text-muted-foreground">{p.role}</p>
          </li>
        ))}
      </ul>
    </Band>
  )
}

function WorkWithUs() {
  return (
    <section aria-labelledby="home-contact" className="relative isolate overflow-hidden bg-navy">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-[center_70%] opacity-20 mix-blend-luminosity" style={{ backgroundImage: `url("${CAMPUS_PHOTO}")` }} />
      <div className={cn(CONTAINER, 'flex flex-col items-start gap-6 py-14 md:flex-row md:items-center md:justify-between')}>
        <div>
          <p className="eyebrow text-accent!">Work with us</p>
          <h2 id="home-contact" className="mt-2 text-3xl font-bold text-white">
            Interested in our research?
          </h2>
          <p className="mt-2 max-w-xl text-white/80">We welcome enquiries from prospective students, researchers and partners.</p>
        </div>
        <a href={href('contact')} className="btn btn-accent">
          Contact us
        </a>
      </div>
    </section>
  )
}

export function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <ResearchAreas />
      <NewsAndPapers />
      <Team />
      <WorkWithUs />
    </>
  )
}
