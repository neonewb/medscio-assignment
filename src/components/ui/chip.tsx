import Image from 'next/image'

type ChipProps = {
    children: React.ReactNode
    icon: 'calendar' | 'flask-round' | 'history' | 'info'
}

export function Chip({ children, icon }: ChipProps) {
    return (
        <div className='bg-foreground/10 px-2.5 py-1 rounded-md'>
            <div className='flex gap-1'>
                <Image src={`/${icon}.svg`} alt={icon} width={20} height={20} />
                {children}
            </div>
        </div>
    )
}
