'use client'

import { Typography } from '@/components/ui/typography'

type SelectProps = {
    id: string
    label: string
    value: string
    onChange: (value: string) => void
    options: { value: string; label: string }[]
}

export function Select({ id, label, value, onChange, options }: SelectProps) {
    return (
        <div>
            <label htmlFor={id} className='block mb-2'>
                <Typography weight='semibold' size='lg'>
                    {label}
                </Typography>
            </label>
            <select
                id={id}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className='w-full px-4 py-2 h-11 bg-white/10 border border-white/20 text-foreground rounded-md focus:ring-2 focus:ring-accent focus:border-transparent focus:outline-none'
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    )
}
