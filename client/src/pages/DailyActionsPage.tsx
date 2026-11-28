import React, { useState, useEffect, useMemo } from 'react';
import {
  Award,
  Flame,
  CheckCircle2,
  Share2,
  Sparkles,
  Clock,
  Bike,
  Home,
  Zap,
  Recycle,
  Leaf,
  Megaphone,
  Users,
  Check,
  Lightbulb,
  TrendingUp,
  Calendar,
  Search,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { Challenge } from '../types';

// Fallback pool of simple, realistic clean-air tasks in case server is delayed
const FALLBACK_TASKS: Challenge[] = [
  {
    id: 'ch-01',
    title: 'Avoid Unnecessary Vehicle Idling',
    category: 'Transportation',
    description: 'Switch off your car, scooter, or bike engine at red lights or when waiting curbside for more than 20 seconds.',
    whyItMatters: 'Idling engines burn fuel inefficiently, releasing concentrated toxic gases directly into street-level pedestrian air.',
    actionSteps: [
      'Notice when stopped at a red traffic signal longer than 20 seconds.',
      'Turn the ignition or start-stop button off.',
      'Restart smoothly when the light turns green.',
    ],
    estimatedTime: '2 mins',
    difficulty: 'Easy',
    points: 15,
    impactTip: 'Saves up to 0.5 liters of fuel and prevents 1.2 kg of CO2 per week.',
  },
  {
    id: 'ch-02',
    title: 'Take Public Transit or Metro',
    category: 'Transportation',
    description: 'Replace a single private vehicle trip today with the metro, local electric bus, or shared commuter train.',
    whyItMatters: 'Mass transit drastically slashes urban tailpipe emissions per passenger kilometer.',
    actionSteps: [
      'Check your route using your local transit app.',
      'Board the metro or bus for your commute.',
      'Relax, read, or listen to a podcast on the way.',
    ],
    estimatedTime: '20 mins',
    difficulty: 'Medium',
    points: 25,
    impactTip: 'Reduces your personal travel carbon footprint by up to 76%.',
  },
  {
    id: 'ch-05',
    title: 'Switch to Wet-Mopping Instead of Dry Sweeping',
    category: 'Home',
    description: 'Clean your room or balcony floor with a damp mop instead of dry sweeping.',
    whyItMatters: 'Dry sweeping kicks up settled PM2.5 and PM10 dust back into the air where it stays suspended for hours.',
    actionSteps: [
      'Dampen a microfiber cloth or mop with plain water.',
      'Wipe down dusty floor areas from corners toward the door.',
      'Rinse out the mop to trap the fine particulates.',
    ],
    estimatedTime: '10 mins',
    difficulty: 'Easy',
    points: 15,
    impactTip: 'Keeps settled particulate dust from re-entering your respiratory system.',
  },
  {
    id: 'ch-07',
    title: 'Wipe or Rinse AC / Fan Blades',
    category: 'Home',
    description: 'Wipe the dust off ceiling fan blades or rinse your AC pre-filter under running water.',
    whyItMatters: 'Dusty fans and filters circulate fine allergens and force motors to consume 15% more electricity.',
    actionSteps: [
      'Turn off the appliance switch safely.',
      'Wipe blades with a damp cloth or slide out the washable mesh filter.',
      'Air dry and reinstall for fresher air circulation.',
    ],
    estimatedTime: '10 mins',
    difficulty: 'Easy',
    points: 20,
    impactTip: 'Significantly improves indoor air velocity and traps airborne dust.',
  },
  {
    id: 'ch-11',
    title: 'Turn Off Phantom Electronic Plugs',
    category: 'Energy',
    description: 'Switch off power strips, laptop chargers, and TV set-top boxes at the wall socket when not in active use.',
    whyItMatters: 'Standby power accounts for 5–10% of household energy consumption supplied by fossil fuel power plants.',
    actionSteps: [
      'Spot plugged-in chargers and appliances left on standby.',
      'Flip the main wall switch off.',
      'Plug in only when actively charging.',
    ],
    estimatedTime: '3 mins',
    difficulty: 'Easy',
    points: 15,
    impactTip: 'Reduces coal-fired power plant grid load and cuts electricity bills.',
  },
  {
    id: 'ch-14',
    title: 'Water a Plant or Add a Desk Green',
    category: 'Green habits',
    description: 'Water an indoor plant, balcony pot, or place a simple air-purifying plant like Money Plant or Snake Plant on your desk.',
    whyItMatters: 'Plants humidify dry indoor environments and absorb airborne volatile organic compounds (VOCs).',
    actionSteps: [
      'Check the soil of your household or balcony plants.',
      'Give them a gentle drink of water.',
      'Place them near natural daylight.',
    ],
    estimatedTime: '5 mins',
    difficulty: 'Easy',
    points: 15,
    impactTip: 'Indoor greens boost relative humidity and naturally filter trace pollutants.',
  },
  {
    id: 'ch-16',
    title: 'Check Live AQI Before Outdoor Exercise',
    category: 'Awareness',
    description: 'Open AirAware AI before heading out for a jog, walk, or commute and check your city’s current PM2.5 level.',
    whyItMatters: 'Avoiding outdoor exertion during heavy particulate spikes prevents deep lung irritation.',
    actionSteps: [
      'Check the live AQI card right here in AirAware AI.',
      'Note whether early morning or afternoon is cleaner today.',
      'Choose the safest window for outdoor exercise.',
    ],
    estimatedTime: '2 mins',
    difficulty: 'Easy',
    points: 15,
    impactTip: 'Prevents acute respiratory strain by dodging peak diurnal pollution hours.',
  },
];

const LOCAL_STORAGE_KEY = 'airaware_daily_actions_data_v2';

interface StoredActionsData {
  todayDate: string; // YYYY-MM-DD
  todayCompletedTaskIds: string[]; // completed today
  allCompletedTaskIds: string[]; // completed lifetime
  totalPoints: number;
  streak: number;
  lastCompletedDate: string; // YYYY-MM-DD
}

// Format local date YYYY-MM-DD
const getLocalDateString = (offsetDays: number = 0): string => {
  const d = new Date(Date.now() + offsetDays * 86400000);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Badges Milestone Configuration
const BADGES = [
  {
    id: 'badge-first-step',
    name: 'Clean Air Pioneer',
    description: 'Completed your very first clean-air habit.',
    icon: '🌱',
    target: '1 task completed',
    isUnlocked: (pts: number, count: number, _streak: number) => count >= 1,
  },
  {
    id: 'badge-streak-3',
    name: 'Consistent Guardian',
    description: 'Maintained a 3-day active clean-air streak.',
    icon: '🔥',
    target: '3 day streak',
    isUnlocked: (_pts: number, _count: number, streak: number) => streak >= 3,
  },
  {
    id: 'badge-streak-7',
    name: 'Weekly Champion',
    description: 'Completed 7 days in a row of positive action.',
    icon: '⭐',
    target: '7 day streak',
    isUnlocked: (_pts: number, _count: number, streak: number) => streak >= 7,
  },
  {
    id: 'badge-century',
    name: 'Century Contributor',
    description: 'Earned 100+ clean-air reward points.',
    icon: '🎯',
    target: '100 points',
    isUnlocked: (pts: number, _count: number, _streak: number) => pts >= 100,
  },
  {
    id: 'badge-master',
    name: 'Urban Atmosphere Hero',
    description: 'Earned 250+ points through dedicated urban actions.',
    icon: '👑',
    target: '250 points',
    isUnlocked: (pts: number, _count: number, _streak: number) => pts >= 250,
  },
  {
    id: 'badge-champion',
    name: 'Eco Master',
    description: 'Reached 500 clean-air impact points.',
    icon: '🏆',
    target: '500 points',
    isUnlocked: (pts: number, _count: number, _streak: number) => pts >= 500,
  },
];

const getCategoryIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case 'transportation':
      return <Bike className="w-3.5 h-3.5" />;
    case 'home':
      return <Home className="w-3.5 h-3.5" />;
    case 'energy':
      return <Zap className="w-3.5 h-3.5" />;
    case 'waste':
      return <Recycle className="w-3.5 h-3.5" />;
    case 'green habits':
      return <Leaf className="w-3.5 h-3.5" />;
    case 'awareness':
      return <Megaphone className="w-3.5 h-3.5" />;
    case 'community':
      return <Users className="w-3.5 h-3.5" />;
    default:
      return <Sparkles className="w-3.5 h-3.5" />;
  }
};

export const DailyActionsPage: React.FC = () => {
  const { setActiveShareChallenge, completeChallenge, userProfile, airData, selectedCity } = useApp();

  const todayStr = useMemo(() => getLocalDateString(0), []);
  const yesterdayStr = useMemo(() => getLocalDateString(-1), []);

  // Today's 3 tasks
  const [dailyTasks, setDailyTasks] = useState<Challenge[]>([]);
  const [isLoadingTasks, setIsLoadingTasks] = useState<boolean>(true);

  // User persistent progress state
  const [totalPoints, setTotalPoints] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [lastCompletedDate, setLastCompletedDate] = useState<string>('');
  const [todayCompletedIds, setTodayCompletedIds] = useState<string[]>([]);
  const [allCompletedIds, setAllCompletedIds] = useState<string[]>([]);

  // Explorer search & toggle state
  const [allHabits, setAllHabits] = useState<Challenge[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAllHabits, setShowAllHabits] = useState<boolean>(false);
  const [expandedSteps, setExpandedSteps] = useState<Record<string, boolean>>({});

  // 1. Initialize persistent state from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (raw) {
        const parsed: StoredActionsData = JSON.parse(raw);

        // Check if date rolled over to a new day
        if (parsed.todayDate !== todayStr) {
          // New day rollover:
          // Keep previous total points, all completed IDs, and earned badges
          // Reset today's completed task list for the 3 new tasks
          const isStreakActive = parsed.lastCompletedDate === yesterdayStr || parsed.lastCompletedDate === todayStr;
          const currentStreak = isStreakActive ? parsed.streak : 0;

          const updated: StoredActionsData = {
            todayDate: todayStr,
            todayCompletedTaskIds: [],
            allCompletedTaskIds: parsed.allCompletedTaskIds || [],
            totalPoints: parsed.totalPoints || 0,
            streak: currentStreak,
            lastCompletedDate: parsed.lastCompletedDate || '',
          };

          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
          setTotalPoints(updated.totalPoints);
          setStreak(updated.streak);
          setLastCompletedDate(updated.lastCompletedDate);
          setTodayCompletedIds([]);
          setAllCompletedIds(updated.allCompletedTaskIds);
        } else {
          // Same day: restore progress
          setTotalPoints(parsed.totalPoints || 0);
          setStreak(parsed.streak || 0);
          setLastCompletedDate(parsed.lastCompletedDate || '');
          setTodayCompletedIds(parsed.todayCompletedTaskIds || []);
          setAllCompletedIds(parsed.allCompletedTaskIds || []);
        }
      } else {
        // Initial setup
        const initialPoints = userProfile?.points || 0;
        const initialStreak = userProfile?.streak || 0;
        const initialCompleted = userProfile?.completedChallenges || [];

        const initialData: StoredActionsData = {
          todayDate: todayStr,
          todayCompletedTaskIds: [],
          allCompletedTaskIds: initialCompleted,
          totalPoints: initialPoints,
          streak: initialStreak,
          lastCompletedDate: userProfile?.lastActiveDate || '',
        };

        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialData));
        setTotalPoints(initialPoints);
        setStreak(initialStreak);
        setLastCompletedDate(initialData.lastCompletedDate);
        setTodayCompletedIds([]);
        setAllCompletedIds(initialCompleted);
      }
    } catch (e) {
      console.warn('Could not read from localStorage:', e);
    }
  }, [todayStr, yesterdayStr]);

  // 2. Fetch the 3 clean-air tasks for today from backend (with deterministic daily fallback)
  useEffect(() => {
    async function fetchTasks() {
      setIsLoadingTasks(true);
      try {
        const [tasks, fullList] = await Promise.all([
          api.getTodayTasks(),
          api.getAllChallenges(),
        ]);
        if (tasks && tasks.length >= 3) {
          setDailyTasks(tasks.slice(0, 3));
        } else {
          setDailyTasks(pickFallbackTasks(todayStr));
        }
        setAllHabits(fullList || []);
      } catch (err) {
        console.warn('API error, utilizing fallback 3 daily tasks:', err);
        setDailyTasks(pickFallbackTasks(todayStr));
        setAllHabits(FALLBACK_TASKS);
      } finally {
        setIsLoadingTasks(false);
      }
    }

    fetchTasks();
  }, [todayStr]);

  // Helper to pick 3 distinct tasks deterministically from fallback pool based on day
  const pickFallbackTasks = (dateString: string): Challenge[] => {
    let hash = 0;
    for (let i = 0; i < dateString.length; i++) {
      hash = (hash * 31 + dateString.charCodeAt(i)) >>> 0;
    }
    const len = FALLBACK_TASKS.length;
    const i1 = hash % len;
    const i2 = (hash + 2) % len;
    const i3 = (hash + 4) % len;
    return [
      FALLBACK_TASKS[i1],
      FALLBACK_TASKS[i2],
      FALLBACK_TASKS[i3],
    ];
  };

  // 3. Mark task as completed (single-award, streak track, persistent)
  const handleCompleteTask = async (task: Challenge) => {
    // Only allow completing once per task
    if (todayCompletedIds.includes(task.id)) return;

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 75,
        spread: 80,
        origin: { y: 0.65 },
        colors: ['#65BFA7', '#536C8A', '#C7B5D9', '#FFD166'],
      });
    } catch {
      // ignore if canvas not supported
    }

    // 1. Calculate updated points
    const newPoints = totalPoints + (task.points || 15);

    // 2. Calculate updated daily streak
    let newStreak = streak;
    if (lastCompletedDate === todayStr) {
      // Already completed at least one task today: streak remains active
      newStreak = Math.max(1, streak);
    } else if (lastCompletedDate === yesterdayStr) {
      // Completed yesterday, first task today: streak continues!
      newStreak = streak + 1;
    } else {
      // Missed yesterday or new streak
      newStreak = 1;
    }

    const newTodayCompleted = [...todayCompletedIds, task.id];
    const newAllCompleted = Array.from(new Set([...allCompletedIds, task.id]));

    // 3. Update React state immediately
    setTotalPoints(newPoints);
    setStreak(newStreak);
    setLastCompletedDate(todayStr);
    setTodayCompletedIds(newTodayCompleted);
    setAllCompletedIds(newAllCompleted);

    // 4. Save to localStorage immediately so page refresh never resets progress
    try {
      const dataToSave: StoredActionsData = {
        todayDate: todayStr,
        todayCompletedTaskIds: newTodayCompleted,
        allCompletedTaskIds: newAllCompleted,
        totalPoints: newPoints,
        streak: newStreak,
        lastCompletedDate: todayStr,
      };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(dataToSave));
    } catch (e) {
      console.warn('Failed to save to localStorage:', e);
    }

    // 5. Synchronize with backend API in background
    try {
      await completeChallenge(task.id, task.points);
    } catch (e) {
      console.warn('Backend sync failed, progress safely preserved locally:', e);
    }
  };

  const toggleSteps = (id: string) => {
    setExpandedSteps((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Milestone Progress
  const completedTodayCount = todayCompletedIds.length;
  const nextTarget = totalPoints < 100 ? 100 : totalPoints < 250 ? 250 : totalPoints < 500 ? 500 : 1000;
  const progressPercent = Math.min(100, Math.round((totalPoints / nextTarget) * 100));

  // Today formatted friendly display
  const friendlyDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="space-y-8 pb-16 max-w-6xl mx-auto">
      {/* =========================================================================
          HEADER STATS BANNER
         ========================================================================= */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4E5E9] shadow-xs relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 rounded-full bg-[#65BFA7]/10 blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#65BFA7]/15 text-[#2C6E5C] border border-[#65BFA7]/30 text-xs font-medium mb-3">
              <Calendar className="w-3.5 h-3.5 text-[#65BFA7]" />
              <span>{friendlyDate}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-light text-[#17191C] tracking-tight">
              Daily Clean-Air Actions
            </h1>
            <p className="text-xs sm:text-sm text-[#6F7782] mt-1.5 max-w-xl font-normal leading-relaxed">
              Complete your 3 daily tasks to build simple habits, maintain your streak, and earn clean-air reward points.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Streak Counter */}
            <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F9F9FB] border border-[#E4E5E9] text-center min-w-[95px] sm:min-w-[105px]">
              <div className="flex items-center justify-center gap-1.5 text-amber-600 mb-0.5">
                <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
                <span className="text-xl font-medium">{streak}</span>
              </div>
              <div className="text-[10px] font-medium uppercase tracking-wider text-[#6F7782]">Day Streak</div>
            </div>

            {/* Total Points */}
            <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F9F9FB] border border-[#E4E5E9] text-center min-w-[95px] sm:min-w-[105px]">
              <div className="flex items-center justify-center gap-1.5 text-[#2C6E5C] mb-0.5">
                <Award className="w-4 h-4 text-[#65BFA7]" />
                <span className="text-xl font-medium">{totalPoints}</span>
              </div>
              <div className="text-[10px] font-medium uppercase tracking-wider text-[#6F7782]">Total Points</div>
            </div>

            {/* Today's Tasks Done */}
            <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F9F9FB] border border-[#E4E5E9] text-center min-w-[95px] sm:min-w-[105px]">
              <div className="flex items-center justify-center gap-1.5 text-[#536C8A] mb-0.5">
                <CheckCircle2 className="w-4 h-4 text-[#536C8A]" />
                <span className="text-xl font-medium">{completedTodayCount} / 3</span>
              </div>
              <div className="text-[10px] font-medium uppercase tracking-wider text-[#6F7782]">Today Done</div>
            </div>
          </div>
        </div>

        {/* Milestone Progress Bar */}
        <div className="mt-6 pt-5 border-t border-[#E4E5E9] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-[#6F7782]">Next Milestone:</span>
            <span className="font-medium text-[#17191C]">{totalPoints} / {nextTarget} points</span>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#536C8A]/10 text-[#536C8A] font-medium">
              {progressPercent}%
            </span>
          </div>

          <div className="w-full sm:w-64 bg-[#F9F9FB] border border-[#E4E5E9] h-2 rounded-full overflow-hidden">
            <div
              className="bg-[#65BFA7] h-full rounded-full transition-all duration-700"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Real-time Air Context Note */}
        {airData && (
          <div className="mt-4 pt-3.5 border-t border-[#E4E5E9]/60 flex items-center justify-between text-xs text-[#6F7782]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              <span>
                Live in <strong>{selectedCity}</strong>: AQI {airData.aqi} ({airData.category}). These 3 micro-actions protect your lungs and reduce emissions today.
              </span>
            </div>
          </div>
        )}
      </section>

      {/* =========================================================================
          3 DAILY CLEAN-AIR TASKS SECTION
         ========================================================================= */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-medium text-[#17191C] tracking-tight">
                Today's 3 Clean-Air Tasks
              </h2>
              <span className="text-xs bg-[#536C8A]/10 text-[#536C8A] font-medium px-2.5 py-0.5 rounded-full border border-[#536C8A]/20">
                Daily Reset
              </span>
            </div>
            <p className="text-xs text-[#6F7782] mt-0.5 font-normal">
              Fresh, simple tasks assigned every 24 hours. Complete at least one task daily to grow your streak!
            </p>
          </div>

          {/* Today's completion status message */}
          <div className="text-xs font-medium">
            {completedTodayCount === 3 ? (
              <span className="text-[#2C6E5C] bg-[#65BFA7]/15 px-3 py-1 rounded-full border border-[#65BFA7]/30 flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" /> All 3 Tasks Completed Today! 🎉
              </span>
            ) : (
              <span className="text-[#6F7782] bg-[#F9F9FB] px-3 py-1 rounded-full border border-[#E4E5E9]">
                {3 - completedTodayCount} task{3 - completedTodayCount !== 1 ? 's' : ''} remaining today
              </span>
            )}
          </div>
        </div>

        {/* 3 Tasks Cards Grid */}
        {isLoadingTasks ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-3xl p-6 border border-[#E4E5E9] h-64 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {dailyTasks.map((task, idx) => {
              const isCompleted = todayCompletedIds.includes(task.id);
              const isExpanded = !!expandedSteps[task.id];

              return (
                <div
                  key={task.id || idx}
                  className={`bg-white rounded-3xl p-6 border transition-all flex flex-col justify-between relative overflow-hidden ${
                    isCompleted
                      ? 'border-[#65BFA7]/50 bg-linear-to-b from-white to-[#65BFA7]/5 shadow-xs'
                      : 'border-[#E4E5E9] shadow-xs hover:border-[#536C8A]/40 hover:shadow-sm'
                  }`}
                >
                  <div className="space-y-3.5">
                    {/* Header: Category, Time, Reward Points */}
                    <div className="flex items-center justify-between gap-1 text-xs">
                      <div className="flex items-center gap-1.5">
                        <span className="px-2.5 py-1 rounded-full bg-[#536C8A]/10 text-[#536C8A] font-medium flex items-center gap-1 border border-[#536C8A]/20">
                          {getCategoryIcon(task.category)}
                          <span>{task.category}</span>
                        </span>

                        <span className="px-2 py-0.5 rounded-full bg-[#F9F9FB] text-[#6F7782] border border-[#E4E5E9] text-[11px] flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#536C8A]" />
                          <span>{task.estimatedTime || '5 mins'}</span>
                        </span>
                      </div>

                      <span className="text-xs font-semibold text-[#2C6E5C] bg-[#65BFA7]/15 px-2.5 py-0.5 rounded-full">
                        +{task.points} pts
                      </span>
                    </div>

                    {/* Task Title */}
                    <h3 className="text-base font-medium text-[#17191C] leading-snug">
                      {task.title}
                    </h3>

                    {/* Short Description */}
                    <p className="text-xs text-[#6F7782] leading-relaxed line-clamp-3">
                      {task.description}
                    </p>

                    {/* Helpful Impact Tip */}
                    <div className="p-3 rounded-2xl bg-[#F9F9FB] border border-[#E4E5E9] text-[11px] leading-relaxed">
                      <div className="flex items-center gap-1 text-[#2C6E5C] font-medium mb-0.5">
                        <Lightbulb className="w-3.5 h-3.5 text-[#65BFA7]" />
                        <span>Why this helps:</span>
                      </div>
                      <div className="text-[#17191C]">
                        {task.impactTip || task.whyItMatters}
                      </div>
                    </div>

                    {/* Expandable Simple Steps */}
                    {task.actionSteps && task.actionSteps.length > 0 && (
                      <div className="pt-0.5">
                        <button
                          onClick={() => toggleSteps(task.id)}
                          className="flex items-center gap-1 text-xs text-[#536C8A] hover:text-[#435770] font-medium cursor-pointer"
                        >
                          <span>{isExpanded ? 'Hide steps' : `View ${task.actionSteps.length} simple steps`}</span>
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </button>

                        {isExpanded && (
                          <div className="mt-2 space-y-1.5 pl-1 animate-in fade-in duration-150">
                            {task.actionSteps.map((step, sIdx) => (
                              <div key={sIdx} className="flex items-start gap-2 text-xs text-[#17191C]">
                                <span className="w-4 h-4 rounded-full bg-[#65BFA7]/20 text-[#2C6E5C] font-semibold flex items-center justify-center shrink-0 text-[10px] mt-0.5">
                                  {sIdx + 1}
                                </span>
                                <span className="leading-snug">{step}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Interactive Completion Button & Share */}
                  <div className="pt-4 mt-4 border-t border-[#E4E5E9] flex items-center gap-2">
                    {isCompleted ? (
                      <div className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#65BFA7]/15 text-[#2C6E5C] border border-[#65BFA7]/30 text-xs font-medium cursor-default">
                        <CheckCircle2 className="w-4 h-4 text-[#2C6E5C]" />
                        <span>Completed ✓ (+{task.points} pts)</span>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleCompleteTask(task)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#65BFA7] hover:bg-[#52ad95] text-white text-xs font-medium shadow-xs transition-all active:scale-98 cursor-pointer"
                      >
                        <Check className="w-4 h-4" />
                        <span>Mark as Completed (+{task.points} pts)</span>
                      </button>
                    )}

                    <button
                      onClick={() => setActiveShareChallenge(task)}
                      className="p-2.5 rounded-xl border border-[#E4E5E9] hover:bg-[#F9F9FB] text-[#6F7782] hover:text-[#17191C] transition-colors cursor-pointer"
                      title="Share Action Card"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* =========================================================================
          ACHIEVEMENT BADGES SECTION
         ========================================================================= */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4E5E9] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-[#C7B5D9]/20 flex items-center justify-center text-[#536C8A]">
              <Award className="w-5 h-5 text-[#536C8A]" />
            </div>
            <div>
              <h2 className="text-base font-medium text-[#17191C]">
                Clean-Air Achievement Badges
              </h2>
              <p className="text-xs text-[#6F7782]">
                Unlock milestones automatically by completing daily actions and keeping your streak alive.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
          {BADGES.map((b) => {
            const unlocked = b.isUnlocked(totalPoints, allCompletedIds.length, streak);

            return (
              <div
                key={b.id}
                className={`p-4 rounded-2xl border text-center transition-all flex flex-col justify-between ${
                  unlocked
                    ? 'bg-white border-[#65BFA7]/50 shadow-2xs'
                    : 'bg-[#F9F9FB] border-[#E4E5E9]/60 opacity-60 grayscale'
                }`}
              >
                <div>
                  <div className="text-3xl mb-1.5">{b.icon}</div>
                  <div className="font-medium text-xs text-[#17191C] mb-0.5">{b.name}</div>
                  <div className="text-[10px] text-[#6F7782] leading-snug line-clamp-2">{b.description}</div>
                </div>

                <div className="mt-2.5 text-[10px] font-medium">
                  {unlocked ? (
                    <span className="text-[#2C6E5C] bg-[#65BFA7]/15 px-2 py-0.5 rounded-full">
                      ✓ Unlocked
                    </span>
                  ) : (
                    <span className="text-[#6F7782] bg-gray-100 px-2 py-0.5 rounded-full">
                      {b.target}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          BROWSE ALL HABITS (COLLAPSIBLE LIBRARY)
         ========================================================================= */}
      <section className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E4E5E9] shadow-xs">
        <div
          onClick={() => setShowAllHabits(!showAllHabits)}
          className="flex items-center justify-between cursor-pointer select-none"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#536C8A]/10 flex items-center justify-center text-[#536C8A]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-[#17191C]">
                Explore All Clean-Air Habits Collection ({allHabits.length || 30}+ habits)
              </h3>
              <p className="text-xs text-[#6F7782]">Browse extra habits for home, commuting, waste, and community</p>
            </div>
          </div>
          <button className="p-1.5 rounded-lg hover:bg-[#F9F9FB] text-[#6F7782]">
            {showAllHabits ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {showAllHabits && (
          <div className="mt-5 pt-4 border-t border-[#E4E5E9] space-y-4 animate-in fade-in duration-200">
            {/* Search Input */}
            <div className="relative max-w-sm">
              <Search className="w-4 h-4 text-[#6F7782] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search habits (e.g. transit, plants, filters)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E4E5E9] bg-white text-xs font-normal focus:outline-hidden focus:ring-2 focus:ring-[#536C8A]/20"
              />
            </div>

            {/* List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {allHabits
                .filter((h) => {
                  if (!searchQuery.trim()) return true;
                  const q = searchQuery.toLowerCase();
                  return (
                    h.title.toLowerCase().includes(q) ||
                    h.description.toLowerCase().includes(q) ||
                    h.category.toLowerCase().includes(q)
                  );
                })
                .slice(0, 12)
                .map((habit) => (
                  <div
                    key={habit.id}
                    className="p-4 rounded-2xl bg-[#F9F9FB] border border-[#E4E5E9] space-y-2 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] mb-1">
                        <span className="font-medium text-[#536C8A] bg-[#536C8A]/10 px-2 py-0.5 rounded-full">
                          {habit.category}
                        </span>
                        <span className="text-[#2C6E5C] font-semibold">+{habit.points} pts</span>
                      </div>
                      <h4 className="text-sm font-medium text-[#17191C]">{habit.title}</h4>
                      <p className="text-xs text-[#6F7782] mt-1 line-clamp-2">{habit.description}</p>
                    </div>

                    <div className="pt-2 flex items-center justify-between">
                      <button
                        onClick={() => setActiveShareChallenge(habit)}
                        className="text-xs text-[#536C8A] hover:underline flex items-center gap-1"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Share</span>
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
