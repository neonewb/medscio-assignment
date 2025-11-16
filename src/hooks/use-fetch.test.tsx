import { act, renderHook, waitFor } from '@testing-library/react'
import type { Result as ResultType } from '@/lib/result'
import { Result } from '@/lib/result'
import { useFetch } from './use-fetch'

type MockUser = {
    id: string
    name: string
    email: string
}

type MockApiResponse = ResultType<{ users: MockUser[] }, string>

describe('useFetch', () => {
    const mockFetch = jest.fn()
    const originalFetch = global.fetch

    beforeEach(() => {
        global.fetch = mockFetch
        mockFetch.mockClear()
    })

    afterEach(() => {
        global.fetch = originalFetch
    })

    const createMockHook = () => {
        return useFetch<
            MockUser[],
            [query: string, sort: string, limit: string]
        >({
            url: (query: string, sort: string, limit: string) => {
                const params = new URLSearchParams({
                    query,
                    sort,
                    limit,
                })
                return `/api/users?${params.toString()}`
            },
            parseResponse: (responseData) => {
                const data = responseData as MockApiResponse
                if (data.ok) {
                    return Result.ok(data.value.users)
                }
                return Result.err(data.error)
            },
            fetchOptions: {
                cache: 'force-cache',
                next: {
                    revalidate: 60 * 60 * 24,
                },
            },
        })
    }

    it('should initialize with empty data, no loading, and no error', () => {
        const { result } = renderHook(() => createMockHook())

        expect(result.current.data).toBe(null)
        expect(result.current.loading).toBe(false)
        expect(result.current.error).toBe(null)
        expect(typeof result.current.fetch).toBe('function')
    })

    it('should fetch users with correct query', async () => {
        const mockData: MockApiResponse = Result.ok({
            users: [
                {
                    id: '1',
                    name: 'John Doe',
                    email: 'john@example.com',
                },
            ],
        })

        mockFetch.mockResolvedValueOnce({
            json: async () => mockData,
        })

        const { result } = renderHook(() => createMockHook())
        const { fetch } = result.current

        await act(async () => {
            await fetch('john', 'desc', '10')
        })

        await waitFor(() => {
            expect(result.current.loading).toBe(false)
            expect(result.current.data).toEqual(mockData.value.users)
            expect(result.current.error).toBe(null)
        })

        expect(mockFetch).toHaveBeenCalledWith(
            '/api/users?query=john&sort=desc&limit=10',
            expect.objectContaining({
                cache: 'force-cache',
            }),
        )
    })

    it('should set loading to true during fetch', async () => {
        const mockData: MockApiResponse = Result.ok({
            users: [],
        })

        mockFetch.mockImplementation(
            () =>
                new Promise((resolve) => {
                    setTimeout(() => {
                        resolve({
                            json: async () => mockData,
                        })
                    }, 100)
                }),
        )

        const { result } = renderHook(() => createMockHook())
        const { fetch } = result.current

        let fetchPromise: Promise<void>
        act(() => {
            fetchPromise = fetch('test', 'desc', '10')
        })

        // Loading should be true immediately after calling fetch
        await waitFor(() => {
            expect(result.current.loading).toBe(true)
        })

        await act(async () => {
            await fetchPromise
        })

        await waitFor(() => {
            expect(result.current.loading).toBe(false)
        })
    })

    it('should handle API error response', async () => {
        const mockData: MockApiResponse = Result.err('invalid_query')

        mockFetch.mockResolvedValueOnce({
            json: async () => mockData,
        })

        const { result } = renderHook(() => createMockHook())
        const { fetch } = result.current

        await act(async () => {
            await fetch('test', 'desc', '10')
        })

        await waitFor(() => {
            expect(result.current.loading).toBe(false)
            expect(result.current.data).toBe(null)
            expect(result.current.error).toBe('invalid_query')
        })
    })

    it('should handle network error', async () => {
        mockFetch.mockRejectedValueOnce(new Error('Network error'))

        const { result } = renderHook(() => createMockHook())
        const { fetch } = result.current

        await act(async () => {
            await fetch('test', 'desc', '10')
        })

        await waitFor(() => {
            expect(result.current.loading).toBe(false)
            expect(result.current.data).toBe(null)
            expect(result.current.error).toBe('Failed to fetch results')
        })
    })

    it('should update data on subsequent fetches', async () => {
        const mockData1: MockApiResponse = Result.ok({
            users: [
                {
                    id: '1',
                    name: 'Alice Smith',
                    email: 'alice@example.com',
                },
            ],
        })

        const mockData2: MockApiResponse = Result.ok({
            users: [],
        })

        mockFetch
            .mockResolvedValueOnce({
                json: async () => mockData1,
            })
            .mockResolvedValueOnce({
                json: async () => mockData2,
            })

        const { result } = renderHook(() => createMockHook())
        const { fetch } = result.current

        // First fetch with valid query
        await act(async () => {
            await fetch('alice', 'desc', '10')
        })

        await waitFor(() => {
            expect(result.current.data?.length).toBe(1)
        })

        // Then fetch with another query
        await act(async () => {
            await fetch('bob', 'desc', '10')
        })

        await waitFor(() => {
            expect(result.current.data?.length).toBe(0)
        })
    })

    it('should handle multiple sequential fetches correctly', async () => {
        const mockData1: MockApiResponse = Result.ok({
            users: [
                {
                    id: '1',
                    name: 'David Lee',
                    email: 'david@example.com',
                },
            ],
        })

        const mockData2: MockApiResponse = Result.ok({
            users: [
                {
                    id: '2',
                    name: 'Emma Wilson',
                    email: 'emma@example.com',
                },
            ],
        })

        mockFetch
            .mockResolvedValueOnce({
                json: async () => mockData1,
            })
            .mockResolvedValueOnce({
                json: async () => mockData2,
            })

        const { result } = renderHook(() => createMockHook())
        const { fetch } = result.current

        await act(async () => {
            await fetch('david', 'desc', '10')
        })

        await waitFor(() => {
            expect(result.current.data).toEqual(mockData1.value.users)
        })

        await act(async () => {
            await fetch('emma', 'asc', '10')
        })

        await waitFor(() => {
            expect(result.current.data).toEqual(mockData2.value.users)
        })

        expect(mockFetch).toHaveBeenCalledTimes(2)
    })

    it('should clear error on successful fetch after previous error', async () => {
        const mockErrorData: MockApiResponse = Result.err('server_error')

        const mockSuccessData: MockApiResponse = Result.ok({
            users: [
                {
                    id: '1',
                    name: 'Frank Miller',
                    email: 'frank@example.com',
                },
            ],
        })

        mockFetch
            .mockResolvedValueOnce({
                json: async () => mockErrorData,
            })
            .mockResolvedValueOnce({
                json: async () => mockSuccessData,
            })

        const { result } = renderHook(() => createMockHook())
        const { fetch } = result.current

        // First fetch with error
        await act(async () => {
            await fetch('query1', 'desc', '10')
        })

        await waitFor(() => {
            expect(result.current.error).toBe('server_error')
        })

        // Second fetch succeeds
        await act(async () => {
            await fetch('query2', 'desc', '10')
        })

        await waitFor(() => {
            expect(result.current.error).toBe(null)
            expect(result.current.data?.length).toBe(1)
        })
    })
})
