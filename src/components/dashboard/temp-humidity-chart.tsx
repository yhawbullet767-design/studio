"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import { ChartTooltipContent, ChartTooltip, ChartContainer } from "@/components/ui/chart"
import type { SensorReading } from "@/lib/mock-data"
import { Skeleton } from "@/components/ui/skeleton";

interface TempHumidityChartProps {
    data: SensorReading[];
    isLoading: boolean;
}

export default function TempHumidityChart({ data, isLoading }: TempHumidityChartProps) {
    if (isLoading) {
        return <Skeleton className="h-[350px] w-full" />;
    }

    if (!data.length) {
        return <div className="flex h-[350px] w-full items-center justify-center text-muted-foreground">Waiting for data...</div>;
    }

    const chartConfig = {
        temperature: {
            label: "Temperature (°C)",
            color: "hsl(var(--chart-1))",
        },
        humidity: {
            label: "Humidity (%)",
            color: "hsl(var(--chart-2))",
        },
    }

    return (
        <ChartContainer config={chartConfig} className="h-[350px] w-full">
            <ResponsiveContainer>
                <LineChart
                    data={data}
                    margin={{
                        top: 5,
                        right: 20,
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
                        yAxisId="left"
                        domain={[10, 35]}
                        unit="°C"
                        stroke="hsl(var(--chart-1))"
                    />
                    <YAxis
                        yAxisId="right"
                        orientation="right"
                        domain={[20, 100]}
                        unit="%"
                        stroke="hsl(var(--chart-2))"
                    />
                    <Tooltip
                        cursor={false}
                        content={<ChartTooltipContent indicator="dot" />}
                    />
                    <Line
                        yAxisId="left"
                        dataKey="temperature"
                        type="monotone"
                        stroke="hsl(var(--chart-1))"
                        strokeWidth={2}
                        dot={false}
                    />
                    <Line
                        yAxisId="right"
                        dataKey="humidity"
                        type="monotone"
                        stroke="hsl(var(--chart-2))"
                        strokeWidth={2}
                        dot={false}
                    />
                </LineChart>
            </ResponsiveContainer>
        </ChartContainer>
    )
}
