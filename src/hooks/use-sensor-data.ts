"use client";

import { useState, useEffect, useCallback, useRef } from 'react';
import type { SensorReading } from '@/lib/mock-data';
import { generateInitialData, generateNewReading } from '@/lib/mock-data';
import { useToast } from './use-toast';

const DATA_STREAM_INTERVAL = 2000; // ms
const MAX_CHART_POINTS = 100;
const INITIAL_DATA_COUNT = 200;

export default function useSensorData() {
  const [data, setData] = useState<SensorReading[]>([]);
  const [chartData, setChartData] = useState<SensorReading[]>([]);
  const [latestReading, setLatestReading] = useState<SensorReading | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const { toast } = useToast();

  const connect = useCallback((projectId: string) => {
    if (!projectId) {
      toast({
        title: "Connection Error",
        description: "Firebase Project ID cannot be empty.",
        variant: "destructive",
      });
      return;
    }

    if (intervalRef.current) return;
    
    setIsLoading(true);

    // Simulate connection delay
    setTimeout(() => {
      const initialData = generateInitialData(INITIAL_DATA_COUNT);
      setData(initialData);
      setChartData(initialData.slice(0, MAX_CHART_POINTS).reverse());
      setLatestReading(initialData[0]);
      setIsConnected(true);
      setIsLoading(false);
      toast({
        title: "Connection Successful",
        description: `Connected to project: ${projectId}`,
      });

      intervalRef.current = setInterval(() => {
        setData(prevData => {
          const newReading = generateNewReading(prevData[0]);
          const updatedData = [newReading, ...prevData];
          
          setLatestReading(newReading);
          setChartData(prevChartData => {
              const updatedChartData = [...prevChartData, newReading];
              if (updatedChartData.length > MAX_CHART_POINTS) {
                  return updatedChartData.slice(1);
              }
              return updatedChartData;
          });

          return updatedData;
        });
      }, DATA_STREAM_INTERVAL);
    }, 1500);

  }, [toast]);
  
  useEffect(() => {
    // Cleanup on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return { data, chartData, latestReading, isConnected, isLoading, connect };
}
