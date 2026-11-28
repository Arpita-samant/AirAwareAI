import { GoogleGenerativeAI } from '@google/generative-ai';
import { AIPlanOutput, AirQualityData, UserProfilePlanInput } from '../types/index.js';

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export class GeminiService {
  private genAI: GoogleGenerativeAI | null = null;
  private apiKey: string | undefined;

  constructor() {
    this.apiKey = process.env.GEMINI_API_KEY;
    if (this.apiKey && this.apiKey.trim() !== '' && !this.apiKey.includes('your_gemini')) {
      this.genAI = new GoogleGenerativeAI(this.apiKey);
    }
  }

  private isKeyAvailable(): boolean {
    const key = process.env.GEMINI_API_KEY;
    return !!(key && key.trim() !== '' && !key.includes('your_gemini'));
  }

  private getModel(modelName: string = 'gemini-3.5-flash') {
    if (!this.genAI && this.isKeyAvailable()) {
      this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
    }
    if (!this.genAI) return null;
    return this.genAI.getGenerativeModel({ model: modelName });
  }

  /**
   * Generate Today's Short AI Insight for Dashboard
   */
  async generateDailySummary(airData: AirQualityData): Promise<string> {
    const prompt = `You are AirAware AI, an expert environmental and personal health assistant.
Context:
- City: ${airData.city}, ${airData.country}
- AQI: ${airData.aqi} (${airData.category})
- Main Pollutant: ${airData.mainPollutant} (${airData.pollutants.pm25} µg/m³ PM2.5, ${airData.pollutants.pm10} µg/m³ PM10)
- Weather: ${airData.weather.temperature}°C, ${airData.weather.weatherDescription}, ${airData.weather.humidity}% humidity, ${airData.weather.windSpeed} km/h wind

Task:
Provide exactly 1 or 2 concise, practical sentences summarizing today's air quality and the primary advice for urban residents today. Do not mention medical diagnoses. Keep it actionable and friendly.`;

    try {
      const model = this.getModel();
      if (model) {
        const response = await model.generateContent(prompt);
        const text = response.response.text().trim();
        if (text) return text;
      }
    } catch (error) {
      console.warn('Gemini summary call failed, falling back to rule-based insight:', (error as Error).message);
    }

    // High quality rule-based fallback
    return this.getRuleBasedSummary(airData);
  }

  /**
   * Generate Personalized Daily Plan with structured JSON
   */
  async generatePersonalizedPlan(
    airData: AirQualityData,
    userProfile: {
      activities?: string[];
      ageGroup?: string;
      commuteType?: string;
      outdoorHours?: number;
      sensitivity?: string;
      notes?: string;
    }
  ): Promise<AIPlanOutput> {
    const activitiesStr = userProfile.activities?.length ? userProfile.activities.join(', ') : 'General daily routine (walking, commute, work)';
    const sensitivityStr = userProfile.sensitivity || 'Standard';

    const prompt = `You are AirAware AI's Personalized Daily Planner.
Generate a structured, pollution-aware daily plan for the user based strictly on these air quality readings:
- City: ${airData.city}
- AQI: ${airData.aqi} (${airData.category})
- Main Pollutant: ${airData.mainPollutant} (PM2.5: ${airData.pollutants.pm25} µg/m³, PM10: ${airData.pollutants.pm10} µg/m³)
- Weather: ${airData.weather.temperature}°C, ${airData.weather.weatherDescription}, Wind: ${airData.weather.windSpeed} km/h
- User Selected Activities: ${activitiesStr}
- Commute: ${userProfile.commuteType || 'Not specified'}
- Pollution Sensitivity: ${sensitivityStr}

Safety Guidelines:
- Do not diagnose illnesses or guarantee absolute protection.
- Ground advice in the provided AQI: ${airData.aqi} (${airData.category}).
- If AQI is Poor, Very Poor, or Severe, urge reducing prolonged outdoor heavy exertion and moving intense workouts indoors.

Respond ONLY with a valid JSON object strictly matching this schema:
{
  "summary": "1-2 sentence overview of conditions today",
  "overallRecommendation": "Core guideline for the day",
  "morning": {
    "activity": "What to do in the morning regarding their planned activities",
    "reason": "Why this timing/method is recommended based on morning air",
    "safeWindow": "e.g. 6:30 AM - 8:00 AM or Keep Indoors"
  },
  "afternoon": {
    "activity": "Afternoon guidance for commute/work",
    "reason": "Why (temperature, ozone, or dust factor)",
    "safeWindow": "e.g. Midday hours"
  },
  "evening": {
    "activity": "Evening guidance for walks or leisure",
    "reason": "Why (surface inversion, cooler air trapping particulate)",
    "safeWindow": "e.g. 7:00 PM - 9:00 PM"
  },
  "precautions": ["precaution 1", "precaution 2", "precaution 3"],
  "alternatives": ["indoor alternative 1", "indoor alternative 2"],
  "whyThisPlan": "Concise scientific explanation linking the AQI and weather to these choices"
}`;

    try {
      const model = this.getModel();
      if (model) {
        const response = await model.generateContent(prompt);
        let text = response.response.text().trim();
        // Extract JSON if enclosed in markdown code blocks
        if (text.startsWith('```json')) {
          text = text.replace(/^```json\s*/i, '').replace(/\s*```$/i, '');
        } else if (text.startsWith('```')) {
          text = text.replace(/^```\s*/i, '').replace(/\s*```$/i, '');
        }

        const parsed = JSON.parse(text);
        if (parsed.summary && parsed.morning && parsed.afternoon && parsed.evening) {
          return {
            ...parsed,
            isAiGenerated: true,
          };
        }
      }
    } catch (error) {
      console.warn('Gemini planner failed, using deterministic clinical environmental rules:', (error as Error).message);
    }

    return this.getRuleBasedPlan(airData, userProfile);
  }

  /**
   * Interactive Context-Aware Assistant Chatbot
   */
  async chatWithAssistant(
    messages: ChatMessage[],
    airData?: AirQualityData
  ): Promise<{ response: string; suggestedFollowUps: string[] }> {
    const userMessage = messages[messages.length - 1]?.content || '';
    
    let contextPrompt = '';
    if (airData) {
      contextPrompt = `
CURRENT ENVIRONMENT CONTEXT (Already known, do not ask the user for this):
- City: ${airData.city}, ${airData.country}
- AQI: ${airData.aqi} (${airData.category})
- Dominant Pollutant: ${airData.mainPollutant}
- PM2.5: ${airData.pollutants.pm25} µg/m³
- PM10: ${airData.pollutants.pm10} µg/m³
- Weather: ${airData.weather.temperature}°C, ${airData.weather.weatherDescription}, Wind: ${airData.weather.windSpeed} km/h, Humidity: ${airData.weather.humidity}%
- Data freshness: ${airData.timestamp}
`;
    }

    const systemPrompt = `You are AirAware Assistant, a knowledgeable, friendly, and empowering environmental AI specialist for urban air quality.
${contextPrompt}

Behavior Rules:
1. Always incorporate the real-time context above when relevant to the user's query.
2. Provide clear, direct, and actionable advice.
3. If asked about scientific terms (PM2.5, PM10, AQI, Ozone), explain in intuitive, non-jargon terms with real-world analogies.
4. If asked about activities (running, cycling, children, commuting), give concrete timing and protection recommendations based on the current AQI (${airData?.aqi || 'moderate'}).
5. Do not invent pollutant numbers.
6. Strictly adhere to health disclaimers: advise consulting healthcare professionals for personal medical issues or persistent symptoms.
7. Format with clean markdown headers and bullet points.`;

    try {
      const model = this.getModel();
      if (model) {
        // Construct conversation history
        const contents = [
          { role: 'user', parts: [{ text: systemPrompt }] },
          { role: 'model', parts: [{ text: "Understood. I am AirAware Assistant, ready to help with environmental awareness, protection guidance, and pollution insights." }] },
          ...messages.slice(-6).map(m => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content }],
          })),
        ];

        const chat = model.startChat({ history: contents.slice(0, -1) });
        const lastMsg = contents[contents.length - 1].parts[0].text;
        const result = await chat.sendMessage(lastMsg);
        const reply = result.response.text();

        return {
          response: reply,
          suggestedFollowUps: this.generateFollowUps(userMessage, airData),
        };
      }
    } catch (error) {
      console.warn('Gemini chat failed, serving intelligent conversational fallback:', (error as Error).message);
    }

    return this.getRuleBasedChatResponse(userMessage, airData);
  }

  // --- Rule-Based Fallbacks ---

  private getRuleBasedSummary(airData: AirQualityData): string {
    const { aqi, category, city } = airData;
    if (aqi <= 50) {
      return `Air quality in ${city} is Good (AQI ${aqi}). It's an ideal day for outdoor runs, cycling, and natural indoor ventilation.`;
    } else if (aqi <= 100) {
      return `Air quality in ${city} is Satisfactory (AQI ${aqi}). Conditions are suitable for most everyday outdoor activities without special precautions.`;
    } else if (aqi <= 200) {
      return `Air quality in ${city} is Moderate (AQI ${aqi}). Sensitive groups should consider reducing prolonged high-intensity outdoor exercise.`;
    } else if (aqi <= 300) {
      return `Air pollution is elevated in ${city} (Poor, AQI ${aqi}). Avoid strenuous outdoor workouts, wear an N95 mask outdoors, and keep windows closed during rush hours.`;
    } else if (aqi <= 400) {
      return `Air quality in ${city} is Very Poor (AQI ${aqi}). Limit all unnecessary outdoor exposure and use indoor air filtration where possible.`;
    } else {
      return `Emergency air quality alert in ${city} (Severe, AQI ${aqi}). Stay indoors with air purifiers active, seal drafty windows, and avoid all outdoor physical exertion.`;
    }
  }

  private getRuleBasedPlan(airData: AirQualityData, profile: UserProfilePlanInput): AIPlanOutput {
    const { aqi, category, city } = airData;
    const isHigh = aqi > 150;
    const isSevere = aqi > 300;

    if (isSevere) {
      return {
        summary: `Severe pollution alert in ${city} with AQI ${aqi}. Immediate protective precautions are necessary for all residents.`,
        overallRecommendation: 'Avoid outdoor exposure completely. Keep windows sealed and operate indoor air purifiers.',
        morning: {
          activity: 'Indoor stretching or yoga in a filtered room',
          reason: 'Morning thermal inversion traps heavy particulate matter close to the ground.',
          safeWindow: 'Strictly Indoors',
        },
        afternoon: {
          activity: 'Direct commute only with N95 mask and closed vehicle windows',
          reason: 'Sunlight and traffic generate peak secondary pollutants.',
          safeWindow: 'Essential travel only',
        },
        evening: {
          activity: 'Indoor home activities and relaxation',
          reason: 'Evening emissions combine with cooling air, causing a spike in PM2.5 concentrations.',
          safeWindow: 'Stay indoors',
        },
        precautions: [
          'Wear a tightly-fitted N95 or FFP2 respirator if stepping outside.',
          'Keep home windows and exterior doors tightly closed.',
          'Rinse eyes and face with fresh water after arriving home.',
          'Hydrate regularly to keep airway mucous membranes moist.',
        ],
        alternatives: [
          'Replace outdoor run with indoor bodyweight circuit or treadmill exercise.',
          'Conduct walking meetings or phone calls indoors away from traffic corridors.',
        ],
        whyThisPlan: `Current PM2.5 level (${airData.pollutants.pm25} µg/m³) is dangerously elevated above safe thresholds, requiring minimal lung ventilation exposure.`,
        isAiGenerated: false,
      };
    }

    if (isHigh) {
      return {
        summary: `Pollution is elevated in ${city} with AQI ${aqi} (${category}). Proactive timing helps minimize particulate inhalation.`,
        overallRecommendation: 'Shift intense cardio indoors. Schedule outdoor commutes outside peak rush hours when possible.',
        morning: {
          activity: 'Light indoor workout or brief brisk walk with mask',
          reason: 'Cool morning air holds vehicular exhaust near ground level.',
          safeWindow: '7:30 AM - 9:00 AM',
        },
        afternoon: {
          activity: 'Commute and work in well-ventilated indoor spaces',
          reason: 'Wind speed may pick up slightly, but vehicular emissions remain elevated.',
          safeWindow: '1:00 PM - 3:30 PM',
        },
        evening: {
          activity: 'Low-intensity evening walk or indoor home exercise',
          reason: 'Dust settles as traffic slows, but PM levels stay moderate-to-high.',
          safeWindow: '6:30 PM - 8:00 PM',
        },
        precautions: [
          'Carry a certified pollution mask (N95) for transit along major arterial roads.',
          'Keep vehicle air conditioning on recirculation mode during commute.',
          'Avoid idling near congested intersections.',
        ],
        alternatives: [
          'Indoor resistance training or yoga instead of outdoor jog.',
          'Use metro or enclosed mass transit rather than open two-wheeler commute.',
        ],
        whyThisPlan: `With an AQI of ${aqi}, fine particulates (PM2.5: ${airData.pollutants.pm25} µg/m³) can penetrate deep into bronchioles during elevated breathing rates.`,
        isAiGenerated: false,
      };
    }

    return {
      summary: `Air quality in ${city} is currently in a healthy range (${category}, AQI ${aqi}).`,
      overallRecommendation: 'Take full advantage of the clear air for outdoor sports, fresh air ventilation, and active travel.',
      morning: {
        activity: 'Outdoor running, cycling, or brisk walk',
        reason: 'Air is crisp, clean, and safe for high-aerobic exercise.',
        safeWindow: '6:00 AM - 9:00 AM',
      },
      afternoon: {
        activity: 'Normal outdoor transit and open-window office or home ventilation',
        reason: 'Good thermal mixing keeps pollutant levels very low.',
        safeWindow: 'All afternoon',
      },
      evening: {
        activity: 'Outdoor park stroll, sports, or patio dining',
        reason: 'Favorable atmospheric conditions continue into the night.',
        safeWindow: '5:30 PM - 8:30 PM',
      },
      precautions: [
        'Stay hydrated throughout the day.',
        'Choose walking or cycling for short trips to help preserve this clean air quality.',
      ],
      alternatives: [
        'No restrictions needed today; outdoor activities are fully encouraged.',
      ],
      whyThisPlan: `Low particulate concentration (${airData.pollutants.pm25} µg/m³) poses negligible respiratory stress.`,
      isAiGenerated: false,
    };
  }

  private getRuleBasedChatResponse(
    query: string,
    airData?: AirQualityData
  ): { response: string; suggestedFollowUps: string[] } {
    const q = query.toLowerCase();
    const city = airData?.city || 'your city';
    const aqi = airData?.aqi || 120;
    const cat = airData?.category || 'Moderate';

    if (q.includes('run') || q.includes('exercise') || q.includes('workout') || q.includes('walk')) {
      if (aqi > 150) {
        return {
          response: `### Workout Advisory for ${city} (AQI ${aqi} — ${cat})\n\n**Recommendation:** Move high-intensity cardio indoors today.\n\n- **Why?** Heavy aerobic exercise increases your breathing volume by 5–10x, pulling deep into your lungs fine particulate matter (PM2.5: ${airData?.pollutants.pm25 ?? 'elevated'} µg/m³).\n- **Indoor Alternatives:** Bodyweight circuits, yoga, stationary bike, or gym training with air filtration.\n- **If you must walk outdoors:** Choose green parks away from main roads, avoid rush hours, and keep it light.`,
          suggestedFollowUps: ['What are good indoor cardio workouts?', 'When will air quality improve?', 'How do I pick an N95 mask?'],
        };
      } else {
        return {
          response: `### Exercise Guidance for ${city} (AQI ${aqi} — ${cat})\n\n**Recommendation:** Great news! Outdoor exercise is safe today.\n\n- Current AQI is **${aqi} (${cat})**, which poses low to minimal respiratory risk.\n- Morning and early evening are wonderful times for jogging, cycling, or outdoor sports.\n- Enjoy the fresh air!`,
          suggestedFollowUps: ['Plan my day with AI', 'What is PM2.5?', 'Show today’s clean-air challenge'],
        };
      }
    }

    if (q.includes('pm2.5') || q.includes('pm10') || q.includes('pollutant') || q.includes('what is')) {
      return {
        response: `### Understanding Key Air Pollutants\n\n- **PM2.5 (Fine Particles):** Inhalable particles under 2.5 micrometers in diameter—roughly 1/30th the width of a human hair! They penetrate deep into lung alveoli and can enter the bloodstream. Main sources: vehicle exhaust, crop burning, industrial combustion.\n- **PM10 (Coarse Dust):** Particles under 10 micrometers (dust, pollen, construction debris). They irritate the throat, nose, and eyes.\n- **NO2 (Nitrogen Dioxide):** Gas from fuel combustion and traffic. Reacts in sunlight to form ground-level ozone and smog.\n- **Current in ${city}:** PM2.5 is **${airData?.pollutants.pm25 ?? 'N/A'} µg/m³**, PM10 is **${airData?.pollutants.pm10 ?? 'N/A'} µg/m³**.`,
        suggestedFollowUps: ['How does AQI calculate from PM2.5?', 'How can I protect my home air?', 'Is outdoor exercise safe today?'],
      };
    }

    if (q.includes('indoor') || q.includes('home') || q.includes('purifier') || q.includes('plants')) {
      return {
        response: `### Practical Ways to Improve Indoor Air Quality\n\n1. **Seal & Filter during High Pollution:** Keep windows closed during peak traffic hours. Use a True HEPA purifier sized for your room.\n2. **Avoid Indoor Smoke:** Do not burn incense, mosquito coils, or candles in unventilated rooms. Use an exhaust hood when frying food.\n3. **Wet Mopping over Dry Sweeping:** Dry sweeping kicks settled PM10 dust back into the air. Wet mopping traps it effectively.\n4. **Ventilate Selectively:** On days with good outdoor AQI, cross-ventilate your home for 30 minutes in the afternoon.`,
        suggestedFollowUps: ['Does an air purifier remove PM2.5?', 'Best houseplants for indoor air', 'Check current AQI in my city'],
      };
    }

    if (q.includes('action') || q.includes('challenge') || q.includes('reduce') || q.includes('help')) {
      return {
        response: `### 4 Immediate Actions You Can Take Today\n\n1. **Stop Vehicle Idling:** Switch off your engine at traffic stops lasting over 20 seconds. Idling wastes fuel and releases concentrated exhaust.\n2. **Adopt Multi-Leg Active Transit:** Combine walking or cycling for the first/last kilometer with metro or bus transit.\n3. **Proper Waste Management:** Never burn dry leaves or domestic plastic waste; compost dry organic matter.\n4. **Plant & Preserve Urban Canopy:** Native trees and roadside shrubs act as natural particulate dust buffers.`,
        suggestedFollowUps: ['Take today’s Clean-Air Challenge', 'How does traffic idling affect AQI?', 'Show my points and streak'],
      };
    }

    // Default friendly response
    return {
      response: `Hello! I'm your **AirAware Assistant**.\n\nIn **${city}**, the air quality is currently **${aqi} (${cat})** with ${airData?.weather.temperature ?? 24}°C and ${airData?.weather.weatherDescription ?? 'fair conditions'}.\n\nI can help you with:\n- Determining if it's safe to run, cycle, or commute outdoors.\n- Scientific breakdowns of PM2.5, PM10, Ozone, and NO2.\n- Personalized protection tips for children, elderly, or asthma.\n- Daily clean-air habits to reduce your urban footprint.\n\nWhat would you like to know today?`,
      suggestedFollowUps: ['Is outdoor exercise recommended today?', 'Explain today’s AQI', 'What are the main pollution sources?', 'Give me a clean-air action'],
    };
  }

  private generateFollowUps(query: string, airData?: AirQualityData): string[] {
    const q = query.toLowerCase();
    if (q.includes('exercise') || q.includes('run')) {
      return ['What indoor alternative can I do?', 'How does PM2.5 affect heart rate?', 'Suggest a safe time to walk'];
    }
    if (q.includes('aqi') || q.includes('pm2.5')) {
      return ['How is Indian NAQI calculated?', 'Why does pollution peak in mornings?', 'What mask works best?'];
    }
    return [
      'Is outdoor exercise recommended today?',
      `How can I protect my lungs in ${airData?.city || 'the city'}?`,
      'Give me today’s clean-air challenge',
    ];
  }
}

export const geminiService = new GeminiService();
