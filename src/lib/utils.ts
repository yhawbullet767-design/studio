import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { SensorReading } from "@/lib/mock-data";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function exportToCsv(data: SensorReading[], filename: string) {
  if (data.length === 0) {
    console.warn("No data to export.");
    return;
  }
  const headers = "timestamp,datetime,temperature,humidity,soil_moisture_percent,soil_moisture_raw";
  const rows = data.map(row => 
    [row.timestamp, `"${row.datetime}"`, row.temperature, row.humidity, row.soil_moisture_percent, row.soil_moisture_raw].join(',')
  );
  const csvContent = [headers, ...rows].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement("a");
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
