import React, { ReactNode } from 'react'

function layout({ children }: { children: ReactNode }) {
    return (
        <div className="relative flex min-h-dvh w-full flex-col items-center justify-center px-4 py-8 sm:py-12">
            {children}
        </div>
    )
}

export default layout
