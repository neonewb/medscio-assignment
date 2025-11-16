import type { GetAvailableLabTestsQueryParams } from '@/types'

export const LIMIT_MAX = 10
export const LIMIT_MIN = 1
export const DEFAULT_LIMIT = 5
export const QUERY_MAX_LENGTH = 200

/**
 * Better to use a library like zod to parse and validate the query parameters
 */
export function parseQuery(
    params: URLSearchParams,
): Required<GetAvailableLabTestsQueryParams> {
    let query = normalizeString(params.get('query'))

    if (query.length > QUERY_MAX_LENGTH) {
        query = query.slice(0, QUERY_MAX_LENGTH)
    }

    const sortParam = normalizeString(params.get('sort'))
    const sort = sortParam === 'asc' ? 'asc' : 'desc'

    const limitNumber = Number(params.get('limit'))
    const limit = isValidLimit(limitNumber) ? limitNumber : DEFAULT_LIMIT

    return {
        query,
        sort,
        limit,
    }
}

function isValidLimit(value: number): boolean {
    return (
        Number.isFinite(value) &&
        Number.isInteger(value) &&
        value >= LIMIT_MIN &&
        value <= LIMIT_MAX
    )
}

function normalizeString(value: string | null): string {
    return (value ?? '').trim().toLowerCase()
}
