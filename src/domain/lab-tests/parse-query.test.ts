import {
    DEFAULT_LIMIT,
    LIMIT_MAX,
    LIMIT_MIN,
    parseQuery,
    QUERY_MAX_LENGTH,
} from './parse-query'

describe('parseQuery', () => {
    describe('query parameter', () => {
        it('should parse query correctly', () => {
            const params = new URLSearchParams({
                query: 'test query',
            })

            const result = parseQuery(params)

            expect(result.query).toBe('test query')
        })

        it('should trim and lowercase query', () => {
            const params = new URLSearchParams({
                query: '  TeSt QuErY  ',
            })

            const result = parseQuery(params)

            expect(result.query).toBe('test query')
        })

        it('should default to empty string when query is missing', () => {
            const params = new URLSearchParams()

            const result = parseQuery(params)

            expect(result.query).toBe('')
        })

        it('should truncate query if it exceeds max length', () => {
            const longQuery = 'a'.repeat(QUERY_MAX_LENGTH + 50)
            const params = new URLSearchParams({
                query: longQuery,
            })

            const result = parseQuery(params)

            expect(result.query).toHaveLength(QUERY_MAX_LENGTH)
            expect(result.query).toBe('a'.repeat(QUERY_MAX_LENGTH))
        })
    })

    describe('sort parameter', () => {
        it('should parse sort as asc when provided', () => {
            const params = new URLSearchParams({
                sort: 'asc',
            })

            const result = parseQuery(params)

            expect(result.sort).toBe('asc')
        })

        it('should default to desc when sort is not provided', () => {
            const params = new URLSearchParams()

            const result = parseQuery(params)

            expect(result.sort).toBe('desc')
        })

        it('should default to desc when sort is invalid', () => {
            const params = new URLSearchParams({
                sort: 'invalid',
            })

            const result = parseQuery(params)

            expect(result.sort).toBe('desc')
        })

        it('should trim and lowercase sort parameter', () => {
            const params = new URLSearchParams({
                sort: '  AsC  ',
            })

            const result = parseQuery(params)

            expect(result.sort).toBe('asc')
        })
    })

    describe('limit parameter', () => {
        it('should parse valid limit correctly', () => {
            const params = new URLSearchParams({
                limit: '7',
            })

            const result = parseQuery(params)

            expect(result.limit).toBe(7)
        })

        it('should accept minimum limit', () => {
            const params = new URLSearchParams({
                limit: String(LIMIT_MIN),
            })

            const result = parseQuery(params)

            expect(result.limit).toBe(LIMIT_MIN)
        })

        it('should accept maximum limit', () => {
            const params = new URLSearchParams({
                limit: String(LIMIT_MAX),
            })

            const result = parseQuery(params)

            expect(result.limit).toBe(LIMIT_MAX)
        })

        test.each(['n', 'abc', ''])(
            'should return default limit when value is non-numeric: "%s"',
            (limit) => {
                const params = new URLSearchParams({ limit })

                const result = parseQuery(params)

                expect(result.limit).toBe(DEFAULT_LIMIT)
            },
        )

        test.each([String(LIMIT_MIN - 1), String(LIMIT_MAX + 1), '100', '-5'])(
            'should return default limit when value is out of range: "%s"',
            (limit) => {
                const params = new URLSearchParams({ limit })

                const result = parseQuery(params)

                expect(result.limit).toBe(DEFAULT_LIMIT)
            },
        )

        test.each(['3.5', '5.7', 'Infinity', '-Infinity', 'NaN'])(
            'should return default limit when value is not an integer: "%s"',
            (limit) => {
                const params = new URLSearchParams({ limit })

                const result = parseQuery(params)

                expect(result.limit).toBe(DEFAULT_LIMIT)
            },
        )

        it('should default to default limit when not provided', () => {
            const params = new URLSearchParams()

            const result = parseQuery(params)

            expect(result.limit).toBe(DEFAULT_LIMIT)
        })
    })

    describe('complete parameter parsing', () => {
        it('should parse all params correctly together', () => {
            const params = new URLSearchParams({
                query: 'test query',
                sort: 'asc',
                limit: '5',
            })

            const result = parseQuery(params)

            expect(result).toStrictEqual({
                query: 'test query',
                sort: 'asc',
                limit: 5,
            })
        })

        it('should handle missing params with defaults', () => {
            const params = new URLSearchParams()

            const result = parseQuery(params)

            expect(result).toStrictEqual({
                query: '',
                sort: 'desc',
                limit: DEFAULT_LIMIT,
            })
        })
    })
})
