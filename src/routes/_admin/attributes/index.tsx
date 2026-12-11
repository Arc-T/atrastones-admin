import { createFileRoute } from '@tanstack/react-router'
import { AttributeListPage } from '@/features/attributes'

export const Route = createFileRoute('/_admin/attributes/')({ component: AttributeListPage })
