import { MutationCache, QueryClient } from '@tanstack/react-query'
import { ApiError } from '@/core/api/api-error'
import { notify } from '@/core/lib/notify'

export const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false, staleTime: 15_000, refetchOnWindowFocus: false } },
  mutationCache: new MutationCache({
    // One place for failed mutations. Field errors are shown next to the inputs instead.
    onError: (error) => {
      const apiError = ApiError.from(error)
      if (!apiError.hasFieldErrors) notify.error(apiError.message)
    },
  }),
})
