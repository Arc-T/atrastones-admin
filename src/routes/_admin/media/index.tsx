import { createFileRoute } from '@tanstack/react-router'
import { MediaListPage } from '@/features/media'

export const Route = createFileRoute('/_admin/media/')({ component: MediaListPage })
