import { useEffect } from 'react'
import type { FieldValues, Path, UseFormReturn } from 'react-hook-form'
import { ApiError } from '@/core/api/api-error'

/** Shows backend `fieldErrors` under the matching inputs after a failed submit. */
export function useServerFieldErrors<T extends FieldValues>(form: UseFormReturn<T>, error: unknown) {
  const { setError } = form
  useEffect(() => {
    if (!(error instanceof ApiError)) return
    Object.entries(error.fieldErrors).forEach(([field, message]) => setError(field as Path<T>, { message }))
  }, [error, setError])
}
