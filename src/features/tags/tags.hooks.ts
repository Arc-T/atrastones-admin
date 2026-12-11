import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createQueryKeys } from '@/core/api/query-keys'
import { notify } from '@/core/lib/notify'
import { tagsApi } from './tags.api'
import type { TagFilter, TagRequest } from './tags.types'

const keys = createQueryKeys('tags')

export const useTags = (filter: TagFilter) =>
  useQuery({ queryKey: keys.list(filter), queryFn: () => tagsApi.list(filter), placeholderData: keepPreviousData })

export const useTag = (id: number) => useQuery({ queryKey: keys.detail(id), queryFn: () => tagsApi.get(id) })

function useInvalidateTags() {
  const queryClient = useQueryClient()
  return () => queryClient.invalidateQueries({ queryKey: keys.all })
}

export function useCreateTag() {
  const invalidate = useInvalidateTags()
  return useMutation({
    mutationFn: (body: TagRequest) => tagsApi.create(body),
    onSuccess: () => { invalidate(); notify.success('برچسب ایجاد شد') },
  })
}

export function useUpdateTag() {
  const invalidate = useInvalidateTags()
  return useMutation({
    mutationFn: ({ id, body }: { id: number; body: TagRequest }) => tagsApi.update(id, body),
    onSuccess: () => { invalidate(); notify.success('تغییرات ذخیره شد') },
  })
}

export function useDeleteTag() {
  const invalidate = useInvalidateTags()
  return useMutation({
    mutationFn: (id: number) => tagsApi.remove(id),
    onSuccess: () => { invalidate(); notify.success('برچسب حذف شد') },
  })
}
