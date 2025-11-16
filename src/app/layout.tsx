import { Wix_Madefor_Text } from 'next/font/google'
import { getLocale, getTranslations } from 'next-intl/server'
import './globals.css'
import { NextIntlClientProvider } from 'next-intl'
import { Header } from '@/components/header'

const wixMadeforText = Wix_Madefor_Text({
    variable: '--wix-madefor-text',
    subsets: ['latin'],
})

export async function generateMetadata() {
    const locale = await getLocale()
    const t = await getTranslations({
        locale,
        namespace: 'HomePage',
    })

    return {
        title: t('metaTitle'),
        description: t('metaDescription'),
    }
}

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    const locale = await getLocale()

    return (
        <html lang={locale}>
            <body
                className={`${wixMadeforText.variable} antialiased font-sans`}
            >
                <NextIntlClientProvider>
                    <Header locale={locale} />
                    {children}
                </NextIntlClientProvider>
            </body>
        </html>
    )
}
