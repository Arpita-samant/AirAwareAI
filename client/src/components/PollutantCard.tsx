import React from 'react';

interface Props {
  name: string;
  fullName: string;
  value: number;
  unit?: string;
  safeLimit: number;
  description: string;
}

export const PollutantCard: React.FC<Props> = ({
  name,
  fullName,
  value,
  unit = 'µg/m³',
  safeLimit,
  description,
}) => {
  const ratio = value / safeLimit;
  let statusColor = 'bg-[#65BFA7]';
  let badgeText = 'Normal';
  let badgeBg = 'bg-[#65BFA7]/15 text-[#2C6E5C] border-[#65BFA7]/30';

  if (ratio > 2.5) {
    statusColor = 'bg-rose-500';
    badgeText = 'Severe';
    badgeBg = 'bg-rose-50 text-rose-800 border-rose-200';
  } else if (ratio > 1.5) {
    statusColor = 'bg-orange-500';
    badgeText = 'Elevated';
    badgeBg = 'bg-orange-50 text-orange-800 border-orange-200';
  } else if (ratio > 1.0) {
    statusColor = 'bg-amber-500';
    badgeText = 'Moderate';
    badgeBg = 'bg-amber-50 text-amber-800 border-amber-200';
  }

  const percent = Math.min(100, Math.round((value / (safeLimit * 2.5)) * 100));

  return (
    <div className="bg-white rounded-2xl p-5 border border-[#E4E5E9] shadow-2xs hover:border-[#A8B9D0]/60 transition-all">
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="text-sm font-semibold text-[#17191C] flex items-center gap-1.5">
            <span>{name}</span>
            <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${badgeBg}`}>
              {badgeText}
            </span>
          </div>
          <div className="text-xs text-[#6F7782] font-normal mt-0.5">{fullName}</div>
        </div>
        <div className="text-right">
          <div className="text-base font-semibold text-[#17191C]">
            {value} <span className="text-xs font-normal text-[#6F7782]">{unit}</span>
          </div>
          <div className="text-[11px] text-[#6F7782]">
            Limit: {safeLimit} {unit}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div 
        role="progressbar"
        aria-label={`${name} concentration relative to standard safety limit`}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={Math.round(safeLimit * 2.5)}
        className="w-full bg-[#F9F9FB] border border-[#E4E5E9]/60 rounded-full h-1.5 overflow-hidden my-3"
      >
        <div
          className={`h-full rounded-full transition-all duration-500 ${statusColor}`}
          style={{ width: `${percent}%` }}
        />
      </div>

      <p className="text-xs text-[#6F7782] leading-relaxed line-clamp-2">{description}</p>
    </div>
  );
};
