'use client'

import { useTranslations } from 'next-intl'
import { Typography } from '@/components/ui/typography'
import type { Terminology } from '@/types'

type LabTestCardProps = {
    terminology: Terminology
}

export function LabTestCard({ terminology }: LabTestCardProps) {
    const t = useTranslations('HomePage')
    const date = new Date(terminology.activeSince)
    const formattedDate = date.toLocaleString('nl-NL', {
        dateStyle: 'medium',
        timeStyle: 'short',
    })

    return (
        <article className='bg-foreground/10 backdrop-blur rounded-lg shadow-lg border border-foreground/20 overflow-hidden hover:shadow-xl transition-shadow duration-200'>
            <div className='p-4'>
                <div className='flex justify-between flex-col sm:flex-row items-start gap-4 mb-3'>
                    <div className='flex-1'>
                        <Typography
                            Tag='h3'
                            size='xl'
                            weight='semibold'
                            className='leading-tight'
                        >
                            {terminology.longCommonName}
                        </Typography>
                    </div>
                    <div className='shrink-0 text-right'>
                        <Typography
                            size='sm'
                            weight='semibold'
                            className='mr-2'
                        >
                            {formattedDate}
                        </Typography>
                    </div>
                </div>
                <div className='flex flex-wrap items-center gap-2'>
                    <Chip>
                        <Typography size='sm' weight='semibold'>
                            {terminology.class}
                        </Typography>
                    </Chip>
                    <Chip>
                        <Typography size='sm' weight='semibold'>
                            {terminology.component}
                        </Typography>
                    </Chip>
                    <Chip>
                        <Typography size='sm'>{t('loinc')}</Typography>
                        <Typography
                            size='sm'
                            weight='semibold'
                            className='ml-1'
                        >
                            {terminology.id}
                        </Typography>
                    </Chip>
                    <Chip>
                        <Typography size='sm'>{t('version')}</Typography>
                        <Typography
                            size='sm'
                            weight='semibold'
                            className='ml-1'
                        >
                            {terminology.version}
                        </Typography>
                    </Chip>
                </div>
            </div>
        </article>
    )
}

function Chip({ children }: { children: React.ReactNode }) {
    return (
        <div className='bg-foreground/10 px-2.5 py-1 rounded-md'>
            {children}
        </div>
    )
}
