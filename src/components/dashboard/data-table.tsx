"use client"

import * as React from "react"
import { addDays, format } from "date-fns"
import type { DateRange } from "react-day-picker"

import type { SensorReading } from "@/lib/mock-data"
import { exportToCsv } from "@/lib/utils"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DatePickerWithRange } from "@/components/ui/date-picker-with-range"
import { Download, Search, Sparkles } from "lucide-react"
import { Skeleton } from "../ui/skeleton"

interface DataTableProps {
  data: SensorReading[];
  isLoading: boolean;
}

const ITEMS_PER_PAGE = 10;

export default function DataTable({ data, isLoading }: DataTableProps) {
  const [currentPage, setCurrentPage] = React.useState(1);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>()

  const filteredData = React.useMemo(() => {
    return data
      .filter(item => {
        const itemDate = new Date(item.datetime);
        const from = dateRange?.from;
        const to = dateRange?.to;
        if (from && itemDate < from) return false;
        if (to && itemDate > addDays(to, 1)) return false; // include the whole 'to' day
        return true;
      })
      .filter(item => {
        if (!searchTerm) return true;
        const searchLower = searchTerm.toLowerCase();
        return (
          item.datetime.toLowerCase().includes(searchLower) ||
          item.temperature.toString().includes(searchLower) ||
          item.humidity.toString().includes(searchLower) ||
          item.soil_moisture_percent.toString().includes(searchLower)
        );
      });
  }, [data, searchTerm, dateRange]);

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );
  
  const handleExport = () => {
    const now = new Date();
    const timestamp = `${now.getFullYear()}${(now.getMonth() + 1).toString().padStart(2, '0')}${now.getDate().toString().padStart(2, '0')}_${now.getHours().toString().padStart(2, '0')}${now.getMinutes().toString().padStart(2, '0')}${now.getSeconds().toString().padStart(2, '0')}`;
    exportToCsv(data, `sensor_data_${timestamp}.csv`);
  };

  const handleAiDateSuggest = () => {
    // This is a placeholder for a real AI call.
    // In a real app, you might call a Genkit flow here.
    const today = new Date();
    const sevenDaysAgo = addDays(today, -7);
    setDateRange({ from: sevenDaysAgo, to: today });
  };


  React.useEffect(() => {
    // Reset to first page when filters change
    setCurrentPage(1);
  }, [searchTerm, dateRange]);


  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <CardTitle>Sensor History</CardTitle>
                <CardDescription>Browse and export all recorded sensor data.</CardDescription>
            </div>
            <Button onClick={handleExport} size="lg" disabled={data.length === 0}>
                <Download className="mr-2 h-5 w-5" />
                Export All Data to CSV
            </Button>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-2 pt-4">
            <div className="relative w-full md:w-auto flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search readings..."
                    className="pl-8 sm:w-[300px] md:w-[200px] lg:w-[300px]"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <div className="flex gap-2 w-full md:w-auto">
                <DatePickerWithRange date={dateRange} setDate={setDateRange} />
                <Button variant="outline" size="icon" onClick={handleAiDateSuggest}>
                    <Sparkles className="h-4 w-4 text-accent" />
                    <span className="sr-only">AI Suggest Date Range</span>
                </Button>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
            <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Datetime</TableHead>
                    <TableHead className="text-right">Temperature (°C)</TableHead>
                    <TableHead className="text-right">Humidity (%)</TableHead>
                    <TableHead className="text-right">Soil Moisture (%)</TableHead>
                    <TableHead className="text-right">Soil Moisture (Raw)</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {isLoading && (
                    Array.from({ length: 5 }).map((_, i) => (
                        <TableRow key={i}>
                            <TableCell colSpan={5}>
                                <Skeleton className="h-8 w-full"/>
                            </TableCell>
                        </TableRow>
                    ))
                )}
                {!isLoading && paginatedData.length > 0 ? (
                    paginatedData.map((item) => (
                        <TableRow key={item.id}>
                            <TableCell>{format(new Date(item.datetime), "PPP p")}</TableCell>
                            <TableCell className="text-right">{item.temperature.toFixed(2)}</TableCell>
                            <TableCell className="text-right">{item.humidity.toFixed(2)}</TableCell>
                            <TableCell className="text-right">{item.soil_moisture_percent.toFixed(2)}</TableCell>
                            <TableCell className="text-right">{item.soil_moisture_raw}</TableCell>
                        </TableRow>
                    ))
                ) : (
                    !isLoading && (
                        <TableRow>
                            <TableCell colSpan={5} className="h-24 text-center">
                                No results found.
                            </TableCell>
                        </TableRow>
                    )
                )}
            </TableBody>
            </Table>
        </div>
        <div className="flex items-center justify-end space-x-2 py-4">
            <span className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages > 0 ? totalPages : 1}
            </span>
            <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
            >
            Previous
            </Button>
            <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages || totalPages === 0}
            >
            Next
            </Button>
      </div>
      </CardContent>
    </Card>
  )
}
