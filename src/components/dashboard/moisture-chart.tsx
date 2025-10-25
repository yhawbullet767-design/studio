"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import { ChartTooltipContent, ChartTooltip, ChartContainer } from "@/components/ui/chart"
import type { SensorReading } from "@/lib/mock-data"
import { Skeleton } from "@/components/ui/skeleton";

interface MoistureChartProps {
    data: SensorReading[];
    isLoading: boolean;
}

export default function MoistureChart({ data, isLoading }: MoistureChartProps) {
    if (isLoading) {
        return <Skeleton className="h-[350px] w-full" />;
    }

    if (!data.length) {
        return <div className="flex h-[350px] w-full items-center justify-center text-muted-foreground">Waiting for data...</div>;
    }

    const chartConfig = {
        soil_moisture_percent: {
            label: "Soil Moisture",
            color: "hsl(var(--chart-1))",
        },
    }

    return (
        <ChartContainer config={chartConfig} className="h-[350px] w-full">
            <ResponsiveContainer>
                <LineChart
                    data={data}
                    margin={{
                        top: 5,
                        right: 10,
                        left: -10,
                        bottom: 0,
                    }}
                >
                    <CartesianGrid vertical={false} strokeDasharray="3 3" />
                    <XAxis
                        dataKey="datetime"
                        tickFormatter={(value) => new Date(value).toLocaleTimeString()}
                        tickLine={false}
                        axisLine={false}
                    />
                    <YAxis
                        domain={[0, 100]}
                        unit="%"
                    />
                    <Tooltip
                        cursor={false}
                        content={<ChartTooltipContent
                            indicator="dot"
                            formatter={(value, name) => `${value}%`}
                        />}
                    />
                    <Line
                        dataKey="soil_moisture_percent"
                        type="monotone"
                        stroke="hsl(var(--chart-1))"
                        strokeWidth={2}
                        dot={false}
                    />
                </LineChart>
            </ResponsiveContainer>
        </ChartContainer>
    )
}
