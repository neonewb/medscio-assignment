jest.mock('node:fs/promises', () => ({
    readFile: jest.fn(),
}))
jest.mock('@/lib/smart-search', () => ({
    smartSearch: jest.fn(),
}))
jest.mock('@/lib/sort-by-date', () => ({
    sortByDate: jest.fn(),
}))

import { readFile } from 'node:fs/promises'
import { Result } from '@/lib/result'
import { smartSearch } from '@/lib/smart-search'
import { sortByDate } from '@/lib/sort-by-date'
import { searchLabTests } from './search-lab-tests'

type Terminology = {
    id: string
    component: string
    activeSince: string
    [k: string]: unknown
}

const mockedReadFile = readFile as unknown as jest.Mock
const mockedSmartSearch = smartSearch as unknown as jest.Mock
const mockedSortByDate = sortByDate as unknown as jest.Mock

describe('searchLabTests', () => {
    beforeEach(() => {
        jest.clearAllMocks()
    })

    it('returns err("short_query") when query is too short', async () => {
        const res = await searchLabTests('a')
        expect(res).toStrictEqual(Result.err('short_query'))
    })

    it('loads data, calls smartSearch and returns ok with sorted + limited results (default desc)', async () => {
        const sampleData = {
            terminologies: [
                {
                    id: '1',
                    component: 'A component',
                    activeSince: '2024-01-01T00:00:00Z',
                },
                {
                    id: '2',
                    component: 'B component',
                    activeSince: '2025-01-01T00:00:00Z',
                },
                {
                    id: '3',
                    component: 'C component',
                    activeSince: '2023-01-01T00:00:00Z',
                },
            ] as Terminology[],
        }

        mockedReadFile.mockResolvedValueOnce(JSON.stringify(sampleData))

        mockedSmartSearch.mockImplementation(
            (
                _q: string,
                arr: Terminology[],
                opts: { getText: (t: Terminology) => string },
            ) => {
                expect(opts).toHaveProperty('getText')
                expect(typeof opts.getText).toBe('function')
                expect(opts.getText(arr[0])).toBe(arr[0].component)
                return arr
            },
        )

        const sorted = [
            sampleData.terminologies[1],
            sampleData.terminologies[0],
            sampleData.terminologies[2],
        ]
        mockedSortByDate.mockReturnValueOnce(sorted)

        const res = await searchLabTests('Tr')

        expect(mockedSmartSearch).toHaveBeenCalledTimes(1)
        expect(mockedSmartSearch).toHaveBeenCalledWith(
            'Tr',
            sampleData.terminologies,
            expect.objectContaining({ getText: expect.any(Function) }),
        )

        expect(mockedSortByDate).toHaveBeenCalledTimes(1)
        expect(mockedSortByDate).toHaveBeenCalledWith(
            sampleData.terminologies,
            'activeSince',
            'desc',
        )

        expect(res).toStrictEqual(Result.ok({ terminologies: sorted }))
    })

    it('respects explicit "asc" sort and applies limit', async () => {
        const sampleData = {
            terminologies: [
                {
                    id: '1',
                    component: 'Alpha',
                    activeSince: '2025-01-01T00:00:00Z',
                },
                {
                    id: '2',
                    component: 'Beta',
                    activeSince: '2024-01-01T00:00:00Z',
                },
                {
                    id: '3',
                    component: 'Gamma',
                    activeSince: '2023-01-01T00:00:00Z',
                },
            ] as Terminology[],
        }

        mockedReadFile.mockResolvedValueOnce(JSON.stringify(sampleData))
        mockedSmartSearch.mockImplementation(
            (_q: string, arr: Terminology[]) => arr,
        )

        mockedSortByDate.mockImplementation(
            (arr: Terminology[], key: string, order: 'asc' | 'desc') => {
                expect(key).toBe('activeSince')
                expect(order).toBe('asc')
                return [...arr].reverse()
            },
        )

        const res = await searchLabTests('Tro', 'asc', 2)

        const expected = [...sampleData.terminologies].reverse().slice(0, 2)

        expect(res).toStrictEqual(Result.ok({ terminologies: expected }))
    })

    it('returns err("internal") when data loading fails', async () => {
        mockedReadFile.mockRejectedValueOnce(new Error('boom'))
        const errSpy = jest.spyOn(console, 'error').mockImplementation(() => { })

        const res = await searchLabTests('Tr')

        expect(res).toStrictEqual(Result.err('internal'))
        expect(errSpy).toHaveBeenCalled()

        errSpy.mockRestore()
    })

    it('returns err("internal") when data format is invalid (terminologies missing or not an array)', async () => {
        mockedReadFile.mockResolvedValueOnce(
            JSON.stringify({ terminologies: null }),
        )
        const errSpy = jest.spyOn(console, 'error').mockImplementation(() => { })

        const res = await searchLabTests('Tr')

        expect(res).toStrictEqual(Result.err('internal'))
        expect(errSpy).toHaveBeenCalled()

        errSpy.mockRestore()
    })
})
