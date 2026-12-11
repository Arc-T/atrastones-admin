import { createCrudApi } from '@/core/api/crud-api'
import type { Attribute, AttributeFilter, AttributeRequest } from './attributes.types'

export const attributesApi = createCrudApi<Attribute, AttributeFilter, AttributeRequest>('/attributes')
