import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createQueryKeys } from '@/core/api/query-keys'
import { notify } from '@/core/lib/notify'
import { categoriesApi } from './categories.api'
import type { CategoryFilter, CreateCategoryRequest, UpdateCategoryRequest } from './categories.types'

const keys = createQueryKeys('categories')

export const useCategories = (filter: CategoryFilter) =>
  useQuery({ queryKey: keys.list(filter), queryFn: () => categoriesApi.list(filter), placeholderData: keepPreviousData })

export const useCategory = (id: number) =>
  useQuery({ queryKey: keys.detail(id), queryFn: () => categoriesApi.get(id) })

/** Select options for forms that reference a category. */
export const useCategoryOptions = (filter: CategoryFilter = {}) =>
  useQuery({
    queryKey: [...keys.list({ ...filter, size: 200 }), 'options'],
    queryFn: () => categoriesApi.list({ size: 200, ...filter }),
    select: (page) => page.content.map((c) => ({ label: c.name, value: c.id })),
  })

function useInvalidateCategories() {
  const queryClient = useQueryClient()
  return () => queryClient.invalidateQueries({ queryKey: keys.all })
}

export function useCreateCategory() {
  const invalidate = useInvalidateCategories()
  return useMutation({
    mutationFn: (body: CreateCategoryRequest) => categoriesApi.create(body),
    onSuccess: () => { invalidate(); notify.success('دسته‌بندی ایجاد شد') },
  })
}

export function useUpdateCategory() {
  const invalidate = useInvalidateCategories()
  return useMutation({
    mutationFn: ({ id, body }: { id: number; body: UpdateCategoryRequest }) => categoriesApi.update(id, body),
    onSuccess: () => { invalidate(); notify.success('تغییرات ذخیره شد') },
  })
}

export function useDeleteCategory() {
  const invalidate = useInvalidateCategories()
  return useMutation({
    mutationFn: (id: number) => categoriesApi.remove(id),
    onSuccess: () => { invalidate(); notify.success('دسته‌بندی حذف شد') },
  })
}
