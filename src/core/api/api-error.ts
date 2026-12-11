import { isAxiosError } from 'axios'

/** Mirrors the backend `APIError` record. */
interface ApiErrorBody {
  error?: string
  message?: string
  fieldErrors?: Record<string, string[]>
}

const GENERIC_MESSAGE = 'خطای ناشناخته‌ای رخ داد'

/** The only error type the UI layer ever has to deal with. */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number | null,
    readonly code: string,
    /** First message per field, ready for `form.setError`. */
    readonly fieldErrors: Record<string, string> = {},
  ) {
    super(message)
    this.name = 'ApiError'
  }

  get hasFieldErrors() {
    return Object.keys(this.fieldErrors).length > 0
  }

  static from(error: unknown): ApiError {
    if (error instanceof ApiError) return error
    if (!isAxiosError<ApiErrorBody>(error)) return new ApiError(GENERIC_MESSAGE, null, 'UNKNOWN')

    if (!error.response) {
      const timeout = error.code === 'ECONNABORTED'
      return new ApiError(timeout ? 'زمان درخواست به پایان رسید' : 'اتصال به سرور برقرار نشد', null, 'NETWORK')
    }

    const { data, status } = error.response
    const fieldErrors = Object.fromEntries(
      Object.entries(data?.fieldErrors ?? {}).map(([field, messages]) => [field, messages[0]]),
    )
    return new ApiError(data?.message ?? GENERIC_MESSAGE, status, data?.error ?? 'UNKNOWN', fieldErrors)
  }
}
