import { createFileRoute } from '@tanstack/react-router'
import { TagEditPage } from '@/features/tags'

export const Route = createFileRoute('/_admin/tags/$id/edit')({ component: EditRoute })

function EditRoute() {
  const { id } = Route.useParams()
  return <TagEditPage id={Number(id)} />
}
