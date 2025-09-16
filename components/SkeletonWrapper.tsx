import React, { ReactNode } from 'react'
import { Skeleton } from './ui/skeleton'
import { cn } from '@/lib/utils'

function SkeletonWrapper({
    children,
    isLoading,
    fullWidtth = true
}: {
    children: ReactNode,
    isLoading: boolean,
    fullWidtth?: boolean
}) {
    if (!isLoading) return children
    return (
        <Skeleton className={cn(
            fullWidtth && "w-full"
        )}>
            <div className='opacity-0'>
                {children}
            </div>
        </Skeleton>
    )
}

export default SkeletonWrapper