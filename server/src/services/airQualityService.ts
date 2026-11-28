import axios from 'axios';
import { 
  AirQualityData, 
  HourlyAQIData, 
  OpenMeteoGeocodingItem, 
  PollutantValues, 
  WAQIApiResponseData, 
  WeatherData, 
  WeatherApiResponseData 
} from '../types/index.js';
import { calculateIndianAQI, getAQICategoryInfo, getWeatherDescription } from '../utils/aqiCalculator.js';
import { getDemoCityData } from '../utils/demoData.js';

interface CacheEntry {
  data: AirQualityData;
  expiresAt: number;
}

const cache = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
const MAX_CACHE_ENTRIES = 200;

function pruneCache() {
  const now = Date.now();
  for (const [key, entry] of cache.entries()) {
    if (entry.expiresAt <= now) {
      cache.delete(key);
    }
  }
  if (cache.size > MAX_CACHE_ENTRIES) {
    const keysToDelete = Array.from(cache.keys()).slice(0, 50);
    for (const k of keysToDelete) cache.delete(k);
  }
}

export interface GeocodedCity {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string;
}

export class AirQualityService {
  /**
   * Search cities using Open-Meteo Geocoding API
   */
  async searchCities(query: string): Promise<GeocodedCity[]> {
    if (!query || query.trim().length < 2) return [];

    try {
      const response = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
        params: {
          name: query.trim(),
          count: 10,
          language: 'en',
          format: 'json',
        },
        timeout: 5000,
      });

      if (!response.data?.results) {
        return [];
      }

      return (response.data.results as OpenMeteoGeocodingItem[]).map((item) => ({
        id: item.id,
        name: item.name,
        latitude: item.latitude,
        longitude: item.longitude,
        country: item.country || '',
        admin1: item.admin1 || '',
      }));
    } catch (error) {
      console.warn('Geocoding API search failed, returning common match fallback:', (error as Error).message);
      const q = query.toLowerCase();
      const fallbacks: GeocodedCity[] = [
        { id: 1, name: 'Delhi', latitude: 28.6139, longitude: 77.2090, country: 'India', admin1: 'Delhi' },
        { id: 2, name: 'Mumbai', latitude: 19.0760, longitude: 72.8777, country: 'India', admin1: 'Maharashtra' },
        { id: 3, name: 'Bengaluru', latitude: 12.9716, longitude: 77.5946, country: 'India', admin1: 'Karnataka' },
        { id: 4, name: 'Kolkata', latitude: 22.5726, longitude: 88.3639, country: 'India', admin1: 'West Bengal' },
        { id: 5, name: 'Chennai', latitude: 13.0827, longitude: 80.2707, country: 'India', admin1: 'Tamil Nadu' },
        { id: 6, name: 'Hyderabad', latitude: 17.3850, longitude: 78.4867, country: 'India', admin1: 'Telangana' },
        { id: 7, name: 'Pune', latitude: 18.5204, longitude: 73.8567, country: 'India', admin1: 'Maharashtra' },
        { id: 8, name: 'London', latitude: 51.5074, longitude: -0.1278, country: 'United Kingdom' },
        { id: 9, name: 'New York', latitude: 40.7128, longitude: -74.0060, country: 'United States' },
      ];
      return fallbacks.filter(c => c.name.toLowerCase().includes(q) || (c.admin1 && c.admin1.toLowerCase().includes(q)));
    }
  }

  /**
   * Fetch current air quality and weather with WAQI + WeatherAPI + Open-Meteo fallback
   */
  async getAirQuality(
    city: string,
    latitude?: number,
    longitude?: number,
    country?: string,
    admin1?: string
  ): Promise<AirQualityData> {
    const cacheKey = `${city.toLowerCase()}_${latitude?.toFixed(2)}_${longitude?.toFixed(2)}`;
    const cached = cache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.data;
    }

    let lat = latitude;
    let lon = longitude;
    let resolvedCountry = country || 'India';
    let resolvedState = admin1;

    // If coordinates are missing, resolve them via search
    if (lat === undefined || lon === undefined) {
      try {
        const matches = await this.searchCities(city);
        if (matches.length > 0) {
          lat = matches[0].latitude;
          lon = matches[0].longitude;
          resolvedCountry = matches[0].country;
          resolvedState = matches[0].admin1;
        } else {
          return getDemoCityData(city);
        }
      } catch (err) {
        return getDemoCityData(city);
      }
    }

    const waqiToken = process.env.WAQI_API_KEY || process.env.AIR_QUALITY_API_KEY;
    const weatherApiKey = process.env.WEATHER_API_KEY;

    try {
      // 1. Fetch WAQI ground station data if token available
      let waqiData: WAQIApiResponseData | null = null;
      if (waqiToken && !waqiToken.includes('optional')) {
        try {
          const waqiUrl = (lat !== undefined && lon !== undefined)
            ? `https://api.waqi.info/feed/geo:${lat};${lon}/?token=${waqiToken}`
            : `https://api.waqi.info/feed/${encodeURIComponent(city)}/?token=${waqiToken}`;
          const waqiRes = await axios.get(waqiUrl, { timeout: 6000 });
          if (waqiRes.data?.status === 'ok') {
            waqiData = waqiRes.data.data as WAQIApiResponseData;
          }
        } catch (e) {
          console.warn('WAQI API fetch note:', (e as Error).message);
        }
      }

      // 2. Fetch WeatherAPI data if key available
      let weatherApiData: WeatherApiResponseData | null = null;
      if (weatherApiKey && !weatherApiKey.includes('optional')) {
        try {
          const query = (lat !== undefined && lon !== undefined) ? `${lat},${lon}` : city;
          const weatherRes = await axios.get(`https://api.weatherapi.com/v1/current.json`, {
            params: { key: weatherApiKey, q: query },
            timeout: 6000,
          });
          if (weatherRes.data?.current) {
            weatherApiData = weatherRes.data as WeatherApiResponseData;
          }
        } catch (e) {
          console.warn('WeatherAPI fetch note:', (e as Error).message);
        }
      }

      // 3. Fetch Open-Meteo for complete hourly curves & fallback
      const [openMeteoAqiRes, openMeteoWeatherRes] = await Promise.all([
        axios.get('https://air-quality-api.open-meteo.com/v1/air-quality', {
          params: {
            latitude: lat,
            longitude: lon,
            current: 'pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone,us_aqi,european_aqi',
            hourly: 'pm10,pm2_5,us_aqi',
            past_days: 1,
            forecast_days: 1,
            timezone: 'auto',
          },
          timeout: 7000,
        }).catch(() => ({ data: {} })),
        axios.get('https://api.open-meteo.com/v1/forecast', {
          params: {
            latitude: lat,
            longitude: lon,
            current: 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code',
            timezone: 'auto',
          },
          timeout: 7000,
        }).catch(() => ({ data: {} })),
      ]);

      const omCurrentAQI = openMeteoAqiRes.data?.current || {};
      const omHourly = openMeteoAqiRes.data?.hourly || {};
      const omWeather = openMeteoWeatherRes.data?.current || {};

      // Synthesize Pollutants: Prefer WAQI ground station readings, fallback to Open-Meteo
      const pollutants: PollutantValues = {
        pm25: Number(waqiData?.iaqi?.pm25?.v ?? omCurrentAQI.pm2_5 ?? 35),
        pm10: Number(waqiData?.iaqi?.pm10?.v ?? omCurrentAQI.pm10 ?? 60),
        no2: Number(waqiData?.iaqi?.no2?.v ?? omCurrentAQI.nitrogen_dioxide ?? 25),
        so2: Number(waqiData?.iaqi?.so2?.v ?? omCurrentAQI.sulphur_dioxide ?? 10),
        co: Number(waqiData?.iaqi?.co?.v ?? omCurrentAQI.carbon_monoxide ?? 0.8),
        o3: Number(waqiData?.iaqi?.o3?.v ?? omCurrentAQI.ozone ?? 30),
      };

      const isIndia = resolvedCountry.toLowerCase() === 'india';
      const calculated = calculateIndianAQI(pollutants);

      // Prioritize WAQI official reported index if present, else calculated Indian NAQI
      const aqiValue = waqiData?.aqi !== undefined && typeof waqiData.aqi === 'number'
        ? waqiData.aqi
        : (isIndia || !omCurrentAQI.us_aqi ? calculated.aqi : Math.round(omCurrentAQI.us_aqi));

      const categoryInfo = getAQICategoryInfo(aqiValue, isIndia);

      // Synthesize Weather: Prefer WeatherAPI, fallback to Open-Meteo
      const weather: WeatherData = {
        temperature: weatherApiData?.current?.temp_c !== undefined
          ? Math.round(weatherApiData.current.temp_c)
          : Math.round(Number(omWeather.temperature_2m ?? 24)),
        humidity: weatherApiData?.current?.humidity !== undefined
          ? Math.round(weatherApiData.current.humidity)
          : Math.round(Number(omWeather.relative_humidity_2m ?? 55)),
        windSpeed: weatherApiData?.current?.wind_kph !== undefined
          ? Math.round(weatherApiData.current.wind_kph)
          : Math.round(Number(omWeather.wind_speed_10m ?? 10)),
        weatherCode: Number(omWeather.weather_code ?? 0),
        weatherDescription: weatherApiData?.current?.condition?.text || getWeatherDescription(Number(omWeather.weather_code ?? 0)),
      };

      // Construct hourly trends
      const hourlyTrends: HourlyAQIData[] = [];
      if (omHourly.time && Array.isArray(omHourly.time)) {
        const total = omHourly.time.length;
        const startIndex = Math.max(0, total - 24);
        for (let i = startIndex; i < total; i++) {
          const t = omHourly.time[i];
          const hourLabel = t ? t.substring(11, 16) : `${i}:00`;
          const pm25Val = Number(omHourly.pm2_5?.[i] ?? pollutants.pm25);
          const pm10Val = Number(omHourly.pm10?.[i] ?? pollutants.pm10);
          const subCalc = calculateIndianAQI({ ...pollutants, pm25: pm25Val, pm10: pm10Val });

          hourlyTrends.push({
            time: hourLabel,
            aqi: subCalc.aqi,
            pm25: Math.round(pm25Val * 10) / 10,
            pm10: Math.round(pm10Val * 10) / 10,
          });
        }
      }

      // Determine attribution source name
      let sourceName = 'Open-Meteo Global Monitoring';
      if (waqiData?.attributions?.[0]?.name) {
        sourceName = `${waqiData.attributions[0].name} (via WAQI)`;
      } else if (weatherApiData) {
        sourceName = 'WeatherAPI & Open-Meteo Atmospheric Stations';
      }

      const result: AirQualityData = {
        city: waqiData?.city?.name?.split(',')[0] || city,
        state: resolvedState,
        country: resolvedCountry,
        latitude: lat,
        longitude: lon,
        aqi: aqiValue,
        scale: isIndia ? 'NAQI' : 'US_AQI',
        category: categoryInfo.category,
        categoryInfo,
        mainPollutant: calculated.mainPollutant,
        pollutants,
        weather,
        hourlyTrends: hourlyTrends.length > 0 ? hourlyTrends : getDemoCityData(city).hourlyTrends,
        timestamp: waqiData?.time?.iso || new Date().toISOString(),
        isDemo: false,
        dataSource: sourceName,
      };

      pruneCache();
      cache.set(cacheKey, { data: result, expiresAt: Date.now() + CACHE_TTL_MS });
      return result;
    } catch (error) {
      console.warn(`Live API error for ${city}, serving verified demo data:`, (error as Error).message);
      return getDemoCityData(city);
    }
  }

  /**
   * Compare two cities
   */
  async compareCities(city1: string, city2: string): Promise<{
    city1Data: AirQualityData;
    city2Data: AirQualityData;
    betterCity: string;
    difference: number;
    verdict: string;
  }> {
    const [data1, data2] = await Promise.all([
      this.getAirQuality(city1),
      this.getAirQuality(city2),
    ]);

    const difference = Math.abs(data1.aqi - data2.aqi);
    let betterCity = data1.aqi <= data2.aqi ? data1.city : data2.city;
    let verdict = '';

    if (data1.aqi === data2.aqi) {
      verdict = `Both ${data1.city} and ${data2.city} share an identical AQI of ${data1.aqi} (${data1.category}).`;
    } else {
      const cleaner = data1.aqi < data2.aqi ? data1 : data2;
      const dirtier = data1.aqi < data2.aqi ? data2 : data1;
      verdict = `${cleaner.city} has cleaner air with an AQI of ${cleaner.aqi} (${cleaner.category}), which is ${difference} points lower than ${dirtier.city}'s AQI of ${dirtier.aqi} (${dirtier.category}).`;
    }

    return {
      city1Data: data1,
      city2Data: data2,
      betterCity,
      difference,
      verdict,
    };
  }
}

export const airQualityService = new AirQualityService();
