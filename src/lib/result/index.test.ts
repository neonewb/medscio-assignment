import { Result } from '.'

describe('Result', () => {
    it('ok should create a successful result', () => {
        const res = Result.ok(42)

        expect(res).toStrictEqual({
            ok: true,
            value: 42,
        })
    })

    it('ok should create a successful void result', () => {
        const res = Result.ok()

        expect(res).toStrictEqual({
            ok: true,
            value: undefined,
        })
    })

    it('err should create an error result', () => {
        const res = Result.err('Something went wrong')

        expect(res).toStrictEqual({
            ok: false,
            error: 'Something went wrong',
        })
    })
})
