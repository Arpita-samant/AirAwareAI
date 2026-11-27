import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Sun,
  Moon,
  ShieldCheck,
  Check,
  HelpCircle,
  Layers,
  Loader2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { AIPlanOutput } from '../types';
import { AQIBadge } from '../components/AQIBadge';

const ACTIVITY_OPTIONS = [
  'Morning Jog / Run',
  'Brisk Walking',
  'Outdoor Cycling',
  'Office / College Commute',
  'Outdoor Construction / Field Work',
  'Shopping / Market Errands',
  'Children’s Outdoor Play',
  'Evening Stroll / Dog Walking',
];

export const AIPlannerPage: React.FC = () => {
  const { airData, selectedCity } = useApp();

  const [selectedActivities, setSelectedActivities] = useState<string[]>([
    'Brisk Walking',
    'Office / College Commute',
  ]);
  const [ageGroup, setAgeGroup] = useState<string>('Adult (18-64)');
  const [commuteType, setCommuteType] = useState<string>('Public Transit / Metro');
  const [outdoorHours, setOutdoorHours] = useState<number>(2);
  const [sensitivity, setSensitivity] = useState<string>('none');

  const [plan, setPlan] = useState<AIPlanOutput | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  // Generate initial plan when airData is ready
  useEffect(() => {
    if (airData && !plan) {
      handleGeneratePlan();
    }
  }, [airData]);

  const toggleActivity = (activity: string) => {
    if (selectedActivities.includes(activity)) {
      setSelectedActivities(selectedActivities.filter((a) => a !== activity));
    } else {
      setSelectedActivities([...selectedActivities, activity]);
    }
  };

  const handleGeneratePlan = async () => {
    if (!airData) return;
    setIsGenerating(true);
    try {
      const generated = await api.getDailyPlan(airData, {
        activities: selectedActivities,
        ageGroup,
        commuteType,
        outdoorHours,
        sensitivity,
      });
      setPlan(generated);
    } catch (err) {
      console.warn('Planner error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const applyPresetScenario = (activities: string[], hours: number) => {
    setSelectedActivities(activities);
    setOutdoorHours(hours);
  };

  return (
    <div className="space-y-10 pb-16">
      {/* Header Banner */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4E5E9] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C7B5D9]/25 text-[#536C8A] border border-[#C7B5D9]/50 text-xs font-medium mb-2">
              <img src="/logo.png" alt="AirAware Flower" className="w-3.5 h-3.5 object-contain" />
              <span>AI-Powered Personal Action Engine</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-light text-[#17191C] tracking-tight">
              Personalized Daily Pollution Planner
            </h1>
            <p className="text-xs sm:text-sm text-[#6F7782] mt-1 max-w-2xl font-normal">
              AirAware transforms live atmospheric data for <strong>{selectedCity}</strong> into a customized, safe daily schedule with proactive outdoor windows and indoor alternatives.
            </p>
          </div>

          {airData && (
            <div className="p-4 rounded-2xl bg-[#F9F9FB] border border-[#E4E5E9] text-right shrink-0">
              <div className="text-[11px] text-[#6F7782] font-medium uppercase">{selectedCity} AQI</div>
              <div className="flex items-center justify-end gap-2 mt-1">
                <span className="text-2xl font-light text-[#17191C]">{airData.aqi}</span>
                <AQIBadge aqi={airData.aqi} category={airData.category} size="sm" />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Inputs & Customizer */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4E5E9] shadow-xs space-y-6">
        <div>
          <h2 className="text-base font-medium text-[#17191C]">1. Select Today’s Planned Activities</h2>
          <p className="text-xs text-[#6F7782]">Pick what you have on your calendar today:</p>
        </div>

        {/* Activity Selection Chips */}
        <div className="flex flex-wrap gap-2">
          {ACTIVITY_OPTIONS.map((act) => {
            const isSelected = selectedActivities.includes(act);
            return (
              <button
                key={act}
                onClick={() => toggleActivity(act)}
                className={`px-3.5 py-2 rounded-xl text-xs font-normal transition-all flex items-center gap-2 ${
                  isSelected
                    ? 'bg-[#536C8A] text-white shadow-xs'
                    : 'bg-[#F9F9FB] text-[#17191C] hover:bg-[#A8B9D0]/15 border border-[#E4E5E9]'
                }`}
              >
                {isSelected && <Check className="w-3.5 h-3.5 text-[#C7B5D9]" />}
                <span>{act}</span>
              </button>
            );
          })}
        </div>

        {/* Quick Scenario Buttons */}
        <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#6F7782]">Quick Scenarios:</span>
          <button
            onClick={() => applyPresetScenario(['Morning Jog / Run', 'Office / College Commute'], 3)}
            className="px-2.5 py-1 rounded-lg bg-[#F9F9FB] border border-[#E4E5E9] text-[#536C8A] hover:bg-[#A8B9D0]/15"
          >
            Runner / Athlete
          </button>
          <button
            onClick={() => applyPresetScenario(['Office / College Commute', 'Evening Stroll / Dog Walking'], 2)}
            className="px-2.5 py-1 rounded-lg bg-[#F9F9FB] border border-[#E4E5E9] text-[#536C8A] hover:bg-[#A8B9D0]/15"
          >
            Urban Professional
          </button>
          <button
            onClick={() => applyPresetScenario(['Children’s Outdoor Play', 'Shopping / Market Errands'], 2)}
            className="px-2.5 py-1 rounded-lg bg-[#F9F9FB] border border-[#E4E5E9] text-[#536C8A] hover:bg-[#A8B9D0]/15"
          >
            Family / Kids
          </button>
        </div>

        {/* Personal Context & Preferences */}
        <div className="pt-4 border-t border-[#E4E5E9] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#17191C] mb-1">Age Bracket</label>
            <select
              value={ageGroup}
              onChange={(e) => setAgeGroup(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#E4E5E9] text-xs font-normal bg-white focus:ring-2 focus:ring-[#536C8A]/30 focus:outline-hidden"
            >
              <option value="Child (0-12)">Child (0-12 yrs)</option>
              <option value="Teenager (13-17)">Teenager (13-17 yrs)</option>
              <option value="Adult (18-64)">Adult (18-64 yrs)</option>
              <option value="Senior (65+)">Senior (65+ yrs)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#17191C] mb-1">Commute Method</label>
            <select
              value={commuteType}
              onChange={(e) => setCommuteType(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#E4E5E9] text-xs font-normal bg-white focus:ring-2 focus:ring-[#536C8A]/30 focus:outline-hidden"
            >
              <option value="Public Transit / Metro">Public Transit / Metro</option>
              <option value="Two-Wheeler (Motorcycle / Scooter)">Two-Wheeler / Bike</option>
              <option value="Walking / Bicycle">Walking / Bicycle</option>
              <option value="Car / Cab (AC on)">Car / Cab (AC on)</option>
              <option value="Work from Home">Work from Home</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#17191C] mb-1">Outdoor Exposure (Hours)</label>
            <input
              type="number"
              min={0}
              max={16}
              value={outdoorHours}
              onChange={(e) => setOutdoorHours(parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2 rounded-xl border border-[#E4E5E9] text-xs font-normal bg-white focus:ring-2 focus:ring-[#536C8A]/30 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#17191C] mb-1">Pollution Sensitivity</label>
            <select
              value={sensitivity}
              onChange={(e) => setSensitivity(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#E4E5E9] text-xs font-normal bg-white focus:ring-2 focus:ring-[#536C8A]/30 focus:outline-hidden"
            >
              <option value="none">Standard (No known issues)</option>
              <option value="mild">Mild (Occasional eye/throat irritation)</option>
              <option value="moderate">Moderate (Asthma / Dust Allergy)</option>
              <option value="high">High (Chronic Respiratory / Cardiac)</option>
            </select>
          </div>
        </div>

        {/* Generate Button */}
        <div className="pt-4 border-t border-[#E4E5E9] flex items-center justify-between">
          <div className="text-xs text-[#6F7782]">
            Recommendations adapt instantly to selected activities and real-time PM2.5 levels.
          </div>
          <button
            onClick={handleGeneratePlan}
            disabled={isGenerating}
            className="flex items-center gap-2 py-2.5 px-6 rounded-xl bg-[#536C8A] hover:bg-[#435770] text-white font-medium text-xs sm:text-sm transition-all shadow-xs active:scale-98"
          >
            {isGenerating ? (
              <Loader2 className="w-4 h-4 animate-spin text-[#C7B5D9]" />
            ) : (
              <Sparkles className="w-4 h-4 text-[#C7B5D9]" />
            )}
            <span>{plan ? 'Regenerate Daily Plan' : 'Generate AI Daily Plan'}</span>
          </button>
        </div>
      </section>

      {/* Generated AI Plan Display */}
      {isGenerating ? (
        <div className="bg-white rounded-3xl p-12 border border-[#E4E5E9] shadow-xs text-center space-y-3">
          <Loader2 className="w-7 h-7 animate-spin text-[#536C8A] mx-auto" />
          <h3 className="text-sm font-medium text-[#17191C]">
            Synthesizing Environmental Curves & Generating Routine...
          </h3>
          <p className="text-xs text-[#6F7782] max-w-md mx-auto font-normal">
            Analyzing thermal inversion profiles, diurnal PM2.5 dispersion, and your specific activities for {selectedCity}.
          </p>
        </div>
      ) : plan ? (
        <section className="space-y-6 animate-in fade-in duration-300">
          {/* Overview & Overall Recommendation Banner */}
          <div className="bg-white border border-[#E4E5E9] rounded-3xl p-6 sm:p-8 shadow-xs space-y-2 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-48 h-48 rounded-full bg-[#C7B5D9]/15 blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between text-xs font-medium text-[#536C8A]">
              <span className="uppercase tracking-wider">AI Daily Routine Overview</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#C7B5D9]/20 border border-[#C7B5D9]/40">
                {plan.isAiGenerated ? '✦ Gemini Enhanced' : '✦ Environmental Rule Base'}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-normal text-[#17191C] leading-snug">
              {plan.overallRecommendation}
            </h2>
            <p className="text-xs sm:text-sm text-[#6F7782] leading-relaxed max-w-3xl font-normal">
              {plan.summary}
            </p>
          </div>

          {/* Morning / Afternoon / Evening Timeline Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Morning */}
            <div className="bg-white rounded-3xl p-6 border border-[#E4E5E9] shadow-xs space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-amber-600 mb-2">
                  <div className="flex items-center gap-1.5 font-medium text-xs uppercase tracking-wider">
                    <Sun className="w-4 h-4" />
                    <span>Morning Window</span>
                  </div>
                  {plan.morning.safeWindow && (
                    <span className="text-[10px] bg-amber-50 text-amber-800 font-medium px-2 py-0.5 rounded-full border border-amber-200">
                      {plan.morning.safeWindow}
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-medium text-[#17191C] mb-1">
                  {plan.morning.activity}
                </h3>
                <p className="text-xs text-[#6F7782] leading-relaxed">
                  {plan.morning.reason}
                </p>
              </div>
              <div className="pt-3 border-t border-[#E4E5E9] text-[11px] text-[#6F7782]">
                Inversion factor: Surface particulate trapping
              </div>
            </div>

            {/* Afternoon */}
            <div className="bg-white rounded-3xl p-6 border border-[#E4E5E9] shadow-xs space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-[#536C8A] mb-2">
                  <div className="flex items-center gap-1.5 font-medium text-xs uppercase tracking-wider">
                    <Sun className="w-4 h-4" />
                    <span>Afternoon Window</span>
                  </div>
                  {plan.afternoon.safeWindow && (
                    <span className="text-[10px] bg-[#536C8A]/10 text-[#536C8A] font-medium px-2 py-0.5 rounded-full border border-[#536C8A]/30">
                      {plan.afternoon.safeWindow}
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-medium text-[#17191C] mb-1">
                  {plan.afternoon.activity}
                </h3>
                <p className="text-xs text-[#6F7782] leading-relaxed">
                  {plan.afternoon.reason}
                </p>
              </div>
              <div className="pt-3 border-t border-[#E4E5E9] text-[11px] text-[#6F7782]">
                Solar thermal mixing dispersion
              </div>
            </div>

            {/* Evening */}
            <div className="bg-white rounded-3xl p-6 border border-[#E4E5E9] shadow-xs space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-[#6F7782] mb-2">
                  <div className="flex items-center gap-1.5 font-medium text-xs uppercase tracking-wider">
                    <Moon className="w-4 h-4 text-[#A8B9D0]" />
                    <span>Evening Window</span>
                  </div>
                  {plan.evening.safeWindow && (
                    <span className="text-[10px] bg-[#F9F9FB] text-[#17191C] font-medium px-2 py-0.5 rounded-full border border-[#E4E5E9]">
                      {plan.evening.safeWindow}
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-medium text-[#17191C] mb-1">
                  {plan.evening.activity}
                </h3>
                <p className="text-xs text-[#6F7782] leading-relaxed">
                  {plan.evening.reason}
                </p>
              </div>
              <div className="pt-3 border-t border-[#E4E5E9] text-[11px] text-[#6F7782]">
                Cooling air boundary layer compression
              </div>
            </div>
          </div>

          {/* Precautions & Indoor Alternatives Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Precautions */}
            <div className="bg-white rounded-3xl p-6 border border-[#E4E5E9] shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-rose-700">
                <ShieldCheck className="w-4 h-4 text-rose-600" />
                <span>Actionable Protection Precautions</span>
              </div>
              <ul className="space-y-2.5">
                {plan.precautions.map((p, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-[#17191C] leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-rose-50 text-rose-700 font-medium flex items-center justify-center shrink-0 text-[11px] mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Indoor Alternatives */}
            <div className="bg-white rounded-3xl p-6 border border-[#E4E5E9] shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#2C6E5C]">
                <Layers className="w-4 h-4 text-[#65BFA7]" />
                <span>Indoor Exercise & Activity Alternatives</span>
              </div>
              <ul className="space-y-2.5">
                {plan.alternatives.map((alt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-[#17191C] leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-[#65BFA7]/15 text-[#2C6E5C] font-medium flex items-center justify-center shrink-0 text-[11px] mt-0.5">
                      ✓
                    </span>
                    <span>{alt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Scientific Rationale Card */}
          <div className="p-5 rounded-2xl bg-[#F9F9FB] border border-[#E4E5E9] text-xs text-[#6F7782] leading-relaxed space-y-1">
            <div className="font-medium text-[#17191C] flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5 text-[#536C8A]" />
              <span>Why Was This Schedule Recommended?</span>
            </div>
            <div>{plan.whyThisPlan}</div>
          </div>
        </section>
      ) : null}
    </div>
  );
};
