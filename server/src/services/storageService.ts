import mongoose from 'mongoose';
import { ChallengeCompletion, UserProfile } from '../types/index.js';

// In-memory / cache store for guest and fallback sessions
const userStore = new Map<string, UserProfile>();
const completionsStore: ChallengeCompletion[] = [];

// Initialize default guest profile
const DEFAULT_GUEST_PROFILE: UserProfile = {
  id: 'guest',
  displayName: 'Eco Citizen',
  selectedCity: 'Delhi',
  latitude: 28.6139,
  longitude: 77.2090,
  ageGroup: 'Adult (18-64)',
  dailyRoutine: 'Standard urban routine with office commute',
  activities: ['Walking', 'Commuting', 'Light Exercise'],
  commuteType: 'Public Transit / Metro',
  outdoorHours: 2,
  preference: 'balanced',
  sensitivity: 'none',
  points: 0,
  streak: 0,
  lastActiveDate: '',
  completedChallenges: [],
  badges: [],
};

userStore.set('guest', { ...DEFAULT_GUEST_PROFILE });

export class StorageService {
  private isMongoConnected: boolean = false;

  async init(): Promise<void> {
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
      console.log('No MONGODB_URI provided. Running in high-performance memory storage mode.');
      return;
    }

    try {
      await mongoose.connect(mongoUri, {
        serverSelectionTimeoutMS: 2500,
      });
      this.isMongoConnected = true;
      console.log('MongoDB successfully connected.');
    } catch (error) {
      console.log('MongoDB connection not available. Seamlessly operating in built-in memory storage mode.');
      this.isMongoConnected = false;
    }
  }

  async getProfile(userId: string = 'guest'): Promise<UserProfile> {
    const existing = userStore.get(userId);
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    if (existing) {
      // If user missed a day and has not completed a task today, reset streak to 0
      if (existing.lastActiveDate && existing.lastActiveDate !== today && existing.lastActiveDate !== yesterday) {
        existing.streak = 0;
      }
      return existing;
    }

    const fresh = { ...DEFAULT_GUEST_PROFILE, id: userId };
    userStore.set(userId, fresh);
    return fresh;
  }

  async updateProfile(userId: string = 'guest', updates: Partial<UserProfile>): Promise<UserProfile> {
    const current = await this.getProfile(userId);
    const updated: UserProfile = {
      ...current,
      ...updates,
      id: userId,
    };
    userStore.set(userId, updated);
    return updated;
  }

  async completeChallenge(
    userId: string = 'guest',
    challengeId: string,
    points: number
  ): Promise<{ profile: UserProfile; alreadyCompleted: boolean }> {
    const profile = await this.getProfile(userId);
    const today = new Date().toISOString().split('T')[0];

    if (profile.completedChallenges.includes(challengeId)) {
      return { profile, alreadyCompleted: true };
    }

    // Check streak
    let newStreak = profile.streak;
    const lastActive = profile.lastActiveDate;
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    if (lastActive === yesterday) {
      newStreak += 1;
    } else if (lastActive === today) {
      newStreak = Math.max(1, profile.streak);
    } else {
      newStreak = 1;
    }

    const updatedCompleted = [...profile.completedChallenges, challengeId];
    const updatedPoints = profile.points + points;

    const completion: ChallengeCompletion = {
      id: `comp-${Date.now()}`,
      challengeId,
      completedAt: new Date().toISOString(),
      pointsEarned: points,
    };
    completionsStore.push(completion);

    const updatedProfile: UserProfile = {
      ...profile,
      points: updatedPoints,
      streak: newStreak,
      lastActiveDate: today,
      completedChallenges: updatedCompleted,
    };

    userStore.set(userId, updatedProfile);
    return { profile: updatedProfile, alreadyCompleted: false };
  }

  async getCompletionHistory(): Promise<ChallengeCompletion[]> {
    return [...completionsStore];
  }
}

export const storageService = new StorageService();
