'use client'

import type { ComponentPropsWithoutRef } from 'react'
import { Typography } from '@/components/ui/typography'

type InputProps = {
    label: string
    value: string
    id: string
    setValue: (value: string) => void
} & Omit<ComponentPropsWithoutRef<'input'>, 'value' | 'onChange'>

export function Input({ label, value, setValue, id, ...rest }: InputProps) {
    return (
        <div>
            <label htmlFor={id} className='block mb-2'>
                <Typography weight='semibold' size='lg'>
                    {label}
                </Typography>
            </label>
            <input
                id={id}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className='w-full px-4 py-2 h-11 bg-white/10 border border-white/20 text-foreground placeholder-white/50 rounded-md focus:ring-2 focus:ring-accent focus:border-transparent focus:outline-none'
                {...rest}
            />
        </div>
    )
}
