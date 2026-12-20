import { NewsList } from '@/components/news-list'
import { PageBody, PageHeader } from '@/components/ui/section-heading'

export function NewsPage() {
  return (
    <>
      <PageHeader title="News" />
      <PageBody>
        <NewsList />
      </PageBody>
    </>
  )
}
