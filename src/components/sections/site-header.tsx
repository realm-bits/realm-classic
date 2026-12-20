import { useEffect, useState } from 'react'
import { RealmLogo } from '@/components/brand/realm-logo'
import { CONTAINER } from '@/components/ui/section-heading'
import { labMetadata } from '@/data/realmData'
import { href, type Page } from '@/lib/router'
import { cn } from '@/lib/utils'

const navItems = [...labMetadata.navigation.main, ...labMetadata.navigation.more]
const pageOf = (link: string) => link.replace(/^#\//, '') as Page

/** Plain top bar: logo on the left, text links on the right; a Menu button on phones. */
export function SiteHeader({ page }: { page: Page }) {
  const [open, setOpen] = useState(false)

  // Close the phone menu when the page changes.
  useEffect(() => setOpen(false), [page])

  const links = (className: string) =>
    navItems.map((item) => {
      const isActive = page === pageOf(item.href)
      return (
        <li key={item.href}>
          <a
            href={item.href}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              className,
              'underline-offset-[6px] hover:underline',
              isActive ? 'font-semibold text-navy underline decoration-2' : 'text-foreground',
            )}
          >
            {item.label}
          </a>
        </li>
      )
    })

  return (
    <header className="border-b bg-white">
      <div className={cn(CONTAINER, 'flex items-center justify-between gap-6 py-4')}>
        <a href={href('home')} aria-label="REALM, BITS Pilani: home" className="text-navy">
          <RealmLogo label={null} />
        </a>

        <nav aria-label="Main">
          <ul className="hidden items-center gap-6 text-[0.95rem] lg:flex">{links('py-1')}</ul>
          <button
            type="button"
            className="plain-button lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </nav>
      </div>
      <ul id="mobile-nav" hidden={!open} className={cn(CONTAINER, 'flex flex-col border-t pt-2 pb-3 lg:hidden')}>
        {links('flex min-h-11 items-center')}
      </ul>
    </header>
  )
}
