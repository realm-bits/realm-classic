import { Children, useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'

const GLIDE_MS = 550

const mod = (n: number, m: number) => ((n % m) + m) % m

/**
 * A row of cards that moves left one card at a time, resting between moves, and loops
 * round seamlessly: the cards are drawn twice, so the first card follows the last one
 * with no jump back.
 *
 * It pauses while the mouse is over it or a card has keyboard focus, while a finger is
 * on it (and lets the visitor drag it), and does not move by itself when the visitor
 * has asked for reduced motion. The arrows move it one card; the pause button stops it.
 */
export function AutoCarousel({
  label,
  children,
  itemClassName,
  interval = 3000,
  tone = 'light',
}: {
  label: string
  children: ReactNode
  /** Card width in container units, e.g. 'w-[88cqw] lg:w-[calc((100cqw-2.5rem)/3)]'. */
  itemClassName: string
  /** Milliseconds each card rests before the row moves on. */
  interval?: number
  tone?: 'light' | 'dark'
}) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLUListElement>(null)
  const items = Children.toArray(children)

  const [stopped, setStopped] = useState(false)
  const [reduced, setReduced] = useState(false)

  // Mutable state the animation loop reads every frame.
  const offset = useRef(0)
  const loopWidth = useRef(0)
  const stepWidth = useRef(0)
  const hover = useRef(false)
  const focus = useRef(false)
  const touchHold = useRef(0) // timestamp until which a touch keeps it still
  const drag = useRef<{ id: number; x: number; from: number; moved: boolean } | null>(null)
  const suppressClick = useRef(false)
  const glide = useRef<{ from: number; to: number; start: number } | null>(null)
  const nextAt = useRef(0)
  const autoOn = useRef(true)
  autoOn.current = !stopped && !reduced

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  // Measure one full set of cards (the distance after which the row repeats).
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const measure = () => {
      const kids = track.children as HTMLCollectionOf<HTMLElement>
      if (kids.length < items.length * 2) return
      loopWidth.current = kids[items.length].offsetLeft - kids[0].offsetLeft
      stepWidth.current = kids.length > 1 ? kids[1].offsetLeft - kids[0].offsetLeft : 0
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track)
    return () => ro.disconnect()
  }, [items.length])

  /** Offset of the next card edge in a direction (from wherever a drag left the row). */
  function edge(dir: 1 | -1): number | null {
    const step = stepWidth.current
    if (!step) return null
    const base = dir === 1 ? Math.floor(offset.current / step + 0.02) : Math.ceil(offset.current / step - 0.02)
    return (base + dir) * step
  }

  // The animation loop.
  useEffect(() => {
    let raf = 0
    nextAt.current = performance.now() + interval
    const frame = (now: number) => {
      const g = glide.current
      if (g) {
        const p = Math.min(1, (now - g.start) / GLIDE_MS)
        offset.current = g.from + (g.to - g.from) * (1 - (1 - p) ** 3)
        if (p === 1) glide.current = null
      } else if (!autoOn.current || hover.current || focus.current || drag.current || now < touchHold.current) {
        // Paused: the next move comes a full rest after it starts again.
        nextAt.current = now + interval
      } else if (now >= nextAt.current) {
        const to = edge(1)
        if (to !== null) glide.current = { from: offset.current, to, start: now }
        nextAt.current = now + GLIDE_MS + interval
      }
      const w = loopWidth.current
      if (trackRef.current && w > 0) {
        trackRef.current.style.transform = `translate3d(${-mod(offset.current, w)}px,0,0)`
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [interval])

  const move = (dir: 1 | -1) => {
    const to = edge(dir)
    if (to === null) return
    nextAt.current = performance.now() + GLIDE_MS + interval
    if (reduced) {
      offset.current = to
      glide.current = null
    } else {
      glide.current = { from: offset.current, to, start: performance.now() }
    }
  }

  /**
   * End of a swipe: settle on a card edge instead of stopping part-way. A swipe of more
   * than a fifth of a card moves exactly one card that way; a shorter one springs back.
   */
  const release = (x: number) => {
    const d = drag.current
    drag.current = null
    if (!d) return
    touchHold.current = performance.now() + 1500
    const step = stepWidth.current
    if (!d.moved || !step) return
    const dx = x - d.x
    const start = Math.round(d.from / step) * step
    const threshold = step / 5
    const to = dx < -threshold ? start + step : dx > threshold ? start - step : start
    glide.current = reduced ? null : { from: offset.current, to, start: performance.now() }
    if (reduced) offset.current = to
  }

  const dark = tone === 'dark'
  const ctl = cn(
    'inline-flex size-9 items-center justify-center rounded-full border transition-colors outline-none focus-visible:ring-3',
    dark
      ? 'border-white/30 text-white hover:border-white hover:bg-white/10 focus-visible:ring-white/40'
      : 'border-border bg-white text-navy hover:border-navy/40 focus-visible:ring-ring/60',
  )

  const renderSet = (copy: boolean) =>
    items.map((child, i) => (
      <li
        key={`${copy ? 'b' : 'a'}-${i}`}
        aria-hidden={copy || undefined}
        inert={copy || undefined}
        aria-roledescription={copy ? undefined : 'slide'}
        aria-label={copy ? undefined : `${i + 1} of ${items.length}`}
        className={cn('flex shrink-0', itemClassName)}
      >
        {child}
      </li>
    ))

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className="flex flex-col gap-5">
      <div
        ref={viewportRef}
        className="@container -mx-3 touch-pan-y overflow-hidden px-3 py-3 [mask-image:linear-gradient(90deg,transparent,#000_2.5%,#000_97.5%,transparent)]"
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') hover.current = true
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') hover.current = false
        }}
        onPointerDown={(e) => {
          suppressClick.current = false
          if (e.pointerType === 'mouse') return
          drag.current = { id: e.pointerId, x: e.clientX, from: offset.current, moved: false }
          glide.current = null
        }}
        onPointerMove={(e) => {
          const d = drag.current
          if (!d || d.id !== e.pointerId) return
          const dx = e.clientX - d.x
          if (!d.moved && Math.abs(dx) > 8) {
            d.moved = true
            suppressClick.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
          }
          // Follow the finger, but never more than one card either way.
          const s = stepWidth.current || Infinity
          if (d.moved) offset.current = d.from - Math.max(-s, Math.min(s, dx))
        }}
        onPointerUp={(e) => release(e.clientX)}
        onPointerCancel={(e) => release(e.clientX)}
        onClickCapture={(e) => {
          // A swipe should not also open the card under the finger.
          if (suppressClick.current) {
            e.preventDefault()
            suppressClick.current = false
          }
        }}
        onFocus={(e) => {
          focus.current = true
          // Keyboard focus: bring the focused card to the front, and keep the browser
          // from scrolling the clipped row itself.
          e.currentTarget.scrollLeft = 0
          const el = e.target as HTMLElement
          const li = el.closest('li')
          const track = trackRef.current
          if (li && track && el.matches(':focus-visible')) {
            offset.current = li.offsetLeft - (track.children[0] as HTMLElement).offsetLeft
            glide.current = null
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) focus.current = false
        }}
      >
        <ul ref={trackRef} role="list" className="flex w-max gap-5 will-change-transform">
          {renderSet(false)}
          {renderSet(true)}
        </ul>
      </div>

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
      </div>
    </div>
  )
}
