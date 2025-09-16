import Navbar from '@/components/Navbar'
import React, { ReactNode } from 'react'

function layout({ children }: { children: ReactNode }) {
    return (
        <div className='relative flex h-screen w-full flex-col'>
            <Navbar />
            <main className='app-container w-full flex-1'>
                {children}
            </main>
        </div>
    )
}

export default layout