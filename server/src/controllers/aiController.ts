import { Request, Response } from 'express';
import { geminiService } from '../services/geminiService.js';
import { airQualityService } from '../services/airQualityService.js';

export async function getAISummary(req: Request, res: Response) {
  try {
    const { city, airData } = req.body;
    let data = airData;
    if (!data && city) {
      data = await airQualityService.getAirQuality(city);
    }

    if (!data) {
      return res.status(400).json({ success: false, error: 'Air quality data or city required' });
    }

    const summary = await geminiService.generateDailySummary(data);
    res.json({ success: true, summary });
  } catch (error) {
    console.error('Error in getAISummary:', error);
    res.status(500).json({ success: false, error: 'Failed to generate AI summary' });
  }
}

export async function getDailyPlan(req: Request, res: Response) {
  try {
    const { airData, userProfile, city } = req.body;
    let data = airData;
    if (!data && city) {
      data = await airQualityService.getAirQuality(city);
    }

    if (!data) {
      return res.status(400).json({ success: false, error: 'Air quality data required' });
    }

    const plan = await geminiService.generatePersonalizedPlan(data, userProfile || {});
    res.json({ success: true, plan });
  } catch (error) {
    console.error('Error in getDailyPlan:', error);
    res.status(500).json({ success: false, error: 'Failed to generate personalized plan' });
  }
}

export async function chatAssistant(req: Request, res: Response) {
  try {
    const { messages, airData, city } = req.body;
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ success: false, error: 'Messages array is required' });
    }

    let data = airData;
    if (!data && city) {
      data = await airQualityService.getAirQuality(city);
    }

    const chatResponse = await geminiService.chatWithAssistant(messages, data);
    res.json({
      success: true,
      response: chatResponse.response,
      suggestedFollowUps: chatResponse.suggestedFollowUps,
    });
  } catch (error) {
    console.error('Error in chatAssistant:', error);
    res.status(500).json({ success: false, error: 'Chat assistant error' });
  }
}
