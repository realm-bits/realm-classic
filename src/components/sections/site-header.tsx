import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { RealmLogo } from '@/components/brand/realm-logo'
import { CONTAINER } from '@/components/ui/section-heading'
import { labMetadata } from '@/data/realmData'
import { href, type Page } from '@/lib/router'
import { cn } from '@/lib/utils'

const navItems = labMetadata.navigation.main
const contactItem = labMetadata.navigation.more[0]
const pageOf = (link: string) => link.replace(/^#\//, '') as Page

/** White top bar that stays at the top: logo, text links, and a Contact us button. */
export function SiteHeader({ page }: { page: Page }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the phone menu when the page changes.
  useEffect(() => setOpen(false), [page])

  return (
    <header className={cn('sticky top-0 z-40 border-b bg-white/95 backdrop-blur-sm transition-shadow', scrolled && 'shadow-[0_4px_18px_-10px_rgb(16_38_74/0.35)]')}>
      <div className={cn(CONTAINER, 'flex items-center justify-between gap-6')}>
        <a href={href('home')} aria-label="REALM, BITS Pilani: home" className="py-3.5 text-navy">
          <RealmLogo label={null} />
        </a>

        <nav aria-label="Main" className="flex items-center gap-3">
          <ul className="hidden items-stretch self-stretch lg:flex">
            {navItems.map((item) => {
              const isActive = page === pageOf(item.href)
              return (
                <li key={item.href} className="flex">
                  <a
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'relative flex items-center px-3.5 py-6 text-[0.95rem] font-medium transition-colors',
                      'after:absolute after:inset-x-3.5 after:bottom-0 after:h-[3px] after:bg-accent-bright after:transition-transform',
                      isActive ? 'text-navy after:scale-x-100' : 'text-foreground/80 after:scale-x-0 hover:text-navy hover:after:scale-x-100',
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
          {contactItem && (
            <a href={contactItem.href} aria-current={page === 'contact' ? 'page' : undefined} className="btn btn-navy ml-2 hidden min-h-10 px-4 text-sm sm:inline-flex">
              {contactItem.label}
            </a>
          )}
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-sm text-navy transition-colors hover:bg-surface lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            title={open ? 'Close menu' : 'Menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </nav>
      </div>
      <ul id="mobile-nav" hidden={!open} className={cn(CONTAINER, 'flex flex-col border-t pt-2 pb-4 lg:hidden')}>
        {[{ label: 'Home', href: href('home') }, ...navItems, ...labMetadata.navigation.more].map((item) => {
          const isActive = page === (pageOf(item.href) || 'home')
          return (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn('flex min-h-11 items-center border-l-[3px] pl-3 font-medium', isActive ? 'border-accent-bright text-navy' : 'border-transparent text-foreground/80')}
              >
                {item.label}
              </a>
            </li>
          )
        })}
      </ul>
    </header>
  )
}
