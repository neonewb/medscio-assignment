'use client'

import { useTranslations } from 'next-intl'
import { Chip } from '@/components/ui/chip'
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
        <article className='bg-foreground/10 backdrop-blur rounded-lg shadow-lg border border-foreground/20 overflow-hidden transition-shadow duration-200 p-4'>
            <div className='flex flex-col gap-4 mb-3'>
                <Typography Tag='h3' size='xl' weight='semibold'>
                    {terminology.component}
                </Typography>
                <div className='flex flex-wrap items-center gap-2'>
                    <Chip icon='calendar'>
                        <Typography size='sm' weight='semibold'>
                            {formattedDate}
                        </Typography>
                    </Chip>
                    <Chip icon='flask-round'>
                        <Typography size='sm' weight='semibold'>
                            {terminology.class}
                        </Typography>
                    </Chip>
                    <Chip icon='info'>
                        <Typography size='sm'>{t('loinc')}</Typography>
                        <Typography
                            size='sm'
                            weight='semibold'
                            className='ml-1'
                        >
                            {terminology.id}
                        </Typography>
                    </Chip>
                    <Chip icon='history'>
                        <Typography size='sm'>{t('version')}</Typography>
                        <Typography
                            size='sm'
                            weight='semibold'
                            className='block ml-1'
                        >
                            {terminology.version}
                        </Typography>
                    </Chip>
                </div>
            </div>
            <Typography size='xl' weight='semibold'>
                {terminology.longCommonName}
            </Typography>
        </article>
    )
}
