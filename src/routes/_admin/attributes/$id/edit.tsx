import { createFileRoute } from '@tanstack/react-router'
import { AttributeEditPage } from '@/features/attributes'

export const Route = createFileRoute('/_admin/attributes/$id/edit')({ component: EditRoute })

function EditRoute() {
  const { id } = Route.useParams()
  return <AttributeEditPage id={Number(id)} />
}
