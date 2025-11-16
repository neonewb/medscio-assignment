export type OkResult<T> = {
    readonly ok: true
    readonly value: T
}

export type ErrorResult<E> = {
    readonly ok: false
    readonly error: E
}

export type Result<T, E> = OkResult<T> | ErrorResult<E>

export function ok(): OkResult<void>
export function ok<T>(value: T): OkResult<T>
export function ok<T>(value?: T): OkResult<T> | OkResult<void> {
    return {
        ok: true as const,
        value: value as T,
    }
}

export function err<E>(error: E): ErrorResult<E> {
    return {
        ok: false as const,
        error,
    }
}

export const Result = {
    ok,
    err,
}
