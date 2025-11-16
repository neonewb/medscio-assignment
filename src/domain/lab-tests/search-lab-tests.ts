'use server'

import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { Result } from '@/lib/result'
import { smartSearch } from '@/lib/smart-search'
import { sortByDate } from '@/lib/sort-by-date'
import type {
    GetAvailableLabTestsData,
    GetAvailableLabTestsResult,
} from '@/types'

const MIN_QUERY_LENGTH = 2

async function loadTerminologies(): Promise<GetAvailableLabTestsData> {
    const dataPath = path.join(process.cwd(), 'data', 'data.json')
    const content = await readFile(dataPath, 'utf8')
    const data = JSON.parse(content) as GetAvailableLabTestsData

    if (!data.terminologies || !Array.isArray(data.terminologies)) {
        throw new Error('Invalid data format: terminologies must be an array')
    }

    return data
}

export async function searchLabTests(
    query: string,
    sort: 'asc' | 'desc' = 'desc',
    limit = 5,
): Promise<GetAvailableLabTestsResult> {
    if (query.length < MIN_QUERY_LENGTH) {
        return Result.err('short_query')
    }

    try {
        const data = await loadTerminologies()

        const searchResults = smartSearch(query, data.terminologies, {
            getText: (terminology) => terminology.component,
        })
        const results = sortByDate(searchResults, 'activeSince', sort).slice(
            0,
            limit,
        )

        return Result.ok({ terminologies: results })
    } catch (error) {
        console.error('Failed to fetch lab tests:', error)
        return Result.err('internal')
    }
}
