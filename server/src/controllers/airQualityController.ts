import { Request, Response } from 'express';
import { airQualityService } from '../services/airQualityService.js';

export async function getCurrentAirQuality(req: Request, res: Response) {
  try {
    const city = (req.query.city as string) || 'Delhi';
    const lat = req.query.lat ? parseFloat(req.query.lat as string) : undefined;
    const lon = req.query.lon ? parseFloat(req.query.lon as string) : undefined;
    const country = req.query.country as string | undefined;
    const admin1 = req.query.admin1 as string | undefined;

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
