import { 
  AirQualityData, 
  AIPlanOutput, 
  BadgeProgress, 
  Challenge, 
  ChallengeProgressData, 
  GeocodedCity, 
  UserProfile, 
  UserProfilePlanInput 
} from '../types';

const API_BASE = '/api';

export const api = {
  // Air Quality
  async getCurrentAirQuality(
    city: string = 'Delhi',
    lat?: number,
    lon?: number,
    country?: string,
    admin1?: string
  ): Promise<AirQualityData> {
    const params = new URLSearchParams({ city });
    if (lat !== undefined) params.append('lat', lat.toString());
    if (lon !== undefined) params.append('lon', lon.toString());
    if (country) params.append('country', country);
    if (admin1) params.append('admin1', admin1);

    const res = await fetch(`${API_BASE}/air-quality/current?${params.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch air quality');
    const json = await res.json();
    return json.data;
  },

  async compareAirQuality(city1: string, city2: string): Promise<{
    city1Data: AirQualityData;
    city2Data: AirQualityData;
    betterCity: string;
    difference: number;
    verdict: string;
  }> {
    const params = new URLSearchParams({ city1, city2 });
    const res = await fetch(`${API_BASE}/air-quality/compare?${params.toString()}`);
    if (!res.ok) throw new Error('Failed to compare cities');
    const json = await res.json();
    return json.data;
  },

  async searchCities(query: string): Promise<GeocodedCity[]> {
    if (!query || query.trim().length < 2) return [];
    const res = await fetch(`${API_BASE}/cities/search?q=${encodeURIComponent(query)}`);
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  },

  // AI Services
  async getAISummary(airData: AirQualityData): Promise<string> {
    const res = await fetch(`${API_BASE}/ai/summary`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ airData }),
    });
    if (!res.ok) throw new Error('AI summary failed');
    const json = await res.json();
    return json.summary;
  },

  async getDailyPlan(airData: AirQualityData, userProfile: UserProfilePlanInput): Promise<AIPlanOutput> {
    const res = await fetch(`${API_BASE}/ai/daily-plan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ airData, userProfile }),
    });
    if (!res.ok) throw new Error('AI planner failed');
    const json = await res.json();
    return json.plan;
  },

  async chatWithAssistant(
    messages: { role: 'user' | 'assistant'; content: string }[],
    airData?: AirQualityData
  ): Promise<{ response: string; suggestedFollowUps: string[] }> {
    const res = await fetch(`${API_BASE}/ai/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, airData }),
    });
    if (!res.ok) throw new Error('Chat failed');
    const json = await res.json();
    return {
      response: json.response,
      suggestedFollowUps: json.suggestedFollowUps || [],
    };
  },

  // Challenges & Gamification
  async getTodayTasks(): Promise<Challenge[]> {
    const res = await fetch(`${API_BASE}/challenges/today-tasks`);
    if (!res.ok) throw new Error('Failed to fetch today tasks');
    const json = await res.json();
    return json.data;
  },

  async getTodayChallenge(): Promise<Challenge> {
    const res = await fetch(`${API_BASE}/challenges/today`);
    if (!res.ok) throw new Error('Failed to fetch today challenge');
    const json = await res.json();
    return json.data;
  },

  async getAllChallenges(category?: string): Promise<Challenge[]> {
    const url = category && category !== 'All' 
      ? `${API_BASE}/challenges?category=${encodeURIComponent(category)}`
      : `${API_BASE}/challenges`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch challenges');
    const json = await res.json();
    return json.data;
  },

  async completeChallenge(challengeId: string, points?: number): Promise<{
    profile: UserProfile;
    alreadyCompleted: boolean;
    badges: BadgeProgress[];
  }> {
    const res = await fetch(`${API_BASE}/challenges/complete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ challengeId, points }),
    });
    if (!res.ok) throw new Error('Failed to complete challenge');
    const json = await res.json();
    return json.data;
  },

  async getChallengeProgress(): Promise<ChallengeProgressData> {
    const res = await fetch(`${API_BASE}/challenges/progress`);
    if (!res.ok) throw new Error('Failed to fetch progress');
    const json = await res.json();
    return json.data;
  },

  // User Profile
  async getProfile(): Promise<UserProfile> {
    const res = await fetch(`${API_BASE}/profile`);
    if (!res.ok) throw new Error('Failed to fetch profile');
    const json = await res.json();
    return json.data;
  },

  async updateProfile(updates: Partial<UserProfile>): Promise<UserProfile> {
    const res = await fetch(`${API_BASE}/profile`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    if (!res.ok) throw new Error('Failed to update profile');
    const json = await res.json();
    return json.data;
  },
};
