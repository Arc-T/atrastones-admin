import type { PageParams } from '@/core/types/pagination'

export interface Tag {
  id: number
  name: string
}

export interface TagFilter extends PageParams {
  name?: string
}

export interface TagRequest {
  name: string
}
