import { createCrudApi } from '@/core/api/crud-api'
import { http } from '@/core/api/http-client'
import { env } from '@/core/config/env'
import type { MediaFilter, MediaItem } from './media.types'

const crud = createCrudApi<MediaItem, MediaFilter>('/media')

export const mediaApi = {
  list: crud.list,
  remove: crud.remove,
  /** New files always start as drafts; they become permanent when attached to a resource. */
  upload: (file: File) => {
    const body = new FormData()
    body.append('files', file)
    return http.post<MediaItem[]>('/media/drafts', body).then((r) => r.data)
  },
}

export const mediaFileUrl = (item: MediaItem) => `${env.apiUrl}${item.url}`
