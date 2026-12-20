import type { ReactNode } from 'react'
import { assetUrl } from '@/lib/realm'
import { cn } from '@/lib/utils'

/** Width shared by the header, the page bands and the footer. */
export const CONTAINER = 'mx-auto w-full max-w-6xl px-5 md:px-8'

export const CAMPUS_PHOTO = assetUrl('images/bits-pilani-clock-tower.webp')

/**
 * Navy title band at the top of every inner page, with the campus photo faintly
 * behind it (the way university department pages open).
 */
export function PageHeader({ title, intro, eyebrow = 'REALM · BITS Pilani' }: { title: string; intro?: ReactNode; eyebrow?: string }) {
  return (
    <div className="relative isolate overflow-hidden bg-navy text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-cover bg-[center_40%] opacity-25 mix-blend-luminosity"
        style={{ backgroundImage: `url("${CAMPUS_PHOTO}")` }}
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/85 to-navy/40" />
      <div className={cn(CONTAINER, 'py-14 md:py-16')}>
        <p className="eyebrow text-accent!">{eyebrow}</p>
        <h1 className="mt-2 text-4xl font-bold text-white md:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-white/85">{intro}</p>}
      </div>
    </div>
  )
}

/** A full-width band of the page; `tone` picks white or light grey. */
export function Band({ children, tone = 'white', className, id, labelledBy }: { children: ReactNode; tone?: 'white' | 'grey'; className?: string; id?: string; labelledBy?: string }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn(tone === 'grey' ? 'bg-surface' : 'bg-white', className)}>
      <div className={cn(CONTAINER, 'py-14 md:py-16')}>{children}</div>
    </section>
  )
}

/** Page content column on white (pages that are one long band). */
export function PageBody({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn(CONTAINER, 'flex flex-col gap-14 py-12 md:py-14', className)}>{children}</div>
}

/** Eyebrow + heading with the orange bar, and an optional link on the right. */
export function BlockTitle({ eyebrow, children, id, link }: { eyebrow?: string; children: ReactNode; id?: string; link?: { href: string; label: string } }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div>
        {eyebrow && <p className="eyebrow mb-1.5">{eyebrow}</p>}
        <h2 id={id} className="section-heading">
          {children}
        </h2>
      </div>
      {link && (
        <a href={link.href} className="group inline-flex items-center gap-1.5 text-sm font-semibold text-link hover:text-navy">
          {link.label}
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </a>
      )}
    </div>
  )
}
