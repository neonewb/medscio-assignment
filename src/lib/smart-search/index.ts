// not reinventing the wheel
import damerauLevenshtein from 'damerau-levenshtein'

/**
 * This is a simple implementation of exact and fuzzy matching for demo purposes
 * Better to use built-in fuzzy modules (pg_trgm, fuzzystrmatch, or equivalent in your DB)
 */
export function smartSearch<T>(
    query: string,
    items: readonly T[],
    options: {
        getText: (item: T) => string
        fuzzyEnabled?: boolean
        fuzzySimilarityThreshold?: number
    },
): T[] {
    const normalizedQuery = normalizeText(query)

    if (!normalizedQuery) {
        return []
    }

    const {
        getText,
        fuzzyEnabled = true,
        fuzzySimilarityThreshold = 0.7,
    } = options

    const scoredItems = items
        .map((item) =>
            scoreItem(
                item,
                normalizedQuery,
                getText,
                fuzzyEnabled,
                fuzzySimilarityThreshold,
            ),
        )
        .filter((scoredItem) => scoredItem.score > 0)

    return sortByScoreDescending(scoredItems).map(
        (scoredItem) => scoredItem.item,
    )
}

type ScoredItem<T> = {
    item: T
    score: number
}

function scoreItem<T>(
    item: T,
    query: string,
    getText: (item: T) => string,
    fuzzyEnabled: boolean,
    fuzzySimilarityThreshold: number,
): ScoredItem<T> {
    const text = normalizeText(getText(item))

    if (!text) {
        return { item, score: 0 }
    }

    const exactScore = calculateExactMatchScore(text, query)
    const fuzzyScore = fuzzyEnabled
        ? calculateFuzzyScore(text, query, fuzzySimilarityThreshold)
        : 0

    return {
        item,
        score: exactScore + fuzzyScore,
    }
}

const SCORE_WEIGHTS = {
    EXACT_MATCH: 100,
    PREFIX_MATCH: 80,
    SUBSTRING_MATCH: 60,
    FUZZY_MULTIPLIER: 100,
} as const

function calculateExactMatchScore(text: string, query: string): number {
    if (text === query) {
        return SCORE_WEIGHTS.EXACT_MATCH
    }

    if (text.startsWith(query)) {
        return SCORE_WEIGHTS.PREFIX_MATCH
    }

    if (text.includes(query)) {
        return SCORE_WEIGHTS.SUBSTRING_MATCH
    }

    return 0
}

function calculateFuzzyScore(
    text: string,
    query: string,
    threshold: number,
): number {
    const tokens = tokenize(text)
    const bestSimilarity = findBestTokenSimilarity(tokens, query)

    return bestSimilarity >= threshold
        ? bestSimilarity * SCORE_WEIGHTS.FUZZY_MULTIPLIER
        : 0
}

function findBestTokenSimilarity(tokens: string[], query: string): number {
    let bestSimilarity = 0

    for (const token of tokens) {
        if (token.length < 3) {
            continue
        }

        const { similarity } = damerauLevenshtein(query, token)
        bestSimilarity = Math.max(bestSimilarity, similarity)
    }

    return bestSimilarity
}

function normalizeText(text: string): string {
    return text
        .trim()
        .toLowerCase()
        .replace(/[^\w\s]/gu, ' ')
        .replace(/\s+/g, ' ')
        .trim()
}

function tokenize(text: string): string[] {
    return text.split(/\W+/u).filter(Boolean)
}

function sortByScoreDescending<T>(items: ScoredItem<T>[]): ScoredItem<T>[] {
    return items.sort((a, b) => b.score - a.score)
}
