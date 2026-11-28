import React, { createContext, useContext, useState, useEffect } from 'react';
import { AirQualityData, Challenge, UserProfile } from '../types';
import { api } from '../services/api';
import confetti from 'canvas-confetti';

interface AppContextType {
  airData: AirQualityData | null;
  selectedCity: string;
  isLoading: boolean;
  error: string | null;
  userProfile: UserProfile | null;
  searchModalOpen: boolean;
  chatDrawerOpen: boolean;
  activeShareChallenge: Challenge | null;
  setSearchModalOpen: (open: boolean) => void;
  setChatDrawerOpen: (open: boolean) => void;
  setActiveShareChallenge: (challenge: Challenge | null) => void;
  selectCity: (city: string, lat?: number, lon?: number, country?: string, admin1?: string) => Promise<void>;
  fetchCurrentLocation: () => Promise<void>;
  useCurrentLocation: () => Promise<void>;
  completeChallenge: (challengeId: string, points?: number) => Promise<boolean>;
  refreshProfile: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedCity, setSelectedCity] = useState<string>('Delhi');
  const [airData, setAirData] = useState<AirQualityData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [searchModalOpen, setSearchModalOpen] = useState<boolean>(false);
  const [chatDrawerOpen, setChatDrawerOpen] = useState<boolean>(false);
  const [activeShareChallenge, setActiveShareChallenge] = useState<Challenge | null>(null);

  // Ensure dark mode class is completely removed
  useEffect(() => {
    document.documentElement.classList.remove('dark');
    localStorage.removeItem('airaware_theme');
  }, []);

  // Fetch initial profile and air quality
  useEffect(() => {
    async function init() {
      try {
        const profile = await api.getProfile();
        setUserProfile(profile);
        const initialCity = profile.selectedCity || 'Delhi';
        setSelectedCity(initialCity);
        await loadAirData(initialCity, profile.latitude, profile.longitude);
      } catch (err) {
        console.warn('Initial load error, fetching default city:', err);
        await loadAirData('Delhi');
      }
    }
    init();
  }, []);

  async function loadAirData(city: string, lat?: number, lon?: number, country?: string, admin1?: string) {
    setIsLoading(true);
    setError(null);
    try {
      const data = await api.getCurrentAirQuality(city, lat, lon, country, admin1);
      setAirData(data);
      setSelectedCity(data.city);
    } catch (err) {
      console.error('Error fetching air quality:', err);
      setError('Could not fetch live air quality data. Showing backup information.');
    } finally {
      setIsLoading(false);
    }
  }

  const selectCity = async (city: string, lat?: number, lon?: number, country?: string, admin1?: string) => {
    setSelectedCity(city);
    await loadAirData(city, lat, lon, country, admin1);
    // Update preference in profile
    try {
      const updated = await api.updateProfile({ selectedCity: city, latitude: lat, longitude: lon });
      setUserProfile(updated);
    } catch (e) {
      console.warn('Failed to persist selected city preference:', e);
    }
  };

  const fetchCurrentLocation = async (): Promise<void> => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setIsLoading(true);
    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            await selectCity('My Location', latitude, longitude);
          } catch (err) {
            console.warn('Geolocation selectCity error:', err);
            setError('Failed to load air quality for current location.');
          } finally {
            setIsLoading(false);
            resolve();
          }
        },
        (geoError) => {
          setIsLoading(false);
          let msg = 'Unable to retrieve location.';
          if (geoError.code === geoError.PERMISSION_DENIED) {
            msg = 'Location permission was denied. You can still search any city manually.';
          }
          setError(msg);
          resolve();
        },
        { timeout: 10000 }
      );
    });
  };

  const useCurrentLocation = fetchCurrentLocation;

  const completeChallenge = async (challengeId: string, points?: number): Promise<boolean> => {
    try {
      const res = await api.completeChallenge(challengeId, points);
      setUserProfile(res.profile);

      // Trigger celebratory confetti effect
      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.7 },
          colors: ['#65BFA7', '#536C8A', '#C7B5D9', '#A8B9D0'],
        });
      } catch {
        // ignore if canvas not supported
      }

      return !res.alreadyCompleted;
    } catch (err) {
      console.error('Failed to complete challenge:', err);
      return false;
    }
  };

  const refreshProfile = async () => {
    try {
      const profile = await api.getProfile();
      setUserProfile(profile);
    } catch (e) {
      console.warn('Failed to refresh profile:', e);
    }
  };

  return (
    <AppContext.Provider
      value={{
        airData,
        selectedCity,
        isLoading,
        error,
        userProfile,
        searchModalOpen,
        chatDrawerOpen,
        activeShareChallenge,
        setSearchModalOpen,
        setChatDrawerOpen,
        setActiveShareChallenge,
        selectCity,
        fetchCurrentLocation,
        useCurrentLocation,
        completeChallenge,
        refreshProfile,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
