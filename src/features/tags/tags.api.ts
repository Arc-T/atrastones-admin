import { createCrudApi } from '@/core/api/crud-api'
import type { Tag, TagFilter, TagRequest } from './tags.types'

export const tagsApi = createCrudApi<Tag, TagFilter, TagRequest>('/tags')
