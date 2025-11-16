'use server'

import { LabTestsSearch } from '@/components/lab-tests/lab-tests-search'
import { parseQuery } from '@/domain/lab-tests/parse-query'
import { searchLabTests } from '@/domain/lab-tests/search-lab-tests'

export default async function Home({
    searchParams,
}: {
    searchParams: Promise<{ query?: string; sort?: string; limit?: string }>
}) {
    const params = new URLSearchParams(await searchParams)
    const { query, sort, limit } = parseQuery(params)

    const result = await searchLabTests(query, sort, limit)

    const initialResults = result.ok ? result.value.terminologies : []

    return (
        <main className='container mx-auto px-4 py-8 max-sm:py-4'>
            <LabTestsSearch initialResults={initialResults} />
        </main>
    )
}
