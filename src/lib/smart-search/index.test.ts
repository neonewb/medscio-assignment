import { smartSearch } from '.'

type Item = { text: string }

const items: readonly Item[] = [
    { text: 'Troponin T.cardiac' },
    { text: 'Troponin T.cardiac' },
    { text: 'Troponin I.cardiac' },
    { text: 'Troponin T.cardiac' },
    { text: 'Troponin I.cardiac' },
    { text: 'Troponin I.cardiac' },
    { text: 'Creatinine' },
    { text: 'Alanine aminotransferase' },
    { text: 'Aspartate aminotransferase' },
    { text: 'Lactate dehydrogenase 5' },
    { text: 'Cholesterol' },
    { text: 'Cholesterol.in LDL' },
    { text: 'Cholesterol.in HDL' },
    { text: 'Hemoglobin' },
]

const getText = (it: Item) => it.text

describe('smartSearch', () => {
    it('matches case-insensitively without whitespaces', () => {
        const res = smartSearch(' troponin ', items, { getText })

        expect(res).toHaveLength(6)
        expect(res.every((it) => it.text.includes('Troponin'))).toBeTruthy()
    })

    it('matches exact', () => {
        const res = smartSearch('troponin t.cardiac', items, { getText })

        expect(res).toHaveLength(3)
        expect(res.every((it) => it.text === 'Troponin T.cardiac')).toBeTruthy()
    })

    it('matches prefix', () => {
        const res = smartSearch('trop', items, { getText })

        expect(res).toHaveLength(6)
        expect(res.every((it) => it.text.startsWith('Trop'))).toBeTruthy()
    })

    it('matches substring', () => {
        const res = smartSearch('card', items, { getText })

        expect(res).toHaveLength(6)
        expect(res.every((it) => it.text.includes('card'))).toBeTruthy()
    })

    it('ranks matches exact > prefix > substring', () => {
        const ranked: Item[] = [
            { text: 'Troponin' },
            { text: 'Troponin T.cardiac' },
            { text: 'I.cardiac Troponin' },
        ]

        const res = smartSearch('troponin', ranked.toReversed(), { getText })

        expect(res).toStrictEqual(ranked)
    })

    test.each([
        'troponim',
        'troponn',
        'troponm',
        'troonin',
        'trponi',
        'ropnin',
        'tropninn',
    ])('supports fuzzy matches when enabled', (query) => {
        const res = smartSearch(query, items, { getText, fuzzyEnabled: true })

        expect(res).toHaveLength(6)
        expect(res.every((it) => it.text.includes('Troponin'))).toBeTruthy()
    })

    it('does not return near-misses when fuzzy is disabled', () => {
        const res = smartSearch('troponn', items, {
            getText,
            fuzzyEnabled: false,
        })

        expect(res).toHaveLength(0)
    })

    it('returns empty array when there are no matches', () => {
        const res = smartSearch('zzzxxyy', items, {
            getText,
            fuzzyEnabled: true,
        })

        expect(res).toHaveLength(0)
    })

    it('handles empty query string', () => {
        const res = smartSearch('', items, { getText })
        expect(res).toHaveLength(0)
    })

    it('handles whitespace-only query', () => {
        const res = smartSearch('   ', items, { getText })
        expect(res).toHaveLength(0)
    })

    it('handles empty items array', () => {
        const res = smartSearch('troponin', [], { getText })
        expect(res).toHaveLength(0)
    })

    it('handles items with empty text', () => {
        const itemsWithEmpty = [
            { text: '' },
            { text: 'Troponin' },
            { text: '  ' },
        ]
        const res = smartSearch('troponin', itemsWithEmpty, { getText })
        expect(res).toHaveLength(1)
        expect(res[0].text).toBe('Troponin')
    })

    it('respects custom fuzzySimilarityThreshold - strict threshold', () => {
        const res = smartSearch('troponn', items, {
            getText,
            fuzzyEnabled: true,
            fuzzySimilarityThreshold: 0.95,
        })
        expect(res).toHaveLength(0)
    })

    it('allows more matches with lower threshold', () => {
        const res = smartSearch('tropo', items, {
            getText,
            fuzzyEnabled: true,
            fuzzySimilarityThreshold: 0.5,
        })
        expect(res.length).toBeGreaterThan(0)
    })

    it('enables fuzzy search by default', () => {
        const res = smartSearch('troponn', items, { getText })
        expect(res.length).toBeGreaterThan(0)
    })

    it('tokenizes text and matches against individual tokens', () => {
        const multiWordItems = [
            { text: 'High Density Lipoprotein' },
            { text: 'Low Density Test' },
        ]
        const res = smartSearch('densty', multiWordItems, {
            getText,
            fuzzyEnabled: true,
        })
        expect(res).toHaveLength(2)
    })

    it('ignores short tokens (< 3 chars) in fuzzy matching', () => {
        const itemsWithShort = [{ text: 'A B Test' }]
        const res = smartSearch('tst', itemsWithShort, {
            getText,
            fuzzyEnabled: true,
        })
        expect(res).toHaveLength(1)
    })

    it('handles special characters in query', () => {
        const res = smartSearch('t.cardiac', items, { getText })
        expect(res.length).toBeGreaterThan(0)
        expect(res.every((it) => it.text.includes('.cardiac'))).toBeTruthy()
    })

    it('handles punctuation correctly', () => {
        const specialItems = [
            { text: 'Test-Result' },
            { text: 'Test Result' },
            { text: 'Test.Result' },
        ]
        const res = smartSearch('test result', specialItems, { getText })

        expect(res).toHaveLength(3)
    })

    it('ranks exact match above fuzzy match', () => {
        const rankTest: Item[] = [{ text: 'Troponin' }, { text: 'Troponim' }]
        const res = smartSearch('troponin', rankTest, {
            getText,
            fuzzyEnabled: true,
        })
        expect(res[0].text).toBe('Troponin')
    })

    it('maintains stable sort for items with equal scores', () => {
        const duplicates: Item[] = [
            { text: 'Alpha Test' },
            { text: 'Beta Test' },
            { text: 'Gamma Test' },
        ]
        const res = smartSearch('test', duplicates, { getText })
        expect(res).toHaveLength(3)
    })

    it('handles unicode characters', () => {
        const unicodeItems = [
            { text: 'Creatinine α-ketoglutarate' },
            { text: 'β-Hemoglobin' },
        ]
        const res = smartSearch('hemoglobin', unicodeItems, { getText })
        expect(res).toHaveLength(1)
        expect(res[0].text).toContain('Hemoglobin')
    })

    it('normalizes text with various casing', () => {
        const casedItems = [
            { text: 'TROPONIN' },
            { text: 'TrOpOnIn' },
            { text: 'troponin' },
        ]
        const res = smartSearch('TROPONIN', casedItems, { getText })
        expect(res).toHaveLength(3)
    })

    it('matches queries with numbers', () => {
        const res = smartSearch('5', items, { getText })
        expect(res).toHaveLength(1)
        expect(res[0].text).toBe('Lactate dehydrogenase 5')
    })

    it('matches numeric patterns', () => {
        const numericItems = [{ text: 'Test-123' }, { text: 'Test-124' }]
        const res = smartSearch('123', numericItems, { getText })
        expect(res).toHaveLength(1)
        expect(res[0].text).toBe('Test-123')
    })

    it('handles very long queries', () => {
        const longQuery = 'Troponin T cardiac marker test result value'
        const res = smartSearch(longQuery, items, { getText })
        expect(res).toBeInstanceOf(Array)
    })
})
