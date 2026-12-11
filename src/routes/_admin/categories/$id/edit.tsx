import { createFileRoute } from '@tanstack/react-router'
import { CategoryEditPage } from '@/features/categories'

export const Route = createFileRoute('/_admin/categories/$id/edit')({ component: EditRoute })

function EditRoute() {
  const { id } = Route.useParams()
  return <CategoryEditPage id={Number(id)} />
}
