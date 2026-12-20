import { newsByDate } from '@/components/news-list'
import { BlockTitle, CONTAINER, PageBody } from '@/components/ui/section-heading'
import { labMetadata, publications, researchPillars } from '@/data/realmData'
import { formatPartialDate, venueShort, yearLabel } from '@/lib/realm'
import { href, paperHref } from '@/lib/router'
import { cn } from '@/lib/utils'

const recentPapers = [...publications]
  .filter((p) => p.year !== null)
  .sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || Number(b.featured) - Number(a.featured))
  .slice(0, 5)

/** Navy title band, as on many university lab sites. */
function Banner() {
  return (
    <section className="bg-navy text-white">
      <div className={cn(CONTAINER, 'py-12 md:py-14')}>
        <h1 className="text-3xl leading-tight text-white md:text-[2.6rem]">Reasoning Engines and Learning Machines</h1>
        <p className="mt-2 text-lg text-white/80">
          {labMetadata.department}, {labMetadata.institution}
        </p>
        <p className="mt-6 max-w-3xl text-[1.05rem] leading-relaxed text-white/95">
          REALM is an AI research group led by Prof. Pratik Narang. Our research covers natural language
          processing, computer vision and multimodal learning, security and digital forensics, and
          reinforcement learning and trustworthy AI. We work with government and industry partners on problems
          in cybersecurity, law enforcement, public safety and customer feedback analysis.
        </p>
      </div>
    </section>
  )
}

export function HomePage() {
  return (
    <>
      <Banner />
      <PageBody>
        <section aria-labelledby="home-news">
          <BlockTitle link={{ href: href('news'), label: 'All news' }}>
            <span id="home-news">News</span>
          </BlockTitle>
          <ul className="plain-list">
            {newsByDate.slice(0, 6).map((item) => (
              <li key={item.id}>
                <span className="text-muted-foreground">{formatPartialDate(item.date)}:</span> {item.title}
                {item.link && (
                  <>
                    {' '}
                    <a href={item.link.href} target="_blank" rel="noopener noreferrer" className="link">
                      [{item.link.label}]
                    </a>
                  </>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="home-research">
          <BlockTitle link={{ href: href('research'), label: 'More on our research' }}>
            <span id="home-research">Research areas</span>
          </BlockTitle>
          <dl className="flex flex-col gap-4">
            {researchPillars.map((p) => (
              <div key={p.id}>
                <dt>
                  <a href={href('research', { area: p.slug })} className="link font-semibold">
                    {p.title}
                  </a>
                </dt>
                <dd className="text-foreground/90">{p.summary}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="home-papers">
          <BlockTitle link={{ href: href('publications'), label: 'All publications' }}>
            <span id="home-papers">Recent publications</span>
          </BlockTitle>
          <ul className="plain-list">
            {recentPapers.map((p) => (
              <li key={p.id}>
                <a href={paperHref(p.id)} className="font-semibold hover:underline">
                  {p.title}
                </a>
                <br />
                <span>{p.authors.join(', ')}</span>
                <br />
                <span className="text-muted-foreground italic">
                  {venueShort(p)} {yearLabel(p)}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="home-contact">
          <BlockTitle>
            <span id="home-contact">Working with us</span>
          </BlockTitle>
          <p>
            We welcome enquiries from prospective students, researchers and partners. Please see the{' '}
            <a href={href('contact')} className="link">
              contact page
            </a>{' '}
            or write to{' '}
            <a href={`mailto:${labMetadata.contactEmail}`} className="link">
              {labMetadata.contactEmail}
            </a>
            .
          </p>
        </section>
      </PageBody>
    </>
  )
}
