import { useState } from 'react'
import { assetUrl, initials } from '@/lib/realm'
import { cn } from '@/lib/utils'

type AvatarProps = {
  name: string
  /** Path inside /public; null or a failed load falls back to initials on grey. */
  src: string | null
  className?: string
}

/** Square portrait, as on most university group pages. */
export function Avatar({ name, src, className }: AvatarProps) {
  const [failed, setFailed] = useState(false)
  const showImage = src !== null && !failed

  return (
    <span className={cn('relative flex shrink-0 items-center justify-center overflow-hidden border bg-muted text-muted-foreground', className)}>
      {showImage ? (
        <img
          src={assetUrl(src)}
          alt={`Portrait of ${name}`}
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-top"
          onError={() => setFailed(true)}
        />
      ) : (
        <span aria-label={name} role="img" className="font-serif select-none">
          {initials(name)}
        </span>
      )}
    </span>
  )
}
