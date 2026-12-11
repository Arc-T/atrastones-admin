import { createFileRoute } from '@tanstack/react-router'
import { TagListPage } from '@/features/tags'

export const Route = createFileRoute('/_admin/tags/')({ component: TagListPage })
