import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * A row of cards that moves along by itself, one card at a time, and wraps back to the
 * start. It stops while the mouse is over it, while a card has keyboard focus, after the
 * visitor touches it, while the tab is hidden, and when the visitor has asked for reduced
 * motion. The pause button stops it for good. Visitors can also swipe or use the arrows.
 */
export function AutoCarousel({
  label,
  children,
  itemClassName,
  interval = 4500,
  tone = 'light',
}: {
  label: string
  children: ReactNode
  /** Width of each card, e.g. 'basis-[85%] sm:basis-1/2 lg:basis-1/3'. */
  itemClassName: string
  interval?: number
  tone?: 'light' | 'dark'
}) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [stopped, setStopped] = useState(false)
  const [held, setHeld] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [active, setActive] = useState(0)
  const [positions, setPositions] = useState(1)
  const items = Children.toArray(children)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const step = useCallback(() => {
    const track = trackRef.current
    const first = track?.firstElementChild as HTMLElement | null
    if (!track || !first) return 0
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0
    return first.offsetWidth + gap
  }, [])

  const move = useCallback(
    (dir: 1 | -1) => {
      const track = trackRef.current
      if (!track) return
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4
      const atStart = track.scrollLeft <= 4
      const behavior: ScrollBehavior = reduced ? 'instant' : 'smooth'
      if (dir === 1 && atEnd) track.scrollTo({ left: 0, behavior })
      else if (dir === -1 && atStart) track.scrollTo({ left: track.scrollWidth, behavior })
      else track.scrollBy({ left: dir * step(), behavior })
    },
    [reduced, step],
  )

  const running = !stopped && !held && !reduced
  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      if (!document.hidden) move(1)
    }, interval)
    return () => window.clearInterval(id)
  }, [running, interval, move])

  // One dot per stop: which card is at the left edge, out of how many can be.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const measure = () => {
      const s = step()
      if (!s) return
      const stops = Math.round((track.scrollWidth - track.clientWidth) / s) + 1
      setPositions(stops)
      setActive(Math.min(stops - 1, Math.round(track.scrollLeft / s)))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track)
    track.addEventListener('scroll', measure, { passive: true })
    return () => {
      ro.disconnect()
      track.removeEventListener('scroll', measure)
    }
  }, [items.length, step])

  const dark = tone === 'dark'
  const ctl = cn(
    'inline-flex size-9 items-center justify-center rounded-full border transition-colors outline-none focus-visible:ring-3',
    dark
      ? 'border-white/30 text-white hover:border-white hover:bg-white/10 focus-visible:ring-white/40'
      : 'border-border bg-white text-navy hover:border-navy/40 focus-visible:ring-ring/60',
  )

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className="flex flex-col gap-5"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false)
      }}
      onTouchStart={() => setStopped(true)}
    >
      <ul
        ref={trackRef}
        role="list"
        className="-mx-2 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-2 pt-1 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((child, i) => (
          <li key={i} aria-roledescription="slide" aria-label={`${i + 1} of ${items.length}`} className={cn('flex shrink-0 snap-start', itemClassName)}>
            {child}
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-2">
        <button type="button" className={ctl} onClick={() => move(-1)} aria-label="Previous">
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>
        <button type="button" className={ctl} onClick={() => move(1)} aria-label="Next">
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
        {!reduced && (
          <button
            type="button"
            className={ctl}
            onClick={() => setStopped((s) => !s)}
            aria-label={stopped ? 'Start moving' : 'Stop moving'}
            title={stopped ? 'Start moving' : 'Stop moving'}
          >
            {stopped ? <Play className="size-3.5" aria-hidden="true" /> : <Pause className="size-3.5" aria-hidden="true" />}
          </button>
        )}
        <div className="ml-2 flex items-center gap-1.5" aria-hidden="true">
          {Array.from({ length: positions }, (_, i) => (
            <span
              key={i}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300',
                i === active ? 'w-6 bg-accent-bright' : cn('w-1.5', dark ? 'bg-white/35' : 'bg-navy/20'),
              )}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
