import { createFileRoute } from '@tanstack/react-router'
import { AttributeCreatePage } from '@/features/attributes'

export const Route = createFileRoute('/_admin/attributes/create')({ component: AttributeCreatePage })
