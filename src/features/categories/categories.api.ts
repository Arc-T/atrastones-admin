import { createCrudApi } from '@/core/api/crud-api'
import type { Category, CategoryFilter, CreateCategoryRequest, UpdateCategoryRequest } from './categories.types'

export const categoriesApi = createCrudApi<Category, CategoryFilter, CreateCategoryRequest, UpdateCategoryRequest>('/categories')
