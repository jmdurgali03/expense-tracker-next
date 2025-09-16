import { CurrencyComboBox } from '@/components/CurrencyComboBox'
import Logo from '@/components/Logo'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { currentUser } from '@clerk/nextjs/server'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import React from 'react'

async function page() {
    const user = await currentUser()
    if (!user) redirect('/sign-in')

    return (
        <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-6 sm:gap-8">
            <div className="px-1">
                <h1 className="text-center text-2xl sm:text-3xl leading-tight">
                    Welcome, <span className="ml-2 font-bold">{user.firstName}! 👋</span>
                </h1>
                <h2 className="mt-4 text-center text-sm sm:text-base text-muted-foreground">
                    Let&apos;s get started by setting up your profile
                </h2>
                <h3 className="mt-2 text-center text-xs sm:text-sm text-muted-foreground">
                    You can change these settings at any time
                </h3>
            </div>

            <Separator className="w-full" />

            <Card className="w-full">
                <CardHeader>
                    <CardTitle>Currency</CardTitle>
                    <CardDescription>
                        Set your default currency for transactions.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <CurrencyComboBox />
                </CardContent>
            </Card>

            <Separator className="w-full" />

            <Button className="w-full text-sm sm:text-base" asChild>
                <Link href="/">I&apos;m done! Take me to my dashboard</Link>
            </Button>

            <div className="mt-10">
                <Logo />
            </div>
        </div>
    )
}

export default page
