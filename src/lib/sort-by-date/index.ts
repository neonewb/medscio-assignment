export function sortByDate<T extends Record<string, unknown>>(
    items: T[],
    dateKey: keyof T,
    order: 'asc' | 'desc' = 'desc',
): T[] {
    return items.toSorted((a, b) => {
        const aTime = Date.parse(String(a[dateKey]))
        const bTime = Date.parse(String(b[dateKey]))
        return order === 'asc' ? aTime - bTime : bTime - aTime
    })
}
