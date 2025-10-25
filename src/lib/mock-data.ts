export type SensorReading = {
  timestamp: number;
  datetime: string;
  temperature: number;
  humidity: number;
  soil_moisture_percent: number;
  soil_moisture_raw: number;
  id: string;
};

const INITIAL_TEMP = 22;
const INITIAL_HUMIDITY = 45;
const INITIAL_MOISTURE = 60;

// Helper to add slight random variation
const vary = (value: number, amount: number) => value + (Math.random() - 0.5) * amount;

// Helper to clamp values within a range
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export function generateNewReading(lastReading?: SensorReading): SensorReading {
  const newTimestamp = lastReading ? lastReading.timestamp + 2000 : Date.now();
  const newDate = new Date(newTimestamp);

  const newTemp = clamp(vary(lastReading?.temperature ?? INITIAL_TEMP, 0.5), 15, 30);
  const newHumidity = clamp(vary(lastReading?.humidity ?? INITIAL_HUMIDITY, 2), 30, 90);
  const newMoisture = clamp(vary(lastReading?.soil_moisture_percent ?? INITIAL_MOISTURE, 1), 10, 100);

  return {
    timestamp: newTimestamp,
    datetime: newDate.toISOString(),
    temperature: parseFloat(newTemp.toFixed(2)),
    humidity: parseFloat(newHumidity.toFixed(2)),
    soil_moisture_percent: parseFloat(newMoisture.toFixed(2)),
    soil_moisture_raw: parseFloat(((newMoisture / 100) * 4095).toFixed(0)),
    id: newTimestamp.toString(),
  };
}

export function generateInitialData(count: number): SensorReading[] {
  const data: SensorReading[] = [];
  let lastReading: SensorReading | undefined = undefined;
  
  // To have data spread over time, we generate it backwards from now
  const now = Date.now();
  for (let i = count - 1; i >= 0; i--) {
      const timestamp = now - i * 2000;
      const date = new Date(timestamp);
      
      const temp = clamp(vary(INITIAL_TEMP, 5 * Math.sin(i / 20)), 15, 30);
      const humidity = clamp(vary(INITIAL_HUMIDITY, 10 * Math.cos(i/15)), 30, 90);
      const moisture = clamp(vary(INITIAL_MOISTURE, 20 * Math.cos(i/10)), 10, 100);

      const reading: SensorReading = {
          timestamp,
          datetime: date.toISOString(),
          temperature: parseFloat(temp.toFixed(2)),
          humidity: parseFloat(humidity.toFixed(2)),
          soil_moisture_percent: parseFloat(moisture.toFixed(2)),
          soil_moisture_raw: parseFloat(((moisture / 100) * 4095).toFixed(0)),
          id: timestamp.toString(),
      }
      data.push(reading);
  }

  // return in reverse chronological order
  return data.reverse();
}
