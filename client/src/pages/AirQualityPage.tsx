import React, { useState } from 'react';
import {
  Search,
  Navigation,
  Wind,
  Droplets,
  Thermometer,
  Cloud,
  Scale,
  CheckCircle,
  AlertTriangle,
  Info,
  Loader2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AQIBadge } from '../components/AQIBadge';
import { PollutantCard } from '../components/PollutantCard';
import { AQITrendChart } from '../components/AQITrendChart';
import { api } from '../services/api';
import { AirQualityData } from '../types';

const COMPARISON_CITY_OPTIONS = [
  'Delhi',
  'Mumbai',
  'Bengaluru',
  'Kolkata',
  'Chennai',
  'Hyderabad',
  'Pune',
  'Ahmedabad',
  'London',
  'New York',
  'Tokyo',
];

export const AirQualityPage: React.FC = () => {
  const { airData, selectedCity, setSearchModalOpen, fetchCurrentLocation, isLoading } = useApp();

  // City Comparison State
  const [compareCity1, setCompareCity1] = useState<string>(selectedCity || 'Delhi');
  const [compareCity2, setCompareCity2] = useState<string>('Bengaluru');
  const [isComparing, setIsComparing] = useState<boolean>(false);
  const [comparisonResult, setComparisonResult] = useState<{
    city1Data: AirQualityData;
    city2Data: AirQualityData;
    betterCity: string;
    difference: number;
    verdict: string;
  } | null>(null);

  const handleRunComparison = async () => {
    setIsComparing(true);
    try {
      const res = await api.compareAirQuality(compareCity1, compareCity2);
      setComparisonResult(res);
    } catch (err) {
      console.error('Comparison error:', err);
    } finally {
      setIsComparing(false);
    }
  };

  const aqiScales = [
    {
      range: '0 – 50',
      category: 'Good',
      badgeBg: 'bg-[#65BFA7]/15 text-[#2C6E5C] border-[#65BFA7]/30',
      impact: 'Minimal health impact. Air quality is considered satisfactory for all.',
      advisory: 'Enjoy outdoor recreation, sports, and natural window ventilation.',
    },
    {
      range: '51 – 100',
      category: 'Satisfactory',
      badgeBg: 'bg-lime-50 text-lime-800 border-lime-200',
      impact: 'Minor breathing discomfort to sensitive individuals with asthma or lung conditions.',
      advisory: 'Unusually sensitive individuals should monitor prolonged high-exertion outdoor activity.',
    },
    {
      range: '101 – 200',
      category: 'Moderate',
      badgeBg: 'bg-amber-50 text-amber-800 border-amber-200',
      impact: 'Breathing discomfort to people with asthma, lung, and heart diseases.',
      advisory: 'Sensitive individuals should reduce prolonged outdoor exertion and consider a mask.',
    },
    {
      range: '201 – 300',
      category: 'Poor',
      badgeBg: 'bg-orange-50 text-orange-800 border-orange-200',
      impact: 'Breathing discomfort to most people upon prolonged outdoor exposure.',
      advisory: 'Avoid strenuous outdoor running or cycling. Wear an N95 mask outdoors.',
    },
    {
      range: '301 – 400',
      category: 'Very Poor',
      badgeBg: 'bg-rose-50 text-rose-800 border-rose-200',
      impact: 'Triggers respiratory illness upon prolonged exposure. Throat irritation and fatigue.',
      advisory: 'Limit outdoor exposure strictly. Seal windows and run indoor air purifiers.',
    },
    {
      range: '401 – 500',
      category: 'Severe',
      badgeBg: 'bg-red-100 text-red-950 border-red-300',
      impact: 'Emergency alert: Seriously affects healthy people and severely impacts vulnerable groups.',
      advisory: 'Stay indoors with closed doors and windows. Do not engage in outdoor exercise.',
    },
  ];

  return (
    <div className="space-y-10 pb-16">
      {/* Search Header Banner */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4E5E9] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-medium uppercase tracking-wider text-[#536C8A] mb-1 flex items-center gap-1.5">
              <img src="/logo.png" alt="AirAware" className="w-4 h-4 object-contain" />
              <span>Real-Time Atmospheric Monitoring</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-light text-[#17191C] tracking-tight">
              Air Quality in <span className="font-normal text-[#536C8A]">{selectedCity}</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#6F7782] mt-1 font-normal">
              Live pollutant concentrations, meteorological vectors, and official Indian CPCB scale categorization.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setSearchModalOpen(true)}
              className="flex items-center gap-2 py-2.5 px-4 rounded-xl bg-white hover:bg-[#F9F9FB] border border-[#E4E5E9] text-[#17191C] text-xs sm:text-sm font-medium transition-colors"
            >
              <Search className="w-4 h-4 text-[#536C8A]" />
              <span>Search Other City</span>
            </button>
            <button
              onClick={() => fetchCurrentLocation()}
              disabled={isLoading}
              className="flex items-center gap-2 py-2.5 px-4 rounded-xl bg-[#536C8A] hover:bg-[#435770] text-white text-xs sm:text-sm font-medium transition-all shadow-xs"
            >
              <Navigation className="w-4 h-4 text-[#C7B5D9]" />
              <span>Current Location</span>
            </button>
          </div>
        </div>
      </section>

      {/* Primary AQI & Weather Grid */}
      {airData && (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Detailed AQI card */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-[#E4E5E9] shadow-xs space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E5E9] pb-4">
              <div>
                <span className="text-xs font-medium uppercase tracking-wider text-[#6F7782]">
                  National Air Quality Index (NAQI)
                </span>
                <div className="text-xs text-[#6F7782] mt-0.5">
                  Station Location: {airData.city}, {airData.state ? `${airData.state}, ` : ''}{airData.country}
                </div>
              </div>
              <AQIBadge aqi={airData.aqi} category={airData.category} size="lg" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div>
                <div className="text-6xl font-light text-[#17191C] tracking-tight mb-2">
                  {airData.aqi}
                </div>
                <div className="text-sm font-medium text-[#17191C] mb-1">
                  Category: <span>{airData.category}</span>
                </div>
                <div className="text-xs text-[#6F7782] leading-relaxed">
                  {airData.categoryInfo.description}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#F9F9FB] border border-[#E4E5E9] space-y-2">
                <div className="text-xs font-medium text-[#17191C] flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  <span>Recommended Precautions</span>
                </div>
                <div className="text-xs text-[#6F7782] leading-relaxed">
                  {airData.categoryInfo.cautionaryStatement}
                </div>
                <div className="pt-2 border-t border-[#E4E5E9] text-[11px] text-[#6F7782]">
                  Dominant Pollutant: <strong className="text-[#17191C] font-medium">{airData.mainPollutant}</strong>
                </div>
              </div>
            </div>

            {/* Weather Metric Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3 rounded-2xl bg-[#F9F9FB] border border-[#E4E5E9] flex items-center gap-3">
                <Thermometer className="w-4 h-4 text-[#536C8A] shrink-0" />
                <div>
                  <div className="text-[10px] text-[#6F7782] font-medium uppercase">Temperature</div>
                  <div className="text-sm font-medium text-[#17191C]">{airData.weather.temperature}°C</div>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-[#F9F9FB] border border-[#E4E5E9] flex items-center gap-3">
                <Droplets className="w-4 h-4 text-[#A8B9D0] shrink-0" />
                <div>
                  <div className="text-[10px] text-[#6F7782] font-medium uppercase">Humidity</div>
                  <div className="text-sm font-medium text-[#17191C]">{airData.weather.humidity}%</div>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-[#F9F9FB] border border-[#E4E5E9] flex items-center gap-3">
                <Wind className="w-4 h-4 text-[#65BFA7] shrink-0" />
                <div>
                  <div className="text-[10px] text-[#6F7782] font-medium uppercase">Wind Speed</div>
                  <div className="text-sm font-medium text-[#17191C]">{airData.weather.windSpeed} km/h</div>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-[#F9F9FB] border border-[#E4E5E9] flex items-center gap-3">
                <Cloud className="w-4 h-4 text-[#C7B5D9] shrink-0" />
                <div>
                  <div className="text-[10px] text-[#6F7782] font-medium uppercase">Conditions</div>
                  <div className="text-sm font-medium text-[#17191C] truncate">{airData.weather.weatherDescription}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Context / Data Source Note */}
          <div className="bg-white border border-[#E4E5E9] rounded-3xl p-6 sm:p-7 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#536C8A] mb-3">
                <Info className="w-4 h-4" />
                <span>Station & Scale Integrity</span>
              </div>
              <h3 className="text-base font-medium text-[#17191C] mb-2">CPCB & Open-Meteo Integration</h3>
              <p className="text-xs text-[#6F7782] leading-relaxed mb-4 font-normal">
                AirAware does not interpolate fake numbers. Indian city indexes adhere to Central Pollution Control Board (CPCB) multi-pollutant breakpoints.
              </p>
              <div className="space-y-2 text-xs text-[#17191C]">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-[#65BFA7]" />
                  <span>Real-time continuous 24-hr curves</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-[#65BFA7]" />
                  <span>Global coverage across 10,000+ cities</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-[#65BFA7]" />
                  <span>Clear distinction of demo fallbacks</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E4E5E9] text-[11px] text-[#6F7782]">
              Source: {airData.dataSource} • {new Date(airData.timestamp).toLocaleDateString()}
            </div>
          </div>
        </section>
      )}

      {/* 24-Hour Trend */}
      {airData && (
        <section>
          <AQITrendChart data={airData.hourlyTrends} title={`24-Hour Air Quality Progression in ${selectedCity}`} />
        </section>
      )}

      {/* Pollutant Breakdown Cards */}
      {airData && (
        <section className="space-y-4">
          <h2 className="text-xl font-medium text-[#17191C] tracking-tight">
            Detailed Pollutant Concentrations
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <PollutantCard
              name="PM2.5"
              fullName="Fine Particulate Matter (< 2.5 µm)"
              value={airData.pollutants.pm25}
              safeLimit={60}
              description="Primary driver of health alerts in urban areas. Bypasses nasal filters and embeds deep in alveoli."
            />
            <PollutantCard
              name="PM10"
              fullName="Coarse Particulate Matter (< 10 µm)"
              value={airData.pollutants.pm10}
              safeLimit={100}
              description="Generated by road silt re-suspension, construction, and windblown dust."
            />
            <PollutantCard
              name="NO2"
              fullName="Nitrogen Dioxide"
              value={airData.pollutants.no2}
              safeLimit={80}
              description="Produced by high-temperature combustion in vehicles and power generation."
            />
            <PollutantCard
              name="SO2"
              fullName="Sulfur Dioxide"
              value={airData.pollutants.so2}
              safeLimit={80}
              description="Combustion product of sulfur-containing coal and heavy petroleum fuels."
            />
            <PollutantCard
              name="CO"
              fullName="Carbon Monoxide"
              value={airData.pollutants.co}
              unit="mg/m³"
              safeLimit={2.0}
              description="Emitted by vehicle tailpipes during stop-and-go idling and sluggish urban traffic."
            />
            <PollutantCard
              name="O3"
              fullName="Ground-Level Ozone"
              value={airData.pollutants.o3}
              safeLimit={100}
              description="Formed by photochemical reactions between sunlight, NOx, and volatile organic compounds."
            />
          </div>
        </section>
      )}

      {/* City Comparison Tool */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4E5E9] shadow-xs space-y-6">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#536C8A]">
          <Scale className="w-4 h-4 text-[#536C8A]" />
          <span>City Comparison Tool</span>
        </div>

        <div>
          <h2 className="text-xl font-medium text-[#17191C] tracking-tight">
            Compare Two Cities Head-to-Head
          </h2>
          <p className="text-xs text-[#6F7782] mt-1 font-normal">
            Analyze real-time AQI and pollutant differences between any two urban regions.
          </p>
        </div>

        {/* City Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-xs font-medium text-[#17191C] mb-1.5">First City</label>
            <select
              value={compareCity1}
              onChange={(e) => setCompareCity1(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E4E5E9] text-sm font-normal bg-white focus:ring-2 focus:ring-[#536C8A]/30 focus:outline-hidden"
            >
              {COMPARISON_CITY_OPTIONS.map((c) => (
                <option key={`c1-${c}`} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#17191C] mb-1.5">Second City</label>
            <select
              value={compareCity2}
              onChange={(e) => setCompareCity2(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E4E5E9] text-sm font-normal bg-white focus:ring-2 focus:ring-[#536C8A]/30 focus:outline-hidden"
            >
              {COMPARISON_CITY_OPTIONS.map((c) => (
                <option key={`c2-${c}`} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <button
              onClick={handleRunComparison}
              disabled={isComparing || compareCity1 === compareCity2}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#536C8A] hover:bg-[#435770] text-white text-sm font-medium transition-all disabled:opacity-50"
            >
              {isComparing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Scale className="w-4 h-4 text-[#C7B5D9]" />}
              <span>Compare Air Quality</span>
            </button>
          </div>
        </div>

        {/* Comparison Output */}
        {comparisonResult && (
          <div className="pt-6 border-t border-[#E4E5E9] space-y-4 animate-in fade-in duration-200">
            {/* Automated Verdict Banner */}
            <div className="p-4 rounded-2xl bg-[#65BFA7]/15 border border-[#65BFA7]/30 text-[#17191C] font-normal text-sm flex items-center gap-2.5">
              <CheckCircle className="w-5 h-5 text-[#65BFA7] shrink-0" />
              <span>{comparisonResult.verdict}</span>
            </div>

            {/* Side-by-Side Comparison Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#F9F9FB] border border-[#E4E5E9] space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-medium text-[#17191C]">{comparisonResult.city1Data.city}</h3>
                  <AQIBadge aqi={comparisonResult.city1Data.aqi} category={comparisonResult.city1Data.category} size="md" />
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-[#6F7782]">
                  <div>PM2.5: <strong className="text-[#17191C]">{comparisonResult.city1Data.pollutants.pm25} µg/m³</strong></div>
                  <div>PM10: <strong className="text-[#17191C]">{comparisonResult.city1Data.pollutants.pm10} µg/m³</strong></div>
                  <div>Temp: <strong className="text-[#17191C]">{comparisonResult.city1Data.weather.temperature}°C</strong></div>
                  <div>Weather: <strong className="text-[#17191C]">{comparisonResult.city1Data.weather.weatherDescription}</strong></div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#F9F9FB] border border-[#E4E5E9] space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-medium text-[#17191C]">{comparisonResult.city2Data.city}</h3>
                  <AQIBadge aqi={comparisonResult.city2Data.aqi} category={comparisonResult.city2Data.category} size="md" />
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-[#6F7782]">
                  <div>PM2.5: <strong className="text-[#17191C]">{comparisonResult.city2Data.pollutants.pm25} µg/m³</strong></div>
                  <div>PM10: <strong className="text-[#17191C]">{comparisonResult.city2Data.pollutants.pm10} µg/m³</strong></div>
                  <div>Temp: <strong className="text-[#17191C]">{comparisonResult.city2Data.weather.temperature}°C</strong></div>
                  <div>Weather: <strong className="text-[#17191C]">{comparisonResult.city2Data.weather.weatherDescription}</strong></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Official AQI Categories Explanatory Table */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4E5E9] shadow-xs space-y-6">
        <div>
          <h2 className="text-xl font-medium text-[#17191C] tracking-tight">
            Indian National AQI Category Scale
          </h2>
          <p className="text-xs text-[#6F7782] mt-1 font-normal">
            CPCB standards defining air quality thresholds, physiological impacts, and precautionary advisories.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse min-w-[620px]">
            <thead>
              <tr className="border-b border-[#E4E5E9] text-[#6F7782] font-medium uppercase tracking-wider">
                <th className="py-3 px-3">AQI Range</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">Health Implications</th>
                <th className="py-3 px-3">Precautionary Guidance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E5E9]">
              {aqiScales.map((s) => (
                <tr key={s.category} className="hover:bg-[#F9F9FB] transition-colors">
                  <td className="py-3.5 px-3 font-medium text-[#17191C]">{s.range}</td>
                  <td className="py-3.5 px-3">
                    <span className={`px-2 py-0.5 rounded-full font-medium text-[11px] border ${s.badgeBg}`}>
                      {s.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-[#17191C] leading-relaxed max-w-xs">{s.impact}</td>
                  <td className="py-3.5 px-3 text-[#6F7782] leading-relaxed max-w-sm">{s.advisory}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
