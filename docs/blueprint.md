# **App Name**: SensorStats Live

## Core Features:

- Firebase Configuration: UI section with input fields for the Firebase project ID and a 'Connect' button to establish the connection, plus connection status indicator.
- Real-time Data Fetching: Fetch data from the Firebase Realtime Database using REST API GET requests. Automatically refresh data when new entries are available.  Auto generate firebase db based on user's description
- Soil Moisture Visualization: Display a line chart showing soil moisture percentage over time, updated in real-time.
- Temperature and Humidity Visualization: Display a line chart showing temperature and humidity over time using a dual Y-axis setup, updated in real-time.
- Current Readings Display: Show current/latest sensor readings (temperature, humidity, soil moisture) in stat cards at the top of the dashboard.
- Data Table Display: Display all sensor readings in a scrollable table with columns for datetime, temperature, humidity, soil_moisture_percent, and soil_moisture_raw.  The most recent readings will be at the top. Apply pagination/virtual scrolling for handling large datasets. Provides search for time periods, with an AI powered tool to determine a useful date period.
- Data Export: Implement a large 'Export All Data to CSV' button to download all data from Firebase as a CSV file. The CSV includes headers: timestamp, datetime, temperature, humidity, soil_moisture_percent, soil_moisture_raw; the filename will be in the format sensor_data_YYYYMMDD_HHMMSS.csv.

## Style Guidelines:

- Primary color: A vibrant blue (#29ABE2), reflecting the essence of connectivity and clarity.
- Background color: A dark, desaturated blue (#1A2A3A) for a modern dark mode theme.
- Accent color: An energetic yellow-orange (#F2A900) for interactive elements and highlights, creating contrast.
- Font: 'Inter' (sans-serif) for both headlines and body text, offering a modern and readable appearance.
- Use a consistent set of minimalist icons for visual clarity.
- Employ a card-based layout with CSS Grid/Flexbox to structure the dashboard, ensuring a clear visual hierarchy and responsiveness across devices.
- Implement smooth animations and transitions to enhance user experience.