import { debounce } from './index'

describe('debounce', () => {
    beforeEach(() => {
        jest.useFakeTimers()
    })

    afterEach(() => {
        jest.runOnlyPendingTimers()
        jest.useRealTimers()
    })

    it('should debounce function calls', () => {
        const mockFn = jest.fn()
        const debouncedFn = debounce(mockFn, 300)

        debouncedFn('test1')
        debouncedFn('test2')
        debouncedFn('test3')

        expect(mockFn).not.toHaveBeenCalled()

        jest.advanceTimersByTime(300)

        expect(mockFn).toHaveBeenCalledTimes(1)
        expect(mockFn).toHaveBeenCalledWith('test3')
    })

    it('should call the function after the specified delay', () => {
        const mockFn = jest.fn()
        const debouncedFn = debounce(mockFn, 500)

        debouncedFn('test')

        expect(mockFn).not.toHaveBeenCalled()

        jest.advanceTimersByTime(499)
        expect(mockFn).not.toHaveBeenCalled()

        jest.advanceTimersByTime(1)
        expect(mockFn).toHaveBeenCalledTimes(1)
        expect(mockFn).toHaveBeenCalledWith('test')
    })

    it('should reset the timer on subsequent calls', () => {
        const mockFn = jest.fn()
        const debouncedFn = debounce(mockFn, 300)

        debouncedFn('test1')
        jest.advanceTimersByTime(100)

        debouncedFn('test2')
        jest.advanceTimersByTime(100)

        debouncedFn('test3')
        jest.advanceTimersByTime(100)

        expect(mockFn).not.toHaveBeenCalled()

        jest.advanceTimersByTime(200)

        expect(mockFn).toHaveBeenCalledTimes(1)
        expect(mockFn).toHaveBeenCalledWith('test3')
    })

    it('should handle multiple arguments', () => {
        const mockFn = jest.fn()
        const debouncedFn = debounce(mockFn, 300)

        debouncedFn('arg1', 'arg2', 'arg3')

        jest.advanceTimersByTime(300)

        expect(mockFn).toHaveBeenCalledTimes(1)
        expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2', 'arg3')
    })

    it('should allow multiple invocations after delay', () => {
        const mockFn = jest.fn()
        const debouncedFn = debounce(mockFn, 300)

        debouncedFn('first')
        jest.advanceTimersByTime(300)
        expect(mockFn).toHaveBeenCalledTimes(1)
        expect(mockFn).toHaveBeenCalledWith('first')

        debouncedFn('second')
        jest.advanceTimersByTime(300)
        expect(mockFn).toHaveBeenCalledTimes(2)
        expect(mockFn).toHaveBeenCalledWith('second')
    })

    it('should handle zero delay', () => {
        const mockFn = jest.fn()
        const debouncedFn = debounce(mockFn, 0)

        debouncedFn('test')

        expect(mockFn).not.toHaveBeenCalled()

        jest.advanceTimersByTime(0)

        expect(mockFn).toHaveBeenCalledTimes(1)
        expect(mockFn).toHaveBeenCalledWith('test')
    })
})
