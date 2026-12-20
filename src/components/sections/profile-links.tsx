import { BookOpen, Globe, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Person } from '@/data/realmData'

/** LinkedIn's "in" mark; lucide no longer ships brand icons. */
function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

type LinkItem = { href: string; label: string; ariaLabel: string; icon: React.ReactElement; external: boolean }

/** True when a member card has at least one button to show. */
export function hasProfileLinks(person: Person): boolean {
  const l = person.links
  return Boolean(l?.email || l?.googleScholar || l?.linkedin || l?.website)
}

/**
 * Email, Google Scholar, LinkedIn and website buttons for a person. Each button
 * appears only when that link is set in realmData. `compact` shows icons only
 * (with the label as a tooltip) and adds the email button; `iconSize` sets their size.
 */
export function ProfileLinks({
  person,
  compact = false,
  iconSize = 'icon-sm',
}: {
  person: Person
  compact?: boolean
  iconSize?: 'icon-sm' | 'icon'
}) {
  const l = person.links
  const items = [
    compact &&
      l?.email && {
        href: `mailto:${l.email}`,
        label: 'Email',
        ariaLabel: `Email ${person.name}`,
        icon: <Mail data-icon="inline-start" />,
        external: false,
      },
    l?.googleScholar && {
      href: l.googleScholar,
      label: 'Google Scholar',
      ariaLabel: `Google Scholar profile of ${person.name}`,
      icon: <BookOpen data-icon="inline-start" />,
      external: true,
    },
    l?.linkedin && {
      href: l.linkedin,
      label: 'LinkedIn',
      ariaLabel: `LinkedIn profile of ${person.name}`,
      icon: <LinkedInIcon data-icon="inline-start" />,
      external: true,
    },
    l?.website && {
      href: l.website,
      label: 'Website',
      ariaLabel: `Website of ${person.name}`,
      icon: <Globe data-icon="inline-start" />,
      external: true,
    },
  ].filter((x): x is LinkItem => Boolean(x))

  if (items.length === 0) return null

  return items.map((item) => (
    <Button
      key={item.label}
      variant="outline"
      size={compact ? iconSize : 'sm'}
      className="rounded-full"
      nativeButton={false}
      render={
        <a
          href={item.href}
          {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          aria-label={item.ariaLabel}
          title={compact ? item.label : undefined}
        />
      }
    >
      {item.icon}
      {!compact && item.label}
    </Button>
  ))
}
