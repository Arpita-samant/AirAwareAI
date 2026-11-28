export interface PollutantValues {
  pm25: number;       // µg/m³
  pm10: number;       // µg/m³
  no2: number;        // µg/m³
  so2: number;        // µg/m³
  co: number;         // µg/m³ or mg/m³
  o3: number;         // µg/m³
}

export type AQICategory = 
  | 'Good'
  | 'Satisfactory'
  | 'Moderate'
  | 'Poor'
  | 'Very Poor'
  | 'Severe';

export interface AQICategoryInfo {
  category: AQICategory;
  color: string;
  badgeBg: string;
  badgeText: string;
  description: string;
  healthImplications: string;
  cautionaryStatement: string;
}

export interface WeatherData {
  temperature: number; // °C
  humidity: number;    // %
  windSpeed: number;   // km/h
  weatherCode: number;
  weatherDescription: string;
}

export interface HourlyAQIData {
  time: string;
  aqi: number;
  pm25: number;
  pm10: number;
}

export interface AirQualityData {
  city: string;
  state?: string;
  country: string;
  latitude: number;
  longitude: number;
  aqi: number;
  scale: 'NAQI' | 'US_AQI';
  category: AQICategory;
  categoryInfo: AQICategoryInfo;
  mainPollutant: string;
  pollutants: PollutantValues;
  weather: WeatherData;
  hourlyTrends: HourlyAQIData[];
  timestamp: string;
  isDemo: boolean;
  dataSource: string;
}

export interface Challenge {
  id: string;
  title: string;
  category: 'Transportation' | 'Energy' | 'Waste' | 'Home' | 'Awareness' | 'Community' | 'Green habits';
  description: string;
  whyItMatters: string;
  actionSteps: string[];
  estimatedTime: string;
  difficulty: 'Easy' | 'Medium' | 'Challenging';
  points: number;
  impactTip: string;
}

export interface ChallengeCompletion {
  id: string;
  challengeId: string;
  completedAt: string;
  pointsEarned: number;
}

export interface UserProfile {
  id: string;
  displayName: string;
  selectedCity: string;
  latitude?: number;
  longitude?: number;
  ageGroup: string;
  dailyRoutine: string;
  activities: string[];
  commuteType: string;
  outdoorHours: number;
  preference: 'indoor' | 'outdoor' | 'balanced';
  sensitivity: 'none' | 'mild' | 'moderate' | 'high';
  respiratorySensitivities?: string;
  points: number;
  streak: number;
  lastActiveDate: string;
  completedChallenges: string[];
  badges: string[];
}

export interface BadgeProgress {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
}

export interface ChallengeProgressData {
  points: number;
  streak: number;
  completedChallenges: string[];
  badges: string[];
  badgeProgress: BadgeProgress[];
}

export interface UserProfilePlanInput {
  activities?: string[];
  ageGroup?: string;
  commuteType?: string;
  outdoorHours?: number;
  sensitivity?: string;
  notes?: string;
}

export interface OpenMeteoGeocodingItem {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
}

export interface WAQIApiResponseData {
  aqi?: number;
  iaqi?: {
    pm25?: { v: number };
    pm10?: { v: number };
    no2?: { v: number };
    so2?: { v: number };
    co?: { v: number };
    o3?: { v: number };
  };
  city?: {
    name?: string;
    geo?: [number, number];
  };
  attributions?: Array<{
    url?: string;
    name?: string;
  }>;
  time?: {
    s?: string;
    tz?: string;
    v?: number;
    iso?: string;
  };
}

export interface WeatherApiResponseData {
  current?: {
    temp_c?: number;
    humidity?: number;
    wind_kph?: number;
    condition?: {
      text?: string;
      code?: number;
    };
  };
}

export interface AIPlanOutput {
  summary: string;
  overallRecommendation: string;
  morning: {
    activity: string;
    reason: string;
    safeWindow?: string;
  };
  afternoon: {
    activity: string;
    reason: string;
    safeWindow?: string;
  };
  evening: {
    activity: string;
    reason: string;
    safeWindow?: string;
  };
  precautions: string[];
  alternatives: string[];
  whyThisPlan: string;
  isAiGenerated: boolean;
}
