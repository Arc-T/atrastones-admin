import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createQueryKeys } from '@/core/api/query-keys'
import { notify } from '@/core/lib/notify'
import { attributesApi } from './attributes.api'
import type { AttributeFilter, AttributeRequest } from './attributes.types'

const keys = createQueryKeys('attributes')

export const useAttributes = (filter: AttributeFilter) =>
  useQuery({ queryKey: keys.list(filter), queryFn: () => attributesApi.list(filter), placeholderData: keepPreviousData })

export const useAttribute = (id: number) =>
  useQuery({ queryKey: keys.detail(id), queryFn: () => attributesApi.get(id) })

function useInvalidateAttributes() {
  const queryClient = useQueryClient()
  return () => queryClient.invalidateQueries({ queryKey: keys.all })
}

export function useCreateAttribute() {
  const invalidate = useInvalidateAttributes()
  return useMutation({
    mutationFn: (body: AttributeRequest) => attributesApi.create(body),
    onSuccess: () => { invalidate(); notify.success('ویژگی ایجاد شد') },
  })
}

export function useUpdateAttribute() {
  const invalidate = useInvalidateAttributes()
  return useMutation({
    mutationFn: ({ id, body }: { id: number; body: AttributeRequest }) => attributesApi.update(id, body),
    onSuccess: () => { invalidate(); notify.success('تغییرات ذخیره شد') },
  })
}

export function useDeleteAttribute() {
  const invalidate = useInvalidateAttributes()
  return useMutation({
    mutationFn: (id: number) => attributesApi.remove(id),
    onSuccess: () => { invalidate(); notify.success('ویژگی حذف شد') },
  })
}
