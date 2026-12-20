import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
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
        <p className="eyebrow text-accent-bright!">{eyebrow}</p>
        <h1 className="mt-2 text-4xl font-bold text-white md:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-white/85">{intro}</p>}
      </div>
    </div>
  )
}

/** Page body: everything below the header sits on the light page background. */
export function PageBody({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('bg-background', className)}>
      <div className={cn(CONTAINER, 'flex flex-col gap-16 pt-12 pb-24 md:gap-20 md:pt-14')}>{children}</div>
    </div>
  )
}

/** Heading for a block inside a page, with an optional "see all" link on the right. */
export function BlockTitle({
  children,
  link,
  tone = 'light',
}: {
  children: ReactNode
  link?: { href: string; label: string }
  tone?: 'light' | 'dark'
}) {
  const dark = tone === 'dark'
  return (
    <div className={cn('flex flex-wrap items-end justify-between gap-3 border-b pb-4', dark && 'border-white/15')}>
      <h2 className={cn('text-2xl font-semibold tracking-tight md:text-3xl', dark && 'text-white!')}>{children}</h2>
      {link && (
        <a
          href={link.href}
          className={cn(
            'group inline-flex items-center gap-1.5 text-sm font-medium hover:underline hover:underline-offset-4',
            dark ? 'text-accent-bright' : 'text-accent',
          )}
        >
          {link.label}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </a>
      )}
    </div>
  )
}

/** Pill buttons. */
export const pillPrimary =
  'group inline-flex h-11 items-center gap-3 rounded-full bg-primary pr-1.5 pl-5 text-sm font-medium text-primary-foreground outline-none transition-[background-color,transform] duration-200 hover:bg-navy-2 focus-visible:ring-3 focus-visible:ring-ring/60 active:translate-y-px'

export const pillChip =
  'inline-flex size-8 items-center justify-center rounded-full bg-primary-foreground text-primary transition-transform duration-200 group-hover:translate-x-0.5'

export const pillOutline =
  'inline-flex h-11 items-center gap-2 rounded-full border border-border bg-white px-5 text-sm font-medium text-foreground outline-none transition-colors duration-200 hover:border-foreground/40 focus-visible:ring-3 focus-visible:ring-ring/60 active:translate-y-px'
