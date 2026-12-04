import { Construction } from 'lucide-react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Card, EmptyState } from '@/components/ui'

/** Stand-in for screens not built yet — keeps every nav link working. */
export default function Placeholder({ title }: { title: string }) {
  return (
    <>
      <PageHeader title={title} />
      <Card>
        <EmptyState icon={<Construction />} title={`${title} coming soon`} description="This screen has not been recreated yet." />
      </Card>
    </>
  )
}
