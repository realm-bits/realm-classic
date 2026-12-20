import type { Application, ResearchPillarTag } from '@/data/realmData'
import { cn } from '@/lib/utils'

type TagChipsProps = {
  /** Absent for papers outside the four areas. */
  area?: ResearchPillarTag
  secondArea?: ResearchPillarTag
  applications?: readonly Application[]
  className?: string
}

/** Research areas (dotted) followed by application domains (filled), on one wrapping row. */
export function TagChips({ area, secondArea, applications = [], className }: TagChipsProps) {
  return (
    <ul className={cn('flex flex-wrap items-center gap-1.5', className)} aria-label="Research areas and applications">
      {area && (
        <li className="inline-flex items-center gap-1.5 rounded-full border border-accent/45 px-2.5 py-0.5 text-xs text-foreground/90">
          <span className="size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          <span className="sr-only">Area: </span>
          {area}
        </li>
      )}
      {secondArea && (
        <li className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 px-2.5 py-0.5 text-xs text-foreground/80">
          <span className="size-1.5 shrink-0 rounded-full border border-accent" aria-hidden="true" />
          <span className="sr-only">Also in: </span>
          {secondArea}
        </li>
      )}
      {applications.map((a) => (
        <li key={a} className="rounded-full bg-foreground/[0.07] px-2.5 py-0.5 text-xs text-foreground/80">
          <span className="sr-only">Application: </span>
          {a}
        </li>
      ))}
    </ul>
  )
}
