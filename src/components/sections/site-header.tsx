import { useEffect, useRef, useState } from 'react'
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
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the phone menu when the page changes.
  useEffect(() => setOpen(false), [page])

  // While the phone menu is open: Escape closes it, the page behind does not scroll, and
  // focus moves into the panel (and back to the menu button when it closes).
  // A tap on the shaded page outside the panel closes it too.
  const wasOpen = useRef(false)
  useEffect(() => {
    if (!open) {
      if (wasOpen.current) toggleRef.current?.focus({ preventScroll: true })
      wasOpen.current = false
      return
    }
    wasOpen.current = true
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    const root = document.documentElement
    const prevOverflow = root.style.overflow
    root.style.overflow = 'hidden'
    closeRef.current?.focus({ preventScroll: true })
    return () => {
      document.removeEventListener('keydown', onKey)
      root.style.overflow = prevOverflow
    }
  }, [open])

  return (
    <>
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
              ref={toggleRef}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label="Open menu"
              title="Menu"
              onClick={() => setOpen(true)}
            >
              <Menu className="size-6" aria-hidden="true" />
            </button>
          </nav>
        </div>
      </header>

      {/* Phone menu: a panel that slides in from the right over the page. */}
      <div className={cn('fixed inset-0 z-50 lg:hidden', !open && 'pointer-events-none')} inert={!open || undefined}>
        <div
          aria-hidden="true"
          className={cn('absolute inset-0 bg-navy/45 transition-opacity duration-300 motion-reduce:transition-none', open ? 'opacity-100' : 'opacity-0')}
          onClick={() => setOpen(false)}
        />
        <div
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={cn(
            'absolute inset-y-0 right-0 flex w-[min(20rem,85vw)] flex-col bg-white shadow-[-12px_0_40px_-12px_rgb(16_38_74/0.45)] transition-transform duration-300 ease-out motion-reduce:transition-none',
            open ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          <div className="flex h-[4.5rem] items-center justify-between border-b px-5">
            <p className="eyebrow">Menu</p>
            <button
              ref={closeRef}
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-sm text-navy transition-colors hover:bg-surface"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>
          <ul className="flex flex-col overflow-y-auto py-3">
            {[{ label: 'Home', href: href('home') }, ...navItems, ...labMetadata.navigation.more].map((item) => {
              const isActive = page === (pageOf(item.href) || 'home')
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'flex min-h-12 items-center border-l-[3px] px-5 text-[1.05rem] font-medium transition-colors',
                      isActive ? 'border-accent-bright bg-surface text-navy' : 'border-transparent text-foreground/80 hover:bg-surface hover:text-navy',
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
          <p className="mt-auto border-t px-5 py-5 text-sm text-muted-foreground">
            {labMetadata.department}, {labMetadata.institution}
          </p>
        </div>
      </div>
    </>
  )
}
