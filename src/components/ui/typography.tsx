import cn from 'clsx'
import type { ReactNode } from 'react'

type Color = 'primary' | 'text' | 'accent'
type Weight = 'normal' | 'medium' | 'semibold' | 'bold'
type FontSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
type Tag = 'h1' | 'h2' | 'h3' | 'p' | 'span'

const colorClass: Record<Color, string> = {
    primary: 'text-[var(--foreground)]',
    text: 'text-[var(--text)]',
    accent: 'text-[var(--accent)]',
}

const hoverColorClass: Record<Color, string> = {
    primary: 'hover:text-[var(--foreground)]',
    text: 'hover:text-[var(--text)]',
    accent: 'hover:text-[var(--accent)]',
}

const weightClass: Record<Weight, string> = {
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
}

const fontSizeClass: Record<FontSize, string> = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-md',
    lg: 'text-lg',
    xl: 'text-xl',
}

type TypographyProps = {
    children: ReactNode
    color?: Color
    hoverColor?: Color | null
    weight?: Weight
    size?: FontSize
    className?: string
    Tag?: Tag
}

export function Typography({
    children,
    color = 'primary',
    hoverColor = null,
    weight = 'normal',
    size = 'md',
    className = '',
    Tag = 'span',
}: TypographyProps) {
    return (
        <Tag
            className={cn(
                className,
                color && colorClass[color],
                hoverColor && hoverColorClass[hoverColor],
                weight && weightClass[weight],
                size && fontSizeClass[size],
                'transition-all duration-200',
            )}
        >
            {children}
        </Tag>
    )
}
