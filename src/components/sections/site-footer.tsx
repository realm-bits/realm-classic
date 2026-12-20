import { RealmLogo } from '@/components/brand/realm-logo'
import { CONTAINER } from '@/components/ui/section-heading'
import { labMetadata } from '@/data/realmData'
import { cn } from '@/lib/utils'

export function SiteFooter() {
  return (
    // The logo's "BITS Pilani" line uses --muted-foreground; lighten it on navy.
    <footer className="bg-navy text-white/75 [--muted-foreground:#aab6c9]">
      <div className={cn(CONTAINER, 'grid grid-cols-1 gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]')}>
        <div className="flex flex-col gap-4">
          <span className="text-white">
            <RealmLogo />
          </span>
          <p className="max-w-sm text-sm leading-relaxed">
            Reasoning Engines and Learning Machines, an AI research group in the {labMetadata.department}, {labMetadata.institution}.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow mb-3 text-accent-bright!">Explore</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
            {[...labMetadata.navigation.main, ...labMetadata.navigation.more].map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-white hover:underline hover:underline-offset-4">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-sm">
          <p className="eyebrow mb-3 text-accent-bright!">Contact</p>
          <p>{labMetadata.department}</p>
          <p>
            {labMetadata.institution}, {labMetadata.location}
          </p>
          <p className="mt-2">
            <a href={`mailto:${labMetadata.contactEmail}`} className="break-all text-white underline-offset-4 hover:underline">
              {labMetadata.contactEmail}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className={cn(CONTAINER, 'py-5 text-xs text-white/60')}>© {new Date().getFullYear()} REALM, BITS Pilani</p>
      </div>
    </footer>
  )
}
