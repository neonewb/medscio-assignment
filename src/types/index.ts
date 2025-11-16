import type { Result } from '@/lib/result'

export type Locale = 'en' | 'nl'

export type GetAvailableLabTestsQueryParams = {
    query: string
    sort?: 'asc' | 'desc'
    limit?: number
}

export type GetAvailableLabTestsData = {
    terminologies: Terminology[]
}

export type GetAvailableLabTestsError = 'short_query' | 'internal'

export type GetAvailableLabTestsResult = Result<
    GetAvailableLabTestsData,
    GetAvailableLabTestsError
>

export type Terminology = {
    id: string
    class: string
    component: string
    longCommonName: string
    /** ISO date time string */
    activeSince: string
    version: number
}
