export interface PollutantValues {
  pm25: number;
  pm10: number;
  no2: number;
  so2: number;
  co: number;
  o3: number;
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
  temperature: number;
  humidity: number;
  windSpeed: number;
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
  isCompleted?: boolean;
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

export interface GeocodedCity {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string;
}
