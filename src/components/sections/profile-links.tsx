import { BookOpen, Globe, Mail } from 'lucide-react'
import type { Person } from '@/data/realmData'
import { cn } from '@/lib/utils'

/** LinkedIn's "in" mark; lucide no longer ships brand icons. */
function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

/** True when a person has at least one link to show. */
export function hasProfileLinks(person: Person): boolean {
  const l = person.links
  return Boolean(l?.email || l?.googleScholar || l?.linkedin || l?.website)
}

/**
 * Email, Google Scholar, LinkedIn and website links for a person, as small icons
 * (the name of each shows as a tooltip). Each appears only when it is set in realmData.
 */
export function ProfileLinks({ person, large = false, className }: { person: Person; large?: boolean; className?: string }) {
  const l = person.links
  const size = large ? 'size-5' : 'size-4'
  const items = [
    l?.email && { href: `mailto:${l.email}`, label: 'Email', aria: `Email ${person.name}`, icon: <Mail className={size} aria-hidden="true" />, external: false },
    l?.googleScholar && { href: l.googleScholar, label: 'Google Scholar', aria: `Google Scholar profile of ${person.name}`, icon: <BookOpen className={size} aria-hidden="true" />, external: true },
    l?.linkedin && { href: l.linkedin, label: 'LinkedIn', aria: `LinkedIn profile of ${person.name}`, icon: <LinkedInIcon className={size} />, external: true },
    l?.website && { href: l.website, label: 'Website', aria: `Website of ${person.name}`, icon: <Globe className={size} aria-hidden="true" />, external: true },
  ].filter((x) => Boolean(x)) as { href: string; label: string; aria: string; icon: React.ReactElement; external: boolean }[]

  if (items.length === 0) return null

  return (
    <span className={cn('inline-flex items-center', large ? 'gap-4' : 'gap-3', className)}>
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          aria-label={item.aria}
          title={item.label}
          className="inline-flex p-0.5 text-link hover:text-navy"
        >
          {item.icon}
        </a>
      ))}
    </span>
  )
}
