import { useNavigate } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/PageHeader'
import { QueryBoundary } from '@/shared/components/QueryBoundary'
import { TagForm } from '../components/TagForm'
import { useTag, useUpdateTag } from '../tags.hooks'

export function TagEditPage({ id }: { id: number }) {
  const navigate = useNavigate()
  const query = useTag(id)
  const update = useUpdateTag()

  return (
    <>
      <PageHeader title="ویرایش برچسب" />
      <QueryBoundary query={query}>
        {(tag) => (
          <TagForm
            defaultValues={{ name: tag.name }}
            submitting={update.isPending}
            error={update.error}
            onSubmit={(body) => update.mutate({ id, body }, { onSuccess: () => navigate({ to: '/tags' }) })}
          />
        )}
      </QueryBoundary>
    </>
  )
}
