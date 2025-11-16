'use server'

import { type NextRequest, NextResponse } from 'next/server'
import { parseQuery } from '@/domain/lab-tests/parse-query'
import { searchLabTests } from '@/domain/lab-tests/search-lab-tests'
import { Result } from '@/lib/result'
import type { GetAvailableLabTestsResult } from '@/types'

const MIN_QUERY_LENGTH = 2

export async function GET(
    request: NextRequest,
): Promise<NextResponse<GetAvailableLabTestsResult>> {
    const { query, sort, limit } = parseQuery(new URL(request.url).searchParams)

    if (query.length < MIN_QUERY_LENGTH) {
        return NextResponse.json(Result.err('short_query'), {
            status: 400,
        })
    }

    const result = await searchLabTests(query, sort, limit)

    if (!result.ok) {
        const status = result.error === 'short_query' ? 400 : 500
        const response = NextResponse.json(result, { status })

        if (result.error === 'internal') {
            response.headers.set('Cache-Control', 'no-store')
        }

        return response
    }

    return NextResponse.json(result)
}
