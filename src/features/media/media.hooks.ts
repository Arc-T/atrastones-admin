import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createQueryKeys } from '@/core/api/query-keys'
import { notify } from '@/core/lib/notify'
import { mediaApi } from './media.api'
import type { MediaFilter } from './media.types'

const keys = createQueryKeys('media')

export const useMedia = (filter: MediaFilter) =>
  useQuery({ queryKey: keys.list(filter), queryFn: () => mediaApi.list(filter), placeholderData: keepPreviousData })

export function useUploadMedia() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (file: File) => mediaApi.upload(file),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: keys.all }); notify.success('فایل آپلود شد') },
  })
}

export function useDeleteMedia() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => mediaApi.remove(id),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: keys.all }); notify.success('فایل حذف شد') },
  })
}
