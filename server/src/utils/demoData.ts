import { AirQualityData } from '../types/index.js';
import { calculateIndianAQI, getAQICategoryInfo } from './aqiCalculator.js';

export const DEMO_CITIES: Record<string, Partial<AirQualityData>> = {
  'delhi': {
    city: 'Delhi',
    state: 'Delhi',
    country: 'India',
    latitude: 28.6139,
    longitude: 77.2090,
    pollutants: {
      pm25: 185.4,
      pm10: 290.1,
      no2: 68.2,
      so2: 19.4,
      co: 1.8,
      o3: 42.5,
    },
    weather: {
      temperature: 24,
      humidity: 62,
      windSpeed: 8,
      weatherCode: 45,
      weatherDescription: 'Haze / Smog',
    },
  },
  'mumbai': {
    city: 'Mumbai',
    state: 'Maharashtra',
    country: 'India',
    latitude: 19.0760,
    longitude: 72.8777,
    pollutants: {
      pm25: 58.2,
      pm10: 95.0,
      no2: 34.1,
      so2: 12.3,
      co: 0.9,
      o3: 28.0,
    },
    weather: {
      temperature: 30,
      humidity: 78,
      windSpeed: 14,
      weatherCode: 2,
      weatherDescription: 'Partly cloudy',
    },
  },
  'bengaluru': {
    city: 'Bengaluru',
    state: 'Karnataka',
    country: 'India',
    latitude: 12.9716,
    longitude: 77.5946,
    pollutants: {
      pm25: 28.5,
      pm10: 48.0,
      no2: 21.0,
      so2: 8.5,
      co: 0.5,
      o3: 22.0,
    },
    weather: {
      temperature: 26,
      humidity: 55,
      windSpeed: 11,
      weatherCode: 1,
      weatherDescription: 'Mainly clear',
    },
  },
  'kolkata': {
    city: 'Kolkata',
    state: 'West Bengal',
    country: 'India',
    latitude: 22.5726,
    longitude: 88.3639,
    pollutants: {
      pm25: 122.0,
      pm10: 198.0,
      no2: 52.4,
      so2: 15.0,
      co: 1.4,
      o3: 35.0,
    },
    weather: {
      temperature: 27,
      humidity: 65,
      windSpeed: 9,
      weatherCode: 45,
      weatherDescription: 'Haze',
    },
  },
  'london': {
    city: 'London',
    country: 'United Kingdom',
    latitude: 51.5074,
    longitude: -0.1278,
    pollutants: {
      pm25: 12.0,
      pm10: 20.0,
      no2: 18.0,
      so2: 4.0,
      co: 0.3,
      o3: 30.0,
    },
    weather: {
      temperature: 14,
      humidity: 72,
      windSpeed: 18,
      weatherCode: 3,
      weatherDescription: 'Overcast',
    },
  },
  'new york': {
    city: 'New York',
    country: 'United States',
    latitude: 40.7128,
    longitude: -74.0060,
    pollutants: {
      pm25: 15.5,
      pm10: 25.0,
      no2: 22.0,
      so2: 6.0,
      co: 0.4,
      o3: 38.0,
    },
    weather: {
      temperature: 18,
      humidity: 58,
      windSpeed: 15,
      weatherCode: 1,
      weatherDescription: 'Clear',
    },
  },
};

export function getDemoCityData(cityName: string): AirQualityData {
  const key = cityName.toLowerCase().trim();
  const base = DEMO_CITIES[key] || DEMO_CITIES['delhi'];
  const pollutants = base.pollutants!;
  const { aqi, mainPollutant } = calculateIndianAQI(pollutants);
  const categoryInfo = getAQICategoryInfo(aqi, base.country === 'India');

  // Generate 24 hours of realistic hourly trend data
  const now = new Date();
  const hourlyTrends = Array.from({ length: 24 }).map((_, i) => {
    const d = new Date(now.getTime() - (23 - i) * 3600000);
    const hour = d.getHours();
    // Diurnal variation: higher early morning and late night, lower midday
    const factor = 0.8 + 0.35 * Math.sin(((hour + 6) / 24) * 2 * Math.PI);
    const hourlyAqi = Math.max(15, Math.round(aqi * factor));
    return {
      time: `${hour.toString().padStart(2, '0')}:00`,
      aqi: hourlyAqi,
      pm25: Math.round(pollutants.pm25 * factor * 10) / 10,
      pm10: Math.round(pollutants.pm10 * factor * 10) / 10,
    };
  });

  return {
    city: base.city!,
    state: base.state,
    country: base.country!,
    latitude: base.latitude!,
    longitude: base.longitude!,
    aqi,
    scale: 'NAQI',
    category: categoryInfo.category,
    categoryInfo,
    mainPollutant,
    pollutants,
    weather: base.weather!,
    hourlyTrends,
    timestamp: new Date().toISOString(),
    isDemo: true,
    dataSource: 'AirAware Verified Demo Data',
  };
}
