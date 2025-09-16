"use client";

import { GetBalanceStatsResponseType } from '@/app/api/stats/balance/route';
import SkeletonWrapper from '@/components/SkeletonWrapper';
import { Card } from '@/components/ui/card';
import { UserSettings } from '@/lib/generated/prisma';
import { DateToUTCDate, GetFormatterForCurrency } from '@/lib/helpers';
import { useQuery } from '@tanstack/react-query';
import { TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import React, { ReactNode, useCallback, useMemo } from 'react'
import CountUp from "react-countup"

interface Props {
    from: Date,
    userSettings: UserSettings
    to: Date,
}

function StatsCards({ userSettings, from, to }: Props) {
    const statsQuery = useQuery<GetBalanceStatsResponseType>({
        queryKey: ["overview", "stats", from, to],
        queryFn: () => fetch(
            `/api/stats/balance?from=${DateToUTCDate(from)}&to=${DateToUTCDate(to)}`
        ).then((response) => response.json())
    })

    const formatter = useMemo(() => {
        return GetFormatterForCurrency(userSettings.currency)
    }, [userSettings.currency])

    const income = statsQuery.data?.income || 0
    const expense = statsQuery.data?.expense || 0

    const balance = income - expense

    return (
        <div className='relative flex w-full flex-wrap gap-2 md:flex-nowrap'>
            <SkeletonWrapper isLoading={statsQuery.isFetching}>
                <StatCard
                    formatter={formatter}
                    value={income}
                    title="Income"
                    icon={
                        <IconBadge className="bg-emerald-400/10">
                            <TrendingUp size={28} className="text-emerald-500" />
                        </IconBadge>
                    }
                />
            </SkeletonWrapper>

            <SkeletonWrapper isLoading={statsQuery.isFetching}>
                <StatCard
                    formatter={formatter}
                    value={expense}
                    title="Expense"
                    icon={
                        <IconBadge className="bg-red-400/10">
                            <TrendingDown size={28} className="text-red-500" />
                        </IconBadge>
                    }
                />
            </SkeletonWrapper>

            <SkeletonWrapper isLoading={statsQuery.isFetching}>
                <StatCard
                    formatter={formatter}
                    value={balance}
                    title="Balance"
                    icon={
                        <IconBadge className="bg-violet-400/10">
                            <Wallet size={28} className="text-violet-500" />
                        </IconBadge>
                    }
                />
            </SkeletonWrapper>

        </div>
    )
}

export default StatsCards

function StatCard({ formatter, value, title, icon }: {
    formatter: Intl.NumberFormat
    icon: ReactNode
    title: string
    value: number
}) {
    const formatFn = useCallback((value: number) => {
        return formatter.format(value)
    }, [formatter])

    return (
        <Card className="flex flex-row h-24 w-full items-start gap-4 p-4">
            {icon}
            <div className="flex flex-col justify-between">
                <p className="text-muted-foreground">{title}</p>
                <CountUp
                    preserveValue
                    redraw={false}
                    end={value}
                    decimals={2}
                    formattingFn={formatFn}
                    className="text-2xl font-semibold"
                />
            </div>
        </Card>

    )
}

function IconBadge({
    children,
    className = "",
}: { children: React.ReactNode; className?: string }) {
    return (
        <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${className}`} >
            {children}
        </div>
    );
}
