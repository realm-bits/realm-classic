import { ArrowRight } from 'lucide-react'
import { NewsCards } from '@/components/news-list'
import { AutoCarousel } from '@/components/ui/auto-carousel'
import { BlockTitle, CAMPUS_PHOTO, CONTAINER, pillChip, pillPrimary } from '@/components/ui/section-heading'
import { labMetadata, publications, researchPillars, type Publication } from '@/data/realmData'
import { inArea, venueShort, yearLabel } from '@/lib/realm'
import { href, paperHref } from '@/lib/router'
import { cn } from '@/lib/utils'

const recentPapers = [...publications]
  .filter((p) => p.year !== null)
  .sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || Number(b.featured) - Number(a.featured))
  .slice(0, 8)

/** Campus photo under a navy shade, with the 3D site's hero text and buttons on top. */
function Hero() {
  return (
    <section className="relative isolate flex min-h-[min(82svh,46rem)] flex-col overflow-hidden bg-navy">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-[center_45%]" style={{ backgroundImage: `url("${CAMPUS_PHOTO}")` }} />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-navy/90 via-navy/65 to-navy/15" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-navy/50 to-transparent" />
      {/* Phones: the text runs across the whole photo, so darken it evenly. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy/35 md:hidden" />

      <div className={cn(CONTAINER, 'flex flex-1 flex-col justify-center gap-7 py-20')}>
        <p className="text-sm text-white/80">
          {labMetadata.department}, {labMetadata.institution}
        </p>
        <h1 className="max-w-4xl text-5xl leading-[1.02] font-semibold tracking-[-0.04em] text-balance text-white! drop-shadow-[0_2px_12px_rgb(16_38_74/0.55)] sm:text-6xl md:text-7xl">
          Reasoning Engines <span className="text-accent-bright">&amp;</span> Learning Machines
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-pretty text-white/90 drop-shadow-[0_1px_8px_rgb(16_38_74/0.6)]">
          REALM is an AI research group led by Prof. Pratik Narang. Our research covers natural
          language processing, computer vision and multimodal learning, security and digital forensics,
          and reinforcement learning and trustworthy AI. We work with government and industry partners
          on problems in cybersecurity, law enforcement, public safety and customer feedback analysis.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={href('publications')}
            className="group inline-flex h-11 items-center gap-3 self-start rounded-full bg-white pr-1.5 pl-5 text-sm font-medium text-navy transition-colors hover:bg-white/90 active:translate-y-px"
          >
            Publications
            <span className="inline-flex size-8 items-center justify-center rounded-full bg-navy text-white transition-transform group-hover:translate-x-0.5">
              <ArrowRight className="size-4" aria-hidden="true" />
            </span>
          </a>
          <a
            href={href('research')}
            className="inline-flex h-11 items-center self-start rounded-full border border-white/50 bg-navy/30 px-5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/10"
          >
            Research areas
          </a>
        </div>
      </div>
    </section>
  )
}

function rankLabel(p: Publication): string | null {
  if (p.coreRank) return `CORE ${p.coreRank}`
  if (p.quartile) return p.quartile
  return null
}

/** Research areas on a navy band with the campus photo faintly behind it. */
function ResearchBand() {
  return (
    <section aria-labelledby="home-research" className="relative isolate overflow-hidden bg-navy py-16 md:py-20">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-cover bg-[center_65%] opacity-25 mix-blend-luminosity"
        style={{ backgroundImage: `url("${CAMPUS_PHOTO}")` }}
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-navy/55 via-navy/80 to-navy" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_88%_0%,rgb(232_134_44/0.22),transparent_55%)]" />

      <div className={cn(CONTAINER, 'flex flex-col gap-8')}>
        <BlockTitle tone="dark" link={{ href: href('research'), label: 'More on our research' }}>
          <span id="home-research">Research areas</span>
        </BlockTitle>
        <AutoCarousel
          label="Research areas"
          tone="dark"
          interval={5000}
          itemClassName="basis-[88%] sm:basis-[calc(50%-0.625rem)] lg:basis-[calc((100%-2.5rem)/3)]"
        >
          {researchPillars.map((p, i) => (
            <article
              key={p.id}
              className="group relative flex w-full flex-col gap-3 rounded-2xl border border-navy/[0.07] border-t-[3px] border-t-accent-bright bg-white p-6 shadow-[0_16px_36px_-24px_rgb(0_0_0/0.6)] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="eyebrow">Area {i + 1}</p>
                <span className="shrink-0 rounded-full bg-navy/[0.06] px-2 py-0.5 text-[11px] font-semibold text-navy">
                  {publications.filter((pub) => inArea(pub, p.tag)).length} papers
                </span>
              </div>
              <h3 className="text-[1.05rem] leading-snug font-semibold text-navy">
                <a
                  href={href('research', { area: p.slug })}
                  className="outline-none after:absolute after:inset-0 after:rounded-2xl group-hover:underline group-hover:underline-offset-4 focus-visible:after:ring-3 focus-visible:after:ring-white/50"
                >
                  {p.title}
                </a>
              </h3>
              <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
              <p className="mt-auto pt-2 text-xs font-medium text-navy/70">{p.legacyThemes.slice(0, 3).join(' · ')}</p>
            </article>
          ))}
        </AutoCarousel>
      </div>
    </section>
  )
}

/** Recent papers on a soft blue-grey band with a warm glow in one corner. */
function PapersBand() {
  return (
    <section
      aria-labelledby="home-papers"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#e8eef7_0%,#f6f8fb_100%)] py-16 md:py-20"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_8%_0%,rgb(232_134_44/0.12),transparent_45%),radial-gradient(ellipse_at_100%_100%,rgb(16_38_74/0.10),transparent_55%)]"
      />
      <div className={cn(CONTAINER, 'flex flex-col gap-8')}>
        <BlockTitle link={{ href: href('publications'), label: 'All publications' }}>
          <span id="home-papers">Recent papers</span>
        </BlockTitle>
        <AutoCarousel
          label="Recent papers"
          interval={4000}
          itemClassName="basis-[88%] sm:basis-[calc(50%-0.625rem)] lg:basis-[calc((100%-2.5rem)/3)]"
        >
          {recentPapers.map((p) => {
            const rank = rankLabel(p)
            return (
              <article
                key={p.id}
                className="group relative flex w-full flex-col gap-3 rounded-2xl border border-navy/[0.07] border-t-[3px] border-t-accent-bright bg-white p-6 shadow-[0_16px_36px_-24px_rgb(16_38_74/0.5)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="eyebrow">
                    {venueShort(p)} · {yearLabel(p)}
                  </p>
                  {rank && <span className="shrink-0 rounded-full bg-navy/[0.06] px-2 py-0.5 text-[11px] font-semibold text-navy">{rank}</span>}
                </div>
                <h3 className="line-clamp-4 text-[1.05rem] leading-snug font-semibold text-navy">
                  <a href={paperHref(p.id)} className="outline-none after:absolute after:inset-0 after:rounded-2xl group-hover:underline group-hover:underline-offset-4 focus-visible:after:ring-3 focus-visible:after:ring-ring/60">
                    {p.title}
                  </a>
                </h3>
                <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{p.authors.join(', ')}</p>
                {p.pillarTag && <p className="mt-auto pt-2 text-xs font-medium text-navy/70">{p.pillarTag}</p>}
              </article>
            )
          })}
        </AutoCarousel>
      </div>
    </section>
  )
}

export function HomePage() {
  return (
    <>
      <Hero />
      <div className={cn(CONTAINER, 'pt-16 pb-16 md:pt-20 md:pb-20')}>
        <section aria-labelledby="home-news" className="flex flex-col gap-6">
          <BlockTitle link={{ href: href('news'), label: 'All news' }}>
            <span id="home-news">Latest news</span>
          </BlockTitle>
          <NewsCards limit={3} />
        </section>

      </div>

      <ResearchBand />
      <PapersBand />

      <div className={cn(CONTAINER, 'py-16 md:py-20')}>
        <section className="flex flex-col items-start gap-4 rounded-2xl border bg-card p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-medium">Want to work with us?</h2>
            <p className="text-muted-foreground">Get in touch about our research or working together.</p>
          </div>
          <a href={href('contact')} className={pillPrimary}>
            Contact us
            <span className={pillChip}>
              <ArrowRight className="size-4" aria-hidden="true" />
            </span>
          </a>
        </section>
      </div>
    </>
  )
}
