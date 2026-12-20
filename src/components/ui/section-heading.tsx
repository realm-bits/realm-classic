import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Width shared by the header, the page body and the footer. */
export const CONTAINER = 'mx-auto w-full max-w-5xl px-5 md:px-8'

/** Plain page title at the top of an inner page, with an optional short intro. */
export function PageHeader({ title, intro }: { title: string; intro?: ReactNode }) {
  return (
    <div className={cn(CONTAINER, 'pt-10 pb-2')}>
      <h1 className="text-[2rem] leading-tight">{title}</h1>
      {intro && <p className="mt-3 max-w-3xl text-muted-foreground">{intro}</p>}
    </div>
  )
}

/** Page content column. */
export function PageBody({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn(CONTAINER, 'flex flex-col gap-12 pt-6 pb-16', className)}>{children}</div>
}

/** Heading for a block inside a page, with an optional "see all" link after it. */
export function BlockTitle({ children, link }: { children: ReactNode; link?: { href: string; label: string } }) {
  return (
    <div className="section-title flex flex-wrap items-baseline justify-between gap-x-4">
      <h2>{children}</h2>
      {link && (
        <a href={link.href} className="link font-sans text-sm">
          {link.label}
        </a>
      )}
    </div>
  )
}
