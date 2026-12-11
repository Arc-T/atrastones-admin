import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createQueryKeys } from '@/core/api/query-keys'
import { notify } from '@/core/lib/notify'
import { productsApi } from './products.api'
import type { ProductCreateRequest, ProductFilter, ProductUpdateRequest } from './products.types'

const keys = createQueryKeys('products')

export const useProducts = (filter: ProductFilter) =>
  useQuery({ queryKey: keys.list(filter), queryFn: () => productsApi.list(filter), placeholderData: keepPreviousData })

export const useProduct = (id: number) =>
  useQuery({ queryKey: keys.detail(id), queryFn: () => productsApi.get(id) })

function useInvalidateProducts() {
  const queryClient = useQueryClient()
  return () => queryClient.invalidateQueries({ queryKey: keys.all })
}

export function useCreateProduct() {
  const invalidate = useInvalidateProducts()
  return useMutation({
    mutationFn: (body: ProductCreateRequest) => productsApi.create(body),
    onSuccess: () => { invalidate(); notify.success('محصول ایجاد شد') },
  })
}

export function useUpdateProduct() {
  const invalidate = useInvalidateProducts()
  return useMutation({
    mutationFn: ({ id, body }: { id: number; body: ProductUpdateRequest }) => productsApi.update(id, body),
    onSuccess: () => { invalidate(); notify.success('تغییرات ذخیره شد') },
  })
}

export function useDeleteProduct() {
  const invalidate = useInvalidateProducts()
  return useMutation({
    mutationFn: (id: number) => productsApi.remove(id),
    onSuccess: () => { invalidate(); notify.success('محصول حذف شد') },
  })
}
