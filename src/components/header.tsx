import Image from 'next/image'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { LangSwitcher } from '@/components/lang-switcher'
import { Typography } from '@/components/ui/typography'

export async function Header({ locale }: { locale: string }) {
    const t = await getTranslations({
        locale,
        namespace: 'HomePage',
    })

    return (
        <header className='container mx-auto px-4 py-4 flex items-center justify-between h-(--header-height)'>
            <Link href='/' className='inline-block'>
                <Image
                    src='/logo-white-green.svg'
                    alt='Medscio Logo'
                    width={170}
                    height={42}
                    priority
                    className='max-sm:w-[100px] max-sm:h-[25px]'
                />
            </Link>
            <Typography
                color='accent'
                size='lg'
                weight='semibold'
                className='hidden sm:block'
            >
                {t('headerTitle')}
            </Typography>
            <LangSwitcher currentLocale={locale} />
        </header>
    )
}
