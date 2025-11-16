import { sortByDate } from '.'

describe('sortByDate', () => {
    type TestItem = {
        id: string
        activeSince: string
    }

    const mockItems: TestItem[] = [
        {
            id: '1',
            activeSince: '2020-01-01T00:00:00Z',
        },
        {
            id: '2',
            activeSince: '2022-06-15T00:00:00Z',
        },
        {
            id: '3',
            activeSince: '2019-03-10T00:00:00Z',
        },
        {
            id: '4',
            activeSince: '2023-12-01T00:00:00Z',
        },
    ]

    it('should sort items in descending order by default (newest first)', () => {
        const sorted = sortByDate(mockItems, 'activeSince')

        expect(sorted[0].id).toBe('4') // 2023-12-01
        expect(sorted[1].id).toBe('2') // 2022-06-15
        expect(sorted[2].id).toBe('1') // 2020-01-01
        expect(sorted[3].id).toBe('3') // 2019-03-10
    })

    it('should sort items in ascending order when specified (oldest first)', () => {
        const sorted = sortByDate(mockItems, 'activeSince', 'asc')

        expect(sorted[0].id).toBe('3') // 2019-03-10
        expect(sorted[1].id).toBe('1') // 2020-01-01
        expect(sorted[2].id).toBe('2') // 2022-06-15
        expect(sorted[3].id).toBe('4') // 2023-12-01
    })

    it('should sort items in descending order when explicitly specified', () => {
        const sorted = sortByDate(mockItems, 'activeSince', 'desc')

        expect(sorted[0].id).toBe('4') // 2023-12-01
        expect(sorted[1].id).toBe('2') // 2022-06-15
        expect(sorted[2].id).toBe('1') // 2020-01-01
        expect(sorted[3].id).toBe('3') // 2019-03-10
    })

    it('should not mutate the original array', () => {
        const original = [...mockItems]
        sortByDate(mockItems, 'activeSince', 'asc')

        expect(mockItems).toEqual(original)
    })

    it('should handle empty array', () => {
        const sorted = sortByDate([], 'activeSince')

        expect(sorted).toEqual([])
    })

    it('should handle single element array', () => {
        const singleItem = [mockItems[0]]
        const sorted = sortByDate(singleItem, 'activeSince')

        expect(sorted).toEqual(singleItem)
    })

    it('should handle items with same date', () => {
        const sameDateItems: TestItem[] = [
            {
                id: '1',
                activeSince: '2020-01-01T00:00:00Z',
            },
            {
                id: '2',
                activeSince: '2020-01-01T00:00:00Z',
            },
        ]

        const sorted = sortByDate(sameDateItems, 'activeSince', 'asc')

        expect(sorted).toHaveLength(2)
        expect(sorted[0].activeSince).toBe(sorted[1].activeSince)
    })

    it('should handle ISO date strings with different timezones', () => {
        const timeZoneItems: TestItem[] = [
            {
                id: '1',
                activeSince: '2020-01-01T10:00:00+05:00',
            },
            {
                id: '2',
                activeSince: '2020-01-01T00:00:00Z',
            },
        ]

        const sorted = sortByDate(timeZoneItems, 'activeSince', 'asc')

        // 2020-01-01T00:00:00Z is earlier than 2020-01-01T10:00:00+05:00 (which is 2020-01-01T05:00:00Z)
        expect(sorted[0].id).toBe('2')
        expect(sorted[1].id).toBe('1')
    })

    it('should work with different date property names', () => {
        type Event = {
            id: string
            name: string
            createdAt: string
        }

        const events: Event[] = [
            { id: '1', name: 'Event A', createdAt: '2023-01-15T00:00:00Z' },
            { id: '2', name: 'Event B', createdAt: '2023-01-10T00:00:00Z' },
            { id: '3', name: 'Event C', createdAt: '2023-01-20T00:00:00Z' },
        ]

        const sorted = sortByDate(events, 'createdAt', 'asc')

        expect(sorted[0].id).toBe('2') // 2023-01-10
        expect(sorted[1].id).toBe('1') // 2023-01-15
        expect(sorted[2].id).toBe('3') // 2023-01-20
    })

    it('should work with different object types', () => {
        type Article = {
            title: string
            publishedDate: string
        }

        const articles: Article[] = [
            { title: 'Article 1', publishedDate: '2024-06-01T00:00:00Z' },
            { title: 'Article 2', publishedDate: '2024-03-15T00:00:00Z' },
            { title: 'Article 3', publishedDate: '2024-09-10T00:00:00Z' },
        ]

        const sorted = sortByDate(articles, 'publishedDate', 'desc')

        expect(sorted[0].title).toBe('Article 3') // 2024-09-10
        expect(sorted[1].title).toBe('Article 1') // 2024-06-01
        expect(sorted[2].title).toBe('Article 2') // 2024-03-15
    })
})
