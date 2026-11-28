import { AQICategory, AQICategoryInfo, PollutantValues } from '../types/index.js';

/**
 * Indian National Air Quality Index (NAQI) Breakpoints (CPCB standards)
 */
interface Breakpoint {
  lowC: number;
  highC: number;
  lowI: number;
  highI: number;
}

export const PM25_BREAKPOINTS: Breakpoint[] = [
  { lowC: 0, highC: 30, lowI: 0, highI: 50 },
  { lowC: 31, highC: 60, lowI: 51, highI: 100 },
  { lowC: 61, highC: 90, lowI: 101, highI: 200 },
  { lowC: 91, highC: 120, lowI: 201, highI: 300 },
  { lowC: 121, highC: 250, lowI: 301, highI: 400 },
  { lowC: 250, highC: 500, lowI: 401, highI: 500 },
];

const PM10_BREAKPOINTS: Breakpoint[] = [
  { lowC: 0, highC: 50, lowI: 0, highI: 50 },
  { lowC: 51, highC: 100, lowI: 51, highI: 100 },
  { lowC: 101, highC: 250, lowI: 101, highI: 200 },
  { lowC: 251, highC: 350, lowI: 201, highI: 300 },
  { lowC: 351, highC: 430, lowI: 301, highI: 400 },
  { lowC: 430, highC: 600, lowI: 401, highI: 500 },
];

export function calculateSubIndex(conc: number, breakpoints: Breakpoint[]): number {
  if (conc <= 0) return 0;
  for (const bp of breakpoints) {
    if (conc >= bp.lowC && conc <= bp.highC) {
      return Math.round(
        ((bp.highI - bp.lowI) / (bp.highC - bp.lowC)) * (conc - bp.lowC) + bp.lowI
      );
    }
  }
  const last = breakpoints[breakpoints.length - 1];
  if (conc > last.highC) {
    return 500;
  }
  return 0;
}

export function calculateIndianAQI(pollutants: PollutantValues): { aqi: number; mainPollutant: string } {
  const pm25Sub = calculateSubIndex(pollutants.pm25, PM25_BREAKPOINTS);
  const pm10Sub = calculateSubIndex(pollutants.pm10, PM10_BREAKPOINTS);

  // NO2 approximation sub-index
  let no2Sub = 0;
  if (pollutants.no2 <= 40) no2Sub = (pollutants.no2 / 40) * 50;
  else if (pollutants.no2 <= 80) no2Sub = 50 + ((pollutants.no2 - 40) / 40) * 50;
  else if (pollutants.no2 <= 180) no2Sub = 100 + ((pollutants.no2 - 80) / 100) * 100;
  else no2Sub = 200 + Math.min(200, ((pollutants.no2 - 180) / 100) * 100);

  const subIndices = [
    { name: 'PM2.5', value: pm25Sub },
    { name: 'PM10', value: pm10Sub },
    { name: 'NO2', value: Math.round(no2Sub) },
  ];

  subIndices.sort((a, b) => b.value - a.value);

  const aqi = Math.max(10, Math.min(500, subIndices[0]?.value || 0));
  const mainPollutant = subIndices[0]?.name || 'PM2.5';

  return { aqi, mainPollutant };
}

export function getAQICategoryInfo(aqi: number, isIndia: boolean = true): AQICategoryInfo {
  if (aqi <= 50) {
    return {
      category: 'Good',
      color: '#10B981', // emerald-500
      badgeBg: 'bg-emerald-100 dark:bg-emerald-950/60',
      badgeText: 'text-emerald-800 dark:text-emerald-300',
      description: 'Air quality is considered satisfactory, and air pollution poses little or no risk.',
      healthImplications: 'Minimal impact. Clean, fresh air for all groups.',
      cautionaryStatement: 'Perfect day for outdoor exercises, walks, and open ventilation.',
    };
  } else if (aqi <= 100) {
    return {
      category: 'Satisfactory',
      color: '#84CC16', // lime-500
      badgeBg: 'bg-lime-100 dark:bg-lime-950/60',
      badgeText: 'text-lime-800 dark:text-lime-300',
      description: 'Minor breathing discomfort to sensitive people with lung or asthma conditions.',
      healthImplications: 'Acceptable air quality; minor concerns for unusually sensitive individuals.',
      cautionaryStatement: 'Most people can enjoy outdoor activities normally.',
    };
  } else if (aqi <= 200) {
    return {
      category: 'Moderate',
      color: '#EAB308', // yellow-500
      badgeBg: 'bg-yellow-100 dark:bg-yellow-950/60',
      badgeText: 'text-yellow-800 dark:text-yellow-300',
      description: 'Breathing discomfort to the people with lungs, asthma, and heart diseases.',
      healthImplications: 'Sensitive groups should limit prolonged outdoor exertion.',
      cautionaryStatement: 'Consider reducing prolonged outdoor heavy exertion. Sensitive individuals should wear a mask.',
    };
  } else if (aqi <= 300) {
    return {
      category: 'Poor',
      color: '#F97316', // orange-500
      badgeBg: 'bg-orange-100 dark:bg-orange-950/60',
      badgeText: 'text-orange-800 dark:text-orange-300',
      description: 'Breathing discomfort to most people on prolonged exposure.',
      healthImplications: 'Everyone may begin to experience health effects; members of sensitive groups may experience more serious health effects.',
      cautionaryStatement: 'Wear an N95/pollution mask outdoors. Avoid strenuous outdoor activities. Keep windows closed during peak hours.',
    };
  } else if (aqi <= 400) {
    return {
      category: 'Very Poor',
      color: '#EF4444', // red-500
      badgeBg: 'bg-red-100 dark:bg-red-950/60',
      badgeText: 'text-red-800 dark:text-red-300',
      description: 'Respiratory illness on prolonged exposure. Significant risk of throat irritation and coughing.',
      healthImplications: 'Triggers a health alert: everyone may experience more serious health effects.',
      cautionaryStatement: 'Avoid all outdoor physical activities. Run indoor air purifiers if available. Stay indoors with sealed windows.',
    };
  } else {
    return {
      category: 'Severe',
      color: '#7F1D1D', // red-900 / maroon
      badgeBg: 'bg-rose-200 dark:bg-rose-950',
      badgeText: 'text-rose-950 dark:text-rose-200',
      description: 'Affects healthy people and seriously impacts those with existing respiratory or cardiac diseases.',
      healthImplications: 'Emergency condition. High danger of severe respiratory distress for the entire population.',
      cautionaryStatement: 'Remain strictly indoors. Avoid all outdoor ventilation and outdoor work. Seek immediate medical aid if experiencing shortness of breath.',
    };
  }
}

/**
 * Map WMO Weather Codes to human readable descriptions
 */
export function getWeatherDescription(code: number): string {
  if (code === 0) return 'Clear sky';
  if (code === 1) return 'Mainly clear';
  if (code === 2) return 'Partly cloudy';
  if (code === 3) return 'Overcast';
  if (code === 45 || code === 48) return 'Foggy / Haze';
  if (code >= 51 && code <= 55) return 'Light Drizzle';
  if (code >= 61 && code <= 65) return 'Rain showers';
  if (code >= 71 && code <= 77) return 'Snow';
  if (code >= 80 && code <= 82) return 'Heavy Rain showers';
  if (code >= 95) return 'Thunderstorm';
  return 'Fair weather';
}
