import { CONTAINER } from '@/components/ui/section-heading'
import { labMetadata } from '@/data/realmData'
import { cn } from '@/lib/utils'

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted text-sm text-muted-foreground">
      <div className={cn(CONTAINER, 'flex flex-col gap-3 py-8 md:flex-row md:items-start md:justify-between')}>
        <div>
          <p className="text-foreground">
            Reasoning Engines and Learning Machines ({labMetadata.acronym})
          </p>
          <p>
            {labMetadata.department}, {labMetadata.institution}
          </p>
          <p>{labMetadata.location}</p>
        </div>
        <div className="md:text-right">
          <p>
            <a href={`mailto:${labMetadata.contactEmail}`} className="link">
              {labMetadata.contactEmail}
            </a>
          </p>
          <p>
            <a href={labMetadata.institutionUrl} target="_blank" rel="noopener noreferrer" className="link">
              BITS Pilani
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
