"use client";

import { ThemeProvider } from 'next-themes';
import React, { ReactNode } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

function RootProviders({ children }: { children: ReactNode }) {
    const [queryclient] = React.useState(() => new QueryClient({}));
    return (
        <QueryClientProvider client={queryclient}>
            <ThemeProvider
                attribute="class"
                defaultTheme='dark'
                disableTransitionOnChange
            >
                {children}
            </ThemeProvider>
        </QueryClientProvider>
    )
}

export default RootProviders