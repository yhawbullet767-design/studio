"use client";

import { useEffect } from 'react';
import useSensorData from "@/hooks/use-sensor-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Droplets, Leaf, Thermometer } from "lucide-react";
import FirebaseConnect from "@/components/dashboard/firebase-connect";
import StatCard from "@/components/dashboard/stat-card";
import TempHumidityChart from "@/components/dashboard/temp-humidity-chart";
import MoistureChart from "@/components/dashboard/moisture-chart";
import DataTable from "@/components/dashboard/data-table";

export default function Home() {
  const { data, chartData, latestReading, isConnected, isLoading, connect } = useSensorData();

  useEffect(() => {
    // Automatically connect on component mount
    if (!isConnected && !isLoading) {
      connect("bull-project-4a2ee");
    }
  }, [connect, isConnected, isLoading]);


  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="border-b">
        <div className="flex h-16 items-center px-4 md:px-8">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-primary mr-2"><path d="M5 12s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z"></path><path d="M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"></path><path d="M20.94 11A8.992 8.992 0 0 0 12 5a9.01 9.01 0 0 0-9 7c0 2.06.69 3.94 1.86 5.43"></path></svg>
          <h1 className="text-2xl font-bold tracking-tight">SensorStats Live</h1>
        </div>
      </div>
      <div className="flex flex-col gap-8 p-4 md:p-8">
        <FirebaseConnect
          isConnected={isConnected}
          isLoading={isLoading}
          projectId="bull-project-4a2ee"
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <StatCard
            title="Temperature"
            value={latestReading?.temperature}
            unit="°C"
            icon={<Thermometer className="h-5 w-5 text-muted-foreground" />}
            isLoading={isLoading || !isConnected}
          />
          <StatCard
            title="Humidity"
            value={latestReading?.humidity}
            unit="%"
            icon={<Droplets className="h-5 w-5 text-muted-foreground" />}
            isLoading={isLoading || !isConnected}
          />
          <StatCard
            title="Soil Moisture"
            value={latestReading?.soil_moisture_percent}
            unit="%"
            icon={<Leaf className="h-5 w-5 text-muted-foreground" />}
            isLoading={isLoading || !isConnected}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <CardHeader>
              <CardTitle>Temperature & Humidity</CardTitle>
            </CardHeader>
            <CardContent>
              <TempHumidityChart data={chartData} isLoading={isLoading || !isConnected} />
            </CardContent>
          </Card>
          <Card className="lg:col-span-5">
            <CardHeader>
              <CardTitle>Soil Moisture (%)</CardTitle>
            </CardHeader>
            <CardContent>
              <MoistureChart data={chartData} isLoading={isLoading || !isConnected} />
            </CardContent>
          </Card>
        </div>

        <div>
          <DataTable data={data} isLoading={isLoading || !isConnected}/>
        </div>
      </div>
    </main>
  );
}
