import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Share2,
  Compass,
  MessageSquare,
  Info,
  Wind,
  Droplets,
  MapPin,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AQIBadge } from '../components/AQIBadge';
import { PollutantCard } from '../components/PollutantCard';
import { AQITrendChart } from '../components/AQITrendChart';
import { api } from '../services/api';
import { Challenge } from '../types';

export const HomePage: React.FC = () => {
  const {
    airData,
    selectedCity,
    isLoading,
    setChatDrawerOpen,
    setActiveShareChallenge,
    completeChallenge,
    setSearchModalOpen,
    userProfile,
  } = useApp();

  const [aiInsight, setAiInsight] = useState<string>('');
  const [insightLoading, setInsightLoading] = useState(false);
  const [todayChallenge, setTodayChallenge] = useState<Challenge | null>(null);
  const [challengeCompleted, setChallengeCompleted] = useState(false);

  // Fetch AI insight & today's challenge
  useEffect(() => {
    async function loadDashboardExtras() {
      if (airData) {
        setInsightLoading(true);
        try {
          const insight = await api.getAISummary(airData);
          setAiInsight(insight);
        } catch (e) {
          console.warn('AI summary fetch note:', e);
          setAiInsight(
            `Air quality in ${airData.city} is currently ${airData.category} (AQI ${airData.aqi}). Sensitive groups should monitor exertion and avoid heavy traffic corridors.`
          );
        } finally {
          setInsightLoading(false);
        }
      }

      try {
        const challenge = await api.getTodayChallenge();
        setTodayChallenge(challenge);
        if (userProfile && userProfile.completedChallenges.includes(challenge.id)) {
          setChallengeCompleted(true);
        }
      } catch (e) {
        console.warn('Failed to load today challenge:', e);
      }
    }

    loadDashboardExtras();
  }, [airData, userProfile]);

  const handleCompleteToday = async () => {
    if (!todayChallenge || challengeCompleted) return;
    const ok = await completeChallenge(todayChallenge.id, todayChallenge.points);
    if (ok) setChallengeCompleted(true);
  };

  const todayDateString = useMemo(() => {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
    });
  }, []);

  return (
    <div className="space-y-6 sm:space-y-8 pb-16">
      {/* =========================================================================
          HERO SECTION — Responsive across Mobile, Tablet, and Desktop
         ========================================================================= */}
      <section className="bg-white border border-[#E4E5E9] rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 shadow-xs relative overflow-hidden transition-all">
        {/* Atmospheric Ambient Glows */}
        <div className="absolute -left-20 -top-20 w-64 sm:w-80 h-64 sm:h-80 rounded-full bg-[#65BFA7]/15 blur-3xl pointer-events-none" />
        <div className="absolute -right-20 -bottom-20 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-[#C7B5D9]/20 blur-3xl pointer-events-none" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 sm:w-80 h-64 sm:h-80 rounded-full bg-[#A8B9D0]/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Top Location & Date Badge */}
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#F9F9FB] border border-[#E4E5E9] text-[#6F7782] text-[11px] sm:text-xs font-normal mb-4 sm:mb-6">
            <span>{todayDateString}</span>
            <span className="hidden xs:inline">•</span>
            <button
              onClick={() => setSearchModalOpen(true)}
              className="inline-flex items-center gap-1 text-[#536C8A] font-medium hover:underline"
            >
              <MapPin className="w-3 h-3 text-[#65BFA7]" />
              <span>{selectedCity}</span>
            </button>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline text-[#65BFA7] font-medium">Real-Time Sensor Station</span>
          </div>

          {/* =============================================================
              HEADING BEFORE LOGO: UNDERSTAND THE AIR. BREATHE BETTER. ACT TOGETHER.
             ============================================================= */}
          <div className="max-w-3xl mx-auto px-2 mb-2 sm:mb-3">
            <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#17191C] leading-[1.12]">
              Understand the air.<br />
              <span className="text-[#536C8A] font-normal">Breathe better. Act together.</span>
            </h1>
          </div>

          {/* =============================================================
              CENTERPIECE: BRAND FLOWER LOGO WITH ANIMATED AIR AROUND IT
             ============================================================= */}
          <div className="relative w-52 h-52 xs:w-60 xs:h-60 sm:w-68 sm:h-68 md:w-76 md:h-76 flex items-center justify-center my-2 sm:my-4">
            {/* Pulsing Outer Clean-Air Aura Rings */}
            <div className="absolute inset-0 rounded-full border border-[#65BFA7]/25 animate-air-pulse pointer-events-none" />
            <div className="absolute inset-3 sm:inset-4 rounded-full border border-[#C7B5D9]/30 animate-air-pulse pointer-events-none [animation-delay:1.5s]" />
            <div className="absolute inset-7 sm:inset-10 rounded-full border border-[#A8B9D0]/30 animate-air-pulse pointer-events-none [animation-delay:2.5s]" />

            {/* Swirling Atmospheric Wind Currents (Clockwise) */}
            <svg
              className="absolute inset-0 w-full h-full animate-air-swirl-slow pointer-events-none"
              viewBox="0 0 320 320"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Outer Air Stream */}
              <circle
                cx="160"
                cy="160"
                r="140"
                stroke="#65BFA7"
                strokeWidth="1.5"
                strokeDasharray="40 18"
                className="opacity-40 breeze-stroke"
              />
              {/* Middle Wind Curve */}
              <circle
                cx="160"
                cy="160"
                r="110"
                stroke="#A8B9D0"
                strokeWidth="1.5"
                strokeDasharray="55 25"
                className="opacity-50 breeze-stroke [animation-delay:2s]"
              />
              {/* Curvilinear breeze swirl paths */}
              <path
                d="M 60,160 A 100,100 0 0,1 260,160"
                stroke="#C7B5D9"
                strokeWidth="1.5"
                strokeDasharray="30 20"
                className="opacity-60"
              />
            </svg>

            {/* Swirling Atmospheric Wind Currents (Counter-Clockwise) */}
            <svg
              className="absolute inset-0 w-full h-full animate-air-swirl-reverse-slow pointer-events-none"
              viewBox="0 0 320 320"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="160"
                cy="160"
                r="82"
                stroke="#536C8A"
                strokeWidth="1.5"
                strokeDasharray="35 15"
                className="opacity-45"
              />
              <path
                d="M 160,242 A 82,82 0 0,1 160,78"
                stroke="#65BFA7"
                strokeWidth="1.5"
                strokeDasharray="25 15"
                className="opacity-55"
              />
            </svg>

            {/* Floating Clean Air Ions / Particles */}
            <div className="absolute top-5 sm:top-6 left-8 sm:left-12 w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#65BFA7] shadow-xs shadow-[#65BFA7] animate-float-particle-1" />
            <div className="absolute bottom-6 sm:bottom-8 right-8 sm:right-12 w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-[#C7B5D9] shadow-xs shadow-[#C7B5D9] animate-float-particle-2" />
            <div className="absolute top-12 sm:top-16 right-7 sm:right-10 w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-[#A8B9D0] shadow-xs shadow-[#A8B9D0] animate-float-particle-3" />
            <div className="absolute bottom-10 sm:bottom-12 left-7 sm:left-10 w-1.5 h-1.5 rounded-full bg-[#65BFA7] animate-float-particle-2" />

            {/* Floating Air Metric Capsule Left (Tablet / Desktop) */}
            <div className="hidden sm:flex absolute -left-2 md:-left-4 top-1/2 -translate-y-1/2 items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-[#E4E5E9] shadow-xs text-xs text-[#17191C] backdrop-blur-xs">
              <Wind className="w-3.5 h-3.5 text-[#536C8A]" />
              <span>{airData?.weather.windSpeed ?? 8} km/h Wind</span>
            </div>

            {/* Floating Air Metric Capsule Right (Tablet / Desktop) */}
            <div className="hidden sm:flex absolute -right-2 md:-right-4 top-1/2 -translate-y-1/2 items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-[#E4E5E9] shadow-xs text-xs text-[#17191C] backdrop-blur-xs">
              <Droplets className="w-3.5 h-3.5 text-[#65BFA7]" />
              <span>{airData?.weather.humidity ?? 62}% Humidity</span>
            </div>

            {/* Center Luminous Halo Backing */}
            <div className="w-26 h-26 xs:w-28 xs:h-28 sm:w-32 sm:h-32 rounded-full bg-white shadow-lg border border-[#E4E5E9]/80 flex items-center justify-center p-2.5 sm:p-3 relative z-10 transition-transform hover:scale-105 duration-300">
              {/* Soft inner glow */}
              <div className="absolute inset-1 sm:inset-2 rounded-full bg-gradient-to-tr from-[#65BFA7]/15 via-[#C7B5D9]/20 to-[#A8B9D0]/20 blur-xs pointer-events-none" />
              {/* Official 6-Petal Flower Brand Logo */}
              <img
                src="/logo.png"
                alt="AirAware Official Flower Logo"
                className="w-18 h-18 xs:w-20 xs:h-20 sm:w-24 sm:h-24 object-contain relative z-10 drop-shadow-xs select-none"
              />
            </div>
          </div>

          {/* Mobile Atmospheric Capsules Strip (Only on small screens) */}
          <div className="flex sm:hidden items-center justify-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F9F9FB] border border-[#E4E5E9] text-[11px] text-[#17191C]">
              <Wind className="w-3 h-3 text-[#536C8A]" />
              <span>{airData?.weather.windSpeed ?? 8} km/h</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F9F9FB] border border-[#E4E5E9] text-[11px] text-[#17191C]">
              <Droplets className="w-3 h-3 text-[#65BFA7]" />
              <span>{airData?.weather.humidity ?? 62}% Humid</span>
            </span>
            {airData && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F9F9FB] border border-[#E4E5E9] text-[11px] text-[#17191C]">
                <span>{airData.weather.temperature}°C</span>
              </span>
            )}
          </div>

          {/* =============================================================
              PARAGRAPH AFTER LOGO: AIRAWARE TURNS INVISIBLE ATMOSPHERIC...
             ============================================================= */}
          <p className="text-xs sm:text-sm md:text-base text-[#6F7782] leading-relaxed max-w-2xl mx-auto font-normal mb-5 sm:mb-6 px-3">
            AirAware turns invisible atmospheric pollution data into personalized daily routines, health protection advice, and practical clean-air micro-actions for modern urban living.
          </p>

          {/* Primary Action Buttons — Responsive Stacking */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3 w-full sm:w-auto px-4 sm:px-0">
            <Link
              to="/air-quality"
              className="flex items-center justify-center gap-2 py-3 px-5 sm:px-6 rounded-xl sm:rounded-full bg-[#536C8A] hover:bg-[#435770] text-white text-xs sm:text-sm font-medium shadow-xs transition-all active:scale-98"
            >
              <span>Explore Live Air Quality</span>
              <ArrowRight className="w-4 h-4 text-[#C7B5D9]" />
            </Link>

            <Link
              to="/planner"
              className="flex items-center justify-center gap-2 py-3 px-5 sm:px-6 rounded-xl sm:rounded-full bg-white hover:bg-[#F9F9FB] border border-[#E4E5E9] text-[#17191C] text-xs sm:text-sm font-medium transition-colors"
            >
              <Compass className="w-4 h-4 text-[#65BFA7]" />
              <span>Plan My Day with AI</span>
            </Link>

            <button
              onClick={() => setChatDrawerOpen(true)}
              className="flex items-center justify-center gap-2 py-3 px-5 rounded-xl sm:rounded-full bg-[#C7B5D9]/20 hover:bg-[#C7B5D9]/30 text-[#536C8A] border border-[#C7B5D9]/40 text-xs sm:text-sm font-medium transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#536C8A]" />
              <span>Ask Assistant</span>
            </button>
          </div>

          {/* Demo Alert if Active */}
          {airData?.isDemo && (
            <div className="mt-6 sm:mt-8 p-3.5 rounded-2xl bg-[#F9F9FB] border border-[#E4E5E9] text-[#6F7782] text-xs flex items-center gap-2.5 max-w-xl text-left mx-3">
              <Info className="w-4 h-4 text-[#536C8A] shrink-0" />
              <span>
                <strong>Demo Mode Active:</strong> Live station is temporarily unreachable. Displaying verified environmental reference model for {selectedCity}.
              </span>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          MAIN HIGHLIGHTS GRID (1 col mobile, 2 col tablet, 3 col desktop)
         ========================================================================= */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {/* 1. Current AQI Card */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-[#E4E5E9] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-medium uppercase tracking-wider text-[#6F7782]">
                Current Air Quality
              </span>
              {airData && (
                <span className="text-[11px] text-[#6F7782]">
                  Updated: {new Date(airData.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              )}
            </div>

            {isLoading ? (
              <div className="animate-pulse space-y-4 py-8">
                <div className="h-16 w-32 bg-[#F9F9FB] rounded-2xl mx-auto" />
                <div className="h-4 w-48 bg-[#F9F9FB] rounded mx-auto" />
              </div>
            ) : airData ? (
              <div className="space-y-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-5xl sm:text-6xl font-light text-[#17191C] tracking-tight">
                    {airData.aqi}
                  </span>
                  <div>
                    <div className="text-xs text-[#6F7782] font-normal mb-1">
                      {airData.scale === 'NAQI' ? 'Indian NAQI' : 'US AQI'}
                    </div>
                    <AQIBadge aqi={airData.aqi} category={airData.category} size="md" />
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#F9F9FB] border border-[#E4E5E9] space-y-1">
                  <div className="text-xs font-medium text-[#17191C]">
                    {airData.categoryInfo.description}
                  </div>
                  <div className="text-xs text-[#6F7782] leading-relaxed">
                    {airData.categoryInfo.cautionaryStatement}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between text-xs text-[#6F7782] pt-1 gap-1">
                  <span>Main Pollutant: <strong className="text-[#17191C] font-medium">{airData.mainPollutant}</strong></span>
                  <span>Temp: <strong className="text-[#17191C] font-medium">{airData.weather.temperature}°C</strong></span>
                </div>
              </div>
            ) : (
              <div className="py-8 text-center text-[#6F7782] text-sm">
                No air quality data available.
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-[#E4E5E9]">
            <Link
              to="/air-quality"
              className="w-full flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#F9F9FB] hover:bg-[#A8B9D0]/15 text-[#17191C] text-xs font-medium transition-colors border border-[#E4E5E9]"
            >
              <span>View Air Quality Details & Comparison</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#536C8A]" />
            </Link>
          </div>
        </div>

        {/* 2. Today's AI Insight Card */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-[#E4E5E9] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-medium uppercase tracking-wider text-[#6F7782] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#C7B5D9]" />
                <span>Today's AI Insight</span>
              </span>
              <span className="text-[10px] font-medium text-[#536C8A] bg-[#C7B5D9]/20 px-2 py-0.5 rounded-full border border-[#C7B5D9]/40">
                Gemini Powered
              </span>
            </div>

            {insightLoading ? (
              <div className="animate-pulse space-y-3 py-6">
                <div className="h-4 bg-[#F9F9FB] rounded w-full" />
                <div className="h-4 bg-[#F9F9FB] rounded w-5/6" />
                <div className="h-4 bg-[#F9F9FB] rounded w-4/6" />
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-[#17191C] leading-relaxed font-normal">
                  "{aiInsight || 'Analyzing current atmospheric patterns for your location...'}"
                </p>

                <div className="p-3.5 rounded-2xl bg-[#C7B5D9]/15 border border-[#C7B5D9]/30 text-xs text-[#536C8A] leading-relaxed">
                  <strong>Personalized Advice:</strong> Align your outdoor errands, workouts, and travel according to live particulate curves.
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-[#E4E5E9] grid grid-cols-2 gap-2">
            <Link
              to="/planner"
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#536C8A] hover:bg-[#435770] text-white text-xs font-medium transition-all"
            >
              <Compass className="w-3.5 h-3.5 text-[#C7B5D9]" />
              <span>Plan My Day</span>
            </Link>
            <button
              onClick={() => setChatDrawerOpen(true)}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-[#E4E5E9] hover:bg-[#F9F9FB] text-[#17191C] text-xs font-medium transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#536C8A]" />
              <span>Ask AI</span>
            </button>
          </div>
        </div>

        {/* 3. Today's Clean-Air Action Card (spans 2 cols on tablet for balance) */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-[#E4E5E9] shadow-xs flex flex-col justify-between md:col-span-2 lg:col-span-1">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-medium uppercase tracking-wider text-[#6F7782]">
                Today's Clean-Air Action
              </span>
              {todayChallenge && (
                <span className="text-xs font-medium text-[#2C6E5C] bg-[#65BFA7]/15 px-2 py-0.5 rounded-full border border-[#65BFA7]/30">
                  +{todayChallenge.points} pts
                </span>
              )}
            </div>

            {todayChallenge ? (
              <div className="space-y-3">
                <div className="text-xs font-medium text-[#536C8A] uppercase tracking-wide">
                  {todayChallenge.category}
                </div>
                <h3 className="text-base font-medium text-[#17191C] leading-snug">
                  {todayChallenge.title}
                </h3>
                <p className="text-xs text-[#6F7782] leading-relaxed line-clamp-3">
                  {todayChallenge.description}
                </p>

                <div className="text-[11px] text-[#6F7782] italic">
                  💡 {todayChallenge.impactTip}
                </div>
              </div>
            ) : (
              <div className="py-6 text-center text-[#6F7782] text-sm">
                Loading daily challenge...
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-[#E4E5E9] flex items-center gap-2">
            <button
              onClick={handleCompleteToday}
              disabled={challengeCompleted}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-medium transition-all ${
                challengeCompleted
                  ? 'bg-[#65BFA7]/15 text-[#2C6E5C] border border-[#65BFA7]/30 cursor-default'
                  : 'bg-[#65BFA7] hover:bg-[#52ad95] text-white shadow-xs active:scale-98'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{challengeCompleted ? 'Completed' : 'Mark Completed'}</span>
            </button>
            <button
              onClick={() => todayChallenge && setActiveShareChallenge(todayChallenge)}
              className="p-2.5 rounded-xl border border-[#E4E5E9] hover:bg-[#F9F9FB] text-[#6F7782] transition-colors"
              title="Share Action Card"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <Link
              to="/actions"
              className="p-2.5 rounded-xl border border-[#E4E5E9] hover:bg-[#F9F9FB] text-[#6F7782] transition-colors"
              title="View All Challenges"
            >
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          24-HOUR TREND FORECAST
         ========================================================================= */}
      {airData && (
        <section>
          <AQITrendChart data={airData.hourlyTrends} />
        </section>
      )}

      {/* =========================================================================
          LIVE POLLUTANT BREAKDOWN (1 col mobile, 2 col tablet, 3 col desktop)
         ========================================================================= */}
      {airData && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <div>
              <h2 className="text-base sm:text-lg font-medium text-[#17191C] tracking-tight">
                Live Pollutant Breakdown
              </h2>
              <p className="text-xs text-[#6F7782]">
                Active atmospheric readings for {selectedCity} compared against standard safe limits
              </p>
            </div>
            <Link
              to="/air-quality"
              className="text-xs font-medium text-[#536C8A] hover:underline self-start sm:self-auto pt-1 sm:pt-0"
            >
              Compare other cities →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
            <PollutantCard
              name="PM2.5"
              fullName="Fine Particulate Matter"
              value={airData.pollutants.pm25}
              safeLimit={60}
              description="Microscopic particles under 2.5 µm that penetrate deep into lung bronchioles and enter the bloodstream."
            />
            <PollutantCard
              name="PM10"
              fullName="Coarse Inhalable Dust"
              value={airData.pollutants.pm10}
              safeLimit={100}
              description="Dust, pollen, and construction particles under 10 µm that cause nasal irritation and coughing."
            />
            <PollutantCard
              name="NO2"
              fullName="Nitrogen Dioxide"
              value={airData.pollutants.no2}
              safeLimit={80}
              description="Combustion byproduct from vehicle exhausts and thermal energy that fuels smog formation."
            />
            <PollutantCard
              name="SO2"
              fullName="Sulfur Dioxide"
              value={airData.pollutants.so2}
              safeLimit={80}
              description="Emitted by industrial coal burning and heavy diesel machinery. Triggers respiratory inflammation."
            />
            <PollutantCard
              name="CO"
              fullName="Carbon Monoxide"
              value={airData.pollutants.co}
              unit="mg/m³"
              safeLimit={2.0}
              description="Colorless, odorless gas from incomplete engine combustion that reduces oxygen delivery to organs."
            />
            <PollutantCard
              name="O3"
              fullName="Ground-level Ozone"
              value={airData.pollutants.o3}
              safeLimit={100}
              description="Secondary pollutant created when nitrogen oxides react with heat and sunlight during midday."
            />
          </div>
        </section>
      )}
    </div>
  );
};
