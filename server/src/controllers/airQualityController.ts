import { Request, Response } from 'express';
import { airQualityService } from '../services/airQualityService.js';

export async function getCurrentAirQuality(req: Request, res: Response) {
  try {
    const rawCity = (req.query.city as string) || 'Delhi';
    // Sanitize city input: alphanumeric, spaces, dashes, dots, max 100 characters
    const city = rawCity.replace(/[^a-zA-Z0-9\s\-.,']/g, '').trim().slice(0, 100) || 'Delhi';

    let lat: number | undefined = undefined;
    let lon: number | undefined = undefined;

    if (req.query.lat) {
      const parsedLat = parseFloat(req.query.lat as string);
      if (!isNaN(parsedLat) && parsedLat >= -90 && parsedLat <= 90) {
        lat = parsedLat;
      }
    }

    if (req.query.lon) {
      const parsedLon = parseFloat(req.query.lon as string);
      if (!isNaN(parsedLon) && parsedLon >= -180 && parsedLon <= 180) {
        lon = parsedLon;
      }
    }

    const country = typeof req.query.country === 'string' 
      ? req.query.country.replace(/[^a-zA-Z\s\-]/g, '').trim().slice(0, 50) 
      : undefined;
    const admin1 = typeof req.query.admin1 === 'string' 
      ? req.query.admin1.replace(/[^a-zA-Z0-9\s\-]/g, '').trim().slice(0, 50) 
      : undefined;

    const data = await airQualityService.getAirQuality(city, lat, lon, country, admin1);
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error in getCurrentAirQuality:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch air quality data' });
  }
}

export async function compareAirQuality(req: Request, res: Response) {
  try {
    const city1 = (req.query.city1 as string) || 'Delhi';
    const city2 = (req.query.city2 as string) || 'Mumbai';

    const comparison = await airQualityService.compareCities(city1, city2);
    res.json({ success: true, data: comparison });
  } catch (error) {
    console.error('Error in compareAirQuality:', error);
    res.status(500).json({ success: false, error: 'Failed to compare air quality' });
  }
}

export async function searchCities(req: Request, res: Response) {
  try {
    const query = (req.query.q as string) || '';
    if (!query || query.trim().length < 2) {
      return res.json({ success: true, data: [] });
    }

    const results = await airQualityService.searchCities(query);
    res.json({ success: true, data: results });
  } catch (error) {
    console.error('Error in searchCities:', error);
    res.status(500).json({ success: false, error: 'City search failed' });
  }
}
