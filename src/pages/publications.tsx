import { PublicationRecord } from '@/components/sections/publication-record'
import { PublicationsBrowser } from '@/components/sections/publications-browser'
import { PageBody, PageHeader } from '@/components/ui/section-heading'

type PublicationsPageProps = { area: string | null; application: string | null; paper: string | null }

export function PublicationsPage({ area, application, paper }: PublicationsPageProps) {
  return (
    <>
      <PageHeader title="Publications" />
      <PageBody>
        <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,7fr)_minmax(0,3fr)]">
          <PublicationsBrowser area={area} application={application} paper={paper} />
          <PublicationRecord />
        </div>
      </PageBody>
    </>
  )
}
