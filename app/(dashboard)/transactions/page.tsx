'use client';

import { DateRangePicker } from '@/components/ui/date-range-picker';
import { MAX_DATE_RANGE_DAYS } from '@/lib/constants';
import { differenceInDays, startOfWeek } from 'date-fns';
import React, { useState } from 'react'
import { toast } from 'sonner';
import TransactionTable from './_components/TransactionTable';
import { date } from 'zod';

function page() {
    const [dateRange, setDateRange] = useState<{ from: Date, to: Date }>({
        from: startOfWeek(new Date()),
        to: new Date()
    })

    return (
        <>
            <div className="border-b bg-background">
                <div className="container mx-auto px-4 sm:px-6">
                    <div className="flex flex-col gap-2 py-6 sm:py-8 md:flex-row md:items-end md:justify-between">
                        <h1 className="text-3xl font-bold tracking-tight">
                            Transaction history
                        </h1>

                        <DateRangePicker
                            initialDateFrom={dateRange.from}
                            initialDateTo={dateRange.to}
                            showCompare={false}
                            onUpdate={values => {
                                const { from, to } = values.range
                                // si no estan las dos fechas, no se realiza
                                if (!from || !to) return

                                if (differenceInDays(to, from) > MAX_DATE_RANGE_DAYS) {
                                    toast.error(`The selected date range is too big. Max allowed range is ${MAX_DATE_RANGE_DAYS} days!`)
                                    return
                                }

                                setDateRange({ from, to })
                            }}
                        />
                    </div>
                </div>
            </div>

            <div className='container'>
                <TransactionTable from={dateRange.from} to={dateRange.to} />
            </div>
        </>
    )
}

export default page