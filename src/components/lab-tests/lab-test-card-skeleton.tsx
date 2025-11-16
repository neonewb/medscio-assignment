export function LabTestCardSkeleton() {
    return (
        <article className='bg-foreground/10 backdrop-blur rounded-lg shadow-lg border border-foreground/20 overflow-hidden animate-pulse'>
            <div className='p-4'>
                {/* Header section with title and date */}
                <div className='flex flex-col sm:flex-row justify-between gap-4 mb-3'>
                    <div className='flex-1'>
                        {/* Title skeleton */}
                        <div className='h-[100px] sm:h-[50px] lg:h-[25px] bg-foreground/20 rounded w-3/4 max-sm:w-full' />
                    </div>
                    <div className='shrink-0 text-right'>
                        {/* Date/Time skeleton */}
                        <div className='h-5 bg-foreground/20 rounded w-35 mr-2' />
                    </div>
                </div>

                {/* Metadata section */}
                <div className='flex flex-wrap items-center gap-2'>
                    {/* Class chip skeleton */}
                    <div className='bg-foreground/10 rounded-md'>
                        <div className='h-8 bg-foreground/20 rounded w-17' />
                    </div>
                    {/* Component chip skeleton */}
                    <div className='bg-foreground/10 rounded-md'>
                        <div className='h-8 bg-foreground/20 rounded w-35' />
                    </div>
                    {/* LOINC chip skeleton */}
                    <div className='bg-foreground/10 rounded-md'>
                        <div className='h-8 bg-foreground/20 rounded w-36' />
                    </div>
                    {/* Version chip skeleton */}
                    <div className='bg-foreground/10 rounded-md'>
                        <div className='h-8 bg-foreground/20 rounded w-27' />
                    </div>
                </div>
            </div>
        </article>
    )
}
