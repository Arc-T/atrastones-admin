import type { PageParams } from '@/core/types/pagination'

export type MediaStatus = 'DRAFT' | 'SAVED'

export interface MediaItem {
  id: number
  url: string
  fileName?: string
  mimeType: string
  extension?: string
  size: number
  width?: number
  height?: number
  status: MediaStatus
  resourceType?: string
  resourceId?: number
  displayOrder?: number
  description?: string
  createdAt: string
  updatedAt?: string
}

export interface MediaFilter extends PageParams {
  name?: string
  status?: MediaStatus
  ownerId?: number
}
