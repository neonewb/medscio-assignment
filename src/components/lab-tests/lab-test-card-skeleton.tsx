export function LabTestCardSkeleton() {
    return (
        <article className='bg-foreground/10 backdrop-blur rounded-lg shadow-lg border border-foreground/20 overflow-hidden animate-pulse p-4'>
            <div className='flex flex-col gap-4 mb-3'>
                {/* Component title skeleton */}
                <div className='h-7 bg-foreground/20 rounded w-32' />

                {/* Metadata chips section */}
                <div className='flex flex-wrap items-center gap-2'>
                    {/* Calendar chip skeleton */}
                    <div className='h-7 bg-foreground/20 rounded w-32' />
                    {/* Flask chip skeleton */}
                    <div className='h-7 bg-foreground/20 rounded w-24' />
                    {/* Info/LOINC chip skeleton */}
                    <div className='h-7 bg-foreground/20 rounded w-24' />
                    {/* History/Version chip skeleton */}
                    <div className='h-7 bg-foreground/20 rounded w-24' />
                </div>
            </div>
            {/* Long common name skeleton */}
            <div className='h-28 sm:h-14 lg:h-7 bg-foreground/20 rounded w-full' />
        </article>
    )
}
