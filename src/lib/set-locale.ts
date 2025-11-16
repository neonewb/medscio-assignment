'use server'

import { cookies } from 'next/headers'
import type { Locale } from '@/types'

export async function setLocale(locale: Locale) {
    const store = await cookies()
    store.set('locale', locale, {
        path: '/',
        maxAge: 31536000, // 1 year
    })
}
