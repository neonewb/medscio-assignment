'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useCallback, useMemo, useRef, useState } from 'react'
import { LabTestCard } from '@/components/lab-tests/lab-test-card'
import { LabTestCardSkeleton } from '@/components/lab-tests/lab-test-card-skeleton'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Typography } from '@/components/ui/typography'
import { DEFAULT_LIMIT } from '@/domain/lab-tests/parse-query'
import { useFetch } from '@/hooks/use-fetch'
import { debounce } from '@/lib/debounce'
import { Result } from '@/lib/result'
import type {
    GetAvailableLabTestsData,
    GetAvailableLabTestsResult,
} from '@/types'

const MIN_QUERY_LENGTH = 2
const DEBOUNCE_DELAY = 300

type LabTestsSearchProps = {
    initialResults: GetAvailableLabTestsData['terminologies']
}

export function LabTestsSearch({ initialResults }: LabTestsSearchProps) {
    const t = useTranslations('HomePage')
    const router = useRouter()
    const searchParams = useSearchParams()

    const [searchQuery, setSearchQuery] = useState(
        searchParams.get('query') || '',
    )
    const [sort, setSort] = useState(searchParams.get('sort') || 'desc')
    const [limit] = useState(
        searchParams.get('limit')
            ? Number(searchParams.get('limit'))
            : DEFAULT_LIMIT,
    )

    const {
        data: results,
        loading,
        error,
        fetch: fetchData,
    } = useFetch<
        GetAvailableLabTestsData['terminologies'],
        [query: string, sort: string]
    >({
        url: (query: string, sort: string) => {
            const params = new URLSearchParams({
                query,
                sort,
                limit: limit.toString(),
            })
            return `/api/available-lab-tests?${params.toString()}`
        },
        parseResponse: (responseData) => {
            const data = responseData as GetAvailableLabTestsResult
            if (data.ok) {
                return Result.ok(data.value.terminologies)
            }
            return Result.err(data.error)
        },
        fetchOptions: {
            cache: 'force-cache',
            next: {
                revalidate: 60 * 60 * 24, // 1 day, change if lab tests are updated frequently
            },
        },
        initialData: initialResults,
    })

    const fetchLabTests = useCallback(
        (query: string, sort: string) => {
            if (query.length < MIN_QUERY_LENGTH) {
                return
            }
            fetchData(query, sort)
        },
        [fetchData],
    )

    const sortRef = useRef(sort)
    sortRef.current = sort

    const updateUrl = useCallback(
        (query: string, sortValue: string) => {
            const params = new URLSearchParams()
            if (query) {
                params.set('query', query)
            }
            params.set('sort', sortValue)
            params.set('limit', limit.toString())

            const newUrl = `?${params.toString()}`
            router.replace(newUrl, { scroll: false })
        },
        [limit, router],
    )

    const debouncedFetch = useMemo(
        () =>
            debounce<(query: string, sortValue: string) => void>(
                (query: string, sortValue: string) => {
                    updateUrl(query, sortValue)
                    fetchLabTests(query, sortValue)
                },
                DEBOUNCE_DELAY,
            ),
        [fetchLabTests, updateUrl],
    )

    const handleSearchChange = useCallback(
        (query: string) => {
            setSearchQuery(query)
            debouncedFetch(query, sortRef.current)
        },
        [debouncedFetch],
    )

    const handleSortChange = useCallback(
        (newSort: string) => {
            setSort(newSort)
            updateUrl(searchQuery, newSort)
            fetchLabTests(searchQuery, newSort)
        },
        [searchQuery, fetchLabTests, updateUrl],
    )

    return (
        <div className='space-y-6'>
            <Typography
                color='accent'
                size='xl'
                weight='semibold'
                className='block sm:hidden'
            >
                {t('headerTitle')}
            </Typography>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <Input
                    id='searchQuery'
                    label={t('searchLabel')}
                    value={searchQuery}
                    setValue={handleSearchChange}
                    placeholder={t('searchPlaceholder')}
                    autoFocus
                    type='text'
                />
                <Select
                    id='sort'
                    label={t('sortByDate')}
                    value={sort}
                    onChange={handleSortChange}
                    options={[
                        { value: 'desc', label: t('newestFirst') },
                        { value: 'asc', label: t('oldestFirst') },
                    ]}
                />
            </div>

            {loading && (
                <div className='grid gap-4'>
                    <LabTestCardSkeleton />
                    <LabTestCardSkeleton />
                    <LabTestCardSkeleton />
                    <LabTestCardSkeleton />
                    <LabTestCardSkeleton />
                </div>
            )}

            {error && (
                <div className='text-center text-red-400'>
                    {error === 'short_query'
                        ? t('errorShortQuery')
                        : t('errorGeneral')}
                </div>
            )}

            {!loading &&
                !error &&
                results?.length === 0 &&
                searchQuery.length >= MIN_QUERY_LENGTH && (
                    <div className='text-center text-foreground/60'>
                        {t('noResults')}
                    </div>
                )}

            {!loading && !error && results && results.length > 0 && (
                <div className='grid gap-4'>
                    {results.map((terminology) => (
                        <LabTestCard
                            key={terminology.id}
                            terminology={terminology}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}
