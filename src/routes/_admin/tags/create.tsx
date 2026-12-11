import { createFileRoute } from '@tanstack/react-router'
import { TagCreatePage } from '@/features/tags'

export const Route = createFileRoute('/_admin/tags/create')({ component: TagCreatePage })
