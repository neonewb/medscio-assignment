import { useCallback, useState } from 'react'
import type { Result } from '@/lib/result'

export type UseFetchOptions<TData, TParams extends unknown[]> = {
    url: string | ((...params: TParams) => string)
    parseResponse: (data: unknown) => Result<TData, string>
    fetchOptions?: RequestInit
    initialData?: TData
}

export type UseFetchReturn<TData, TParams extends unknown[]> = {
    data: TData | null
    loading: boolean
    error: string | null
    fetch: (...params: TParams) => Promise<void>
}

/**
 * Better to use React Query/RTK Query for fetching data
 */
export function useFetch<TData, TParams extends unknown[]>(
    options: UseFetchOptions<TData, TParams>,
): UseFetchReturn<TData, TParams> {
    const { url, parseResponse, fetchOptions, initialData = null } = options

    const [data, setData] = useState<TData | null>(initialData)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const fetchData = useCallback(
        async (...params: TParams) => {
            setLoading(true)
            setError(null)

            try {
                const fetchUrl =
                    typeof url === 'function' ? url(...params) : url

                const response = await fetch(fetchUrl, fetchOptions)
                const responseData = await response.json()

                const result = parseResponse(responseData)

                if (result.ok) {
                    setData(result.value)
                } else {
                    setError(result.error)
                    setData(null)
                }
            } catch (_err) {
                setError('Failed to fetch results')
                setData(null)
            } finally {
                setLoading(false)
            }
        },
        [url, parseResponse, fetchOptions],
    )

    return { data, loading, error, fetch: fetchData }
}
