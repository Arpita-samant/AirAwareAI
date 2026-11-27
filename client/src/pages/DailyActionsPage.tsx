import React, { useState, useEffect } from 'react';
import {
  Activity,
  Award,
  Flame,
  CheckCircle2,
  Share2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { Challenge } from '../types';

const CATEGORIES = [
  'All',
  'Transportation',
  'Home',
  'Energy',
  'Waste',
  'Green habits',
  'Awareness',
  'Community',
];

export const DailyActionsPage: React.FC = () => {
  const { userProfile, completeChallenge, setActiveShareChallenge } = useApp();
  const [todayChallenge, setTodayChallenge] = useState<Challenge | null>(null);
  const [allChallenges, setAllChallenges] = useState<Challenge[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [badges, setBadges] = useState<any[]>([]);

  useEffect(() => {
    async function loadData() {
      try {
        const [today, list, progress] = await Promise.all([
          api.getTodayChallenge(),
          api.getAllChallenges(),
          api.getChallengeProgress(),
        ]);
        setTodayChallenge(today);
        setAllChallenges(list);
        setBadges(progress.badges || []);
      } catch (err) {
        console.error('Failed to load challenges:', err);
      }
    }
    loadData();
  }, [userProfile]);

  const handleComplete = async (challenge: Challenge) => {
    const isCompleted = userProfile?.completedChallenges.includes(challenge.id);
    if (isCompleted) return;

    await completeChallenge(challenge.id, challenge.points);
  };

  const filteredChallenges =
    selectedCategory === 'All'
      ? allChallenges
      : allChallenges.filter((c) => c.category.toLowerCase() === selectedCategory.toLowerCase());

  const currentPoints = userProfile?.points || 0;
  const currentStreak = userProfile?.streak || 0;

  // Next badge goal
  const nextTarget = currentPoints < 100 ? 100 : currentPoints < 250 ? 250 : 500;
  const progressPercent = Math.min(100, Math.round((currentPoints / nextTarget) * 100));

  return (
    <div className="space-y-10 pb-16">
      {/* Header Banner */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4E5E9] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#65BFA7]/15 text-[#2C6E5C] border border-[#65BFA7]/30 text-xs font-medium mb-2">
              <img src="/logo.png" alt="AirAware Flower" className="w-3.5 h-3.5 object-contain" />
              <span>Clean-Air Action & Gamification</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-light text-[#17191C] tracking-tight">
              Daily Clean-Air Actions
            </h1>
            <p className="text-xs sm:text-sm text-[#6F7782] mt-1 max-w-2xl font-normal">
              Micro-actions taken by millions of citizens create macro-impact on urban air quality. Complete daily challenges, maintain streaks, and share milestones.
            </p>
          </div>

          {/* Gamification Stats Card */}
          <div className="flex items-center gap-3">
            <div className="p-3.5 rounded-2xl bg-[#F9F9FB] border border-[#E4E5E9] text-center min-w-[90px]">
              <div className="flex items-center justify-center gap-1 text-amber-600 mb-0.5">
                <Flame className="w-4 h-4 fill-amber-500" />
                <span className="text-lg font-light">{currentStreak}</span>
              </div>
              <div className="text-[10px] font-medium uppercase tracking-wider text-[#6F7782]">Day Streak</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#F9F9FB] border border-[#E4E5E9] text-center min-w-[90px]">
              <div className="flex items-center justify-center gap-1 text-[#65BFA7] mb-0.5">
                <Award className="w-4 h-4" />
                <span className="text-lg font-light">{currentPoints}</span>
              </div>
              <div className="text-[10px] font-medium uppercase tracking-wider text-[#6F7782]">Total Points</div>
            </div>
          </div>
        </div>

        {/* Level & Points Progress Bar */}
        <div className="mt-6 pt-4 border-t border-[#E4E5E9]">
          <div className="flex items-center justify-between text-xs font-normal mb-1.5">
            <span className="text-[#6F7782]">
              Badge Progress: <strong className="text-[#17191C]">{currentPoints}</strong> / {nextTarget} points
            </span>
            <span className="text-[#536C8A] font-medium">{progressPercent}% complete</span>
          </div>
          <div className="w-full bg-[#F9F9FB] border border-[#E4E5E9] h-2 rounded-full overflow-hidden">
            <div
              className="bg-[#536C8A] h-full rounded-full transition-all duration-700"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </section>

      {/* Featured Today Challenge */}
      {todayChallenge && (
        <section className="bg-white border border-[#E4E5E9] rounded-3xl p-6 sm:p-10 shadow-xs relative overflow-hidden">
          <div className="absolute right-0 top-0 w-80 h-80 rounded-full bg-[#C7B5D9]/15 blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#536C8A]/10 text-[#536C8A] font-medium text-xs uppercase tracking-wider border border-[#536C8A]/20">
                Today's Featured Challenge
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#F9F9FB] text-[#6F7782] border border-[#E4E5E9] text-xs font-normal">
                {todayChallenge.category}
              </span>
              <span className="text-xs text-[#2C6E5C] bg-[#65BFA7]/15 px-2 py-0.5 rounded-full border border-[#65BFA7]/30 font-medium ml-auto">
                +{todayChallenge.points} Clean Points
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-light text-[#17191C] leading-tight">
              {todayChallenge.title}
            </h2>

            <p className="text-sm text-[#6F7782] leading-relaxed font-normal">
              {todayChallenge.description}
            </p>

            <div className="p-4 rounded-2xl bg-[#F9F9FB] border border-[#E4E5E9] space-y-1.5">
              <div className="text-xs font-medium text-[#536C8A] uppercase tracking-wider">
                Why this matters:
              </div>
              <div className="text-xs text-[#6F7782] leading-relaxed font-normal">
                {todayChallenge.whyItMatters}
              </div>
            </div>

            {/* Action Steps */}
            <div className="space-y-2 pt-2">
              <div className="text-xs font-medium text-[#17191C] uppercase tracking-wider mb-2">
                Action Steps:
              </div>
              {todayChallenge.actionSteps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-[#17191C]">
                  <span className="w-5 h-5 rounded-full bg-[#A8B9D0]/25 text-[#536C8A] font-medium flex items-center justify-center shrink-0 text-[11px] mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              {userProfile?.completedChallenges.includes(todayChallenge.id) ? (
                <div className="flex items-center gap-2 py-2.5 px-6 rounded-xl bg-[#65BFA7]/15 text-[#2C6E5C] border border-[#65BFA7]/30 text-xs sm:text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Challenge Completed for Today!</span>
                </div>
              ) : (
                <button
                  onClick={() => handleComplete(todayChallenge)}
                  className="flex items-center gap-2 py-2.5 px-6 rounded-xl bg-[#65BFA7] hover:bg-[#52ad95] text-white font-medium text-xs sm:text-sm shadow-xs transition-all active:scale-98"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Mark Challenge Complete</span>
                </button>
              )}

              <button
                onClick={() => setActiveShareChallenge(todayChallenge)}
                className="flex items-center gap-2 py-2.5 px-5 rounded-xl bg-white hover:bg-[#F9F9FB] text-[#17191C] font-medium text-xs sm:text-sm transition-colors border border-[#E4E5E9]"
              >
                <Share2 className="w-4 h-4 text-[#536C8A]" />
                <span>Share Action Card</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Achievement Badges Grid */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4E5E9] shadow-xs space-y-4">
        <div>
          <h2 className="text-base font-medium text-[#17191C]">Achievement Badges</h2>
          <p className="text-xs text-[#6F7782]">Milestones unlocked through continuous clean-air habits</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`p-4 rounded-2xl border text-center transition-all ${
                b.unlocked
                  ? 'bg-white border-[#E4E5E9] shadow-2xs'
                  : 'bg-[#F9F9FB] border-[#E4E5E9]/60 opacity-50 grayscale'
              }`}
            >
              <div className="text-3xl mb-2">{b.icon}</div>
              <div className="font-medium text-xs text-[#17191C] mb-1">{b.name}</div>
              <div className="text-[10px] text-[#6F7782] leading-snug">{b.description}</div>
              <div className="mt-2 text-[10px] font-medium">
                {b.unlocked ? (
                  <span className="text-[#2C6E5C]">✓ Unlocked</span>
                ) : (
                  <span className="text-[#6F7782]">Locked</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 30+ Challenges Explorer */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-medium text-[#17191C] tracking-tight">
              30+ Clean-Air Habits Collection
            </h2>
            <p className="text-xs text-[#6F7782] mt-1 font-normal">
              Browse all daily actions across transportation, energy, waste, and community advocacy.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-xs transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#536C8A] text-white font-medium shadow-2xs'
                    : 'bg-white border border-[#E4E5E9] text-[#6F7782] hover:bg-[#F9F9FB]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Challenges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredChallenges.map((c) => {
            const isCompleted = userProfile?.completedChallenges.includes(c.id);
            return (
              <div
                key={c.id}
                className="bg-white rounded-3xl p-6 border border-[#E4E5E9] shadow-2xs hover:border-[#536C8A]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-medium uppercase tracking-wider text-[#536C8A] bg-[#536C8A]/10 px-2.5 py-0.5 rounded-full border border-[#536C8A]/20">
                      {c.category}
                    </span>
                    <span className="text-xs font-medium text-[#2C6E5C] bg-[#65BFA7]/15 px-2 py-0.5 rounded-full">
                      +{c.points} pts
                    </span>
                  </div>

                  <h3 className="text-base font-medium text-[#17191C] mb-2 leading-snug">
                    {c.title}
                  </h3>

                  <p className="text-xs text-[#6F7782] leading-relaxed mb-4 line-clamp-3">
                    {c.description}
                  </p>

                  <div className="p-3 rounded-2xl bg-[#F9F9FB] border border-[#E4E5E9] text-[11px] text-[#6F7782] space-y-1 mb-4">
                    <div className="font-medium text-[#17191C]">Why it matters:</div>
                    <div className="line-clamp-2">{c.whyItMatters}</div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E4E5E9] flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleComplete(c)}
                    disabled={isCompleted}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-medium transition-all ${
                      isCompleted
                        ? 'bg-[#65BFA7]/15 text-[#2C6E5C] border border-[#65BFA7]/30'
                        : 'bg-[#536C8A] hover:bg-[#435770] text-white'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isCompleted ? 'Completed' : 'Complete'}</span>
                  </button>

                  <button
                    onClick={() => setActiveShareChallenge(c)}
                    className="p-2 rounded-xl border border-[#E4E5E9] hover:bg-[#F9F9FB] text-[#6F7782] transition-colors"
                    title="Share Action Card"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
