import { NewsList } from '@/components/news-list'
import { Band, PageHeader } from '@/components/ui/section-heading'

export function NewsPage() {
  return (
    <>
      <PageHeader title="News" intro="Papers, talks, projects and other updates from the group." />
      <Band tone="grey">
        <NewsList />
      </Band>
    </>
  )
}
