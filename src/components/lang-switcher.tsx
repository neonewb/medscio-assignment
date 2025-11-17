'use client'

import Image from 'next/image'
import { useTransition } from 'react'
import { setLocale } from '@/lib/set-locale'
import type { Locale } from '@/types'
import { Typography } from '@/components/ui/typography'

type LocaleConfig = {
    code: Locale
    flag: string
    label: string
}

const locales: LocaleConfig[] = [
    { code: 'nl', flag: '/flag-nl.svg', label: 'NL' },
    { code: 'en', flag: '/flag-gb.svg', label: 'EN' },
]

export function LangSwitcher({ currentLocale }: { currentLocale: string }) {
    const [isPending, startTransition] = useTransition()

    const handleLocaleChange = (locale: Locale) => {
        startTransition(async () => {
            await setLocale(locale)
            window.location.reload()
        })
    }

    return (
        <div className='flex items-center gap-4'>
            {locales.map((locale) => (
                <button
                    type='button'
                    key={locale.code}
                    onClick={() => handleLocaleChange(locale.code)}
                    disabled={isPending || currentLocale === locale.code}
                    className={`
                        relative flex items-center justify-center gap-2
                        disabled:cursor-not-allowed hover:cursor-pointer
                    `}
                    title={locale.label}
                    aria-label={`Switch to ${locale.label}`}
                >
                    <Image
                        src={locale.flag}
                        alt={locale.label}
                        width={20}
                        height={15}
                    />
                    <Typography
                        className='inline-block'
                        color='text'
                        hoverColor='accent'
                        weight='semibold'
                    >
                        {locale.label}
                    </Typography>
                </button>
            ))}
        </div>
    )
}
