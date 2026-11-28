import React from 'react';
import { AQICategory } from '../types';

interface Props {
  aqi: number;
  category: AQICategory;
  size?: 'sm' | 'md' | 'lg';
  showCategory?: boolean;
}

export const AQIBadge: React.FC<Props> = ({ aqi, category, size = 'md', showCategory = true }) => {
  const getColors = () => {
    switch (category) {
      case 'Good':
        return 'bg-[#65BFA7]/15 text-[#2C6E5C] border-[#65BFA7]/40';
      case 'Satisfactory':
        return 'bg-lime-50 text-lime-800 border-lime-200';
      case 'Moderate':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'Poor':
        return 'bg-orange-50 text-orange-800 border-orange-200';
      case 'Very Poor':
        return 'bg-rose-50 text-rose-800 border-rose-200';
      case 'Severe':
        return 'bg-red-100 text-red-950 border-red-300';
      default:
        return 'bg-gray-50 text-gray-800 border-gray-200';
    }
  };

  const getDotColor = () => {
    switch (category) {
      case 'Good':
        return 'bg-[#65BFA7]';
      case 'Satisfactory':
        return 'bg-lime-500';
      case 'Moderate':
        return 'bg-amber-500';
      case 'Poor':
        return 'bg-orange-500';
      case 'Very Poor':
        return 'bg-rose-500';
      case 'Severe':
        return 'bg-red-700';
      default:
        return 'bg-gray-400';
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'px-2 py-0.5 text-xs font-medium';
      case 'lg':
        return 'px-3.5 py-1.5 text-base font-medium';
      default:
        return 'px-2.5 py-1 text-xs font-medium';
    }
  };

  return (
    <span
      role="status"
      aria-label={`Air Quality Index: ${aqi}, Category: ${category}`}
      className={`inline-flex items-center gap-1.5 rounded-full border ${getColors()} ${getSizeClasses()}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${getDotColor()}`} aria-hidden="true" />
      <span className="font-semibold">{aqi}</span>
      {showCategory && <span className="opacity-90">{category}</span>}
    </span>
  );
};
