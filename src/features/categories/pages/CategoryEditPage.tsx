import { useNavigate } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/PageHeader'
import { QueryBoundary } from '@/shared/components/QueryBoundary'
import { toFormValues, toUpdateRequest } from '../categories.mapper'
import { useCategory, useUpdateCategory } from '../categories.hooks'
import { CategoryForm } from '../components/CategoryForm'

export function CategoryEditPage({ id }: { id: number }) {
  const navigate = useNavigate()
  const query = useCategory(id)
  const update = useUpdateCategory()

  return (
    <>
      <PageHeader title="ویرایش دسته‌بندی" />
      <QueryBoundary query={query}>
        {(category) => (
          <CategoryForm
            editingId={id}
            defaultValues={toFormValues(category)}
            submitting={update.isPending}
            error={update.error}
            onSubmit={(values) => update.mutate({ id, body: toUpdateRequest(values) }, { onSuccess: () => navigate({ to: '/categories' }) })}
          />
        )}
      </QueryBoundary>
    </>
  )
}
