import { useNavigate } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/PageHeader'
import { QueryBoundary } from '@/shared/components/QueryBoundary'
import { toFormValues, toRequest } from '../attributes.mapper'
import { useAttribute, useUpdateAttribute } from '../attributes.hooks'
import { AttributeForm } from '../components/AttributeForm'

export function AttributeEditPage({ id }: { id: number }) {
  const navigate = useNavigate()
  const query = useAttribute(id)
  const update = useUpdateAttribute()

  return (
    <>
      <PageHeader title="ویرایش ویژگی" />
      <QueryBoundary query={query}>
        {(attribute) => (
          <AttributeForm
            defaultValues={toFormValues(attribute)}
            submitting={update.isPending}
            error={update.error}
            onSubmit={(values) => update.mutate({ id, body: toRequest(values) }, { onSuccess: () => navigate({ to: '/attributes' }) })}
          />
        )}
      </QueryBoundary>
    </>
  )
}
