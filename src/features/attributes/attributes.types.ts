import type { PageParams } from '@/core/types/pagination'

export type AttributeType = 'TEXT' | 'NUMBER' | 'DECIMAL' | 'SELECT' | 'MULTISELECT'

export interface AttributeValue {
  id?: number
  value: string
}

export interface Attribute {
  id: number
  name: string
  categoryId: number
  type: AttributeType
  isFilterable: boolean
  description?: string
  createdAt: string
  category?: { id: number; name: string }
  values?: AttributeValue[]
}

export interface AttributeFilter extends PageParams {
  name?: string
}

export interface AttributeRequest {
  name: string
  categoryId: number
  type: AttributeType
  isFilterable: boolean
  description?: string
  values: { value: string }[]
}
