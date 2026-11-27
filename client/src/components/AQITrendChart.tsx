import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { HourlyAQIData } from '../types';

interface Props {
  data: HourlyAQIData[];
  title?: string;
}

export const AQITrendChart: React.FC<Props> = ({ data, title = '24-Hour Air Quality & PM2.5 Trend' }) => {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-[#E4E5E9] text-center text-[#6F7782] text-sm">
        No hourly trend data available for this location.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E4E5E9] shadow-2xs">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-medium text-[#17191C]">{title}</h3>
          <p className="text-xs text-[#6F7782]">Hourly atmospheric measurements over past 24 hours</p>
        </div>
        <div className="flex items-center gap-4 text-xs font-normal">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#536C8A]" />
            <span className="text-[#6F7782]">AQI</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#65BFA7]" />
            <span className="text-[#6F7782]">PM2.5 (µg/m³)</span>
          </div>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="aqiGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#536C8A" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#536C8A" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="pm25Gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#65BFA7" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#65BFA7" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E5E9" />
            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: '#6F7782' }}
              interval="preserveStartEnd"
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: '#6F7782' }}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const item = payload[0].payload;
                  return (
                    <div className="bg-white p-3 rounded-xl border border-[#E4E5E9] shadow-sm text-xs">
                      <div className="font-medium text-[#17191C] mb-1">{item.time}</div>
                      <div className="text-[#536C8A]">
                        AQI: <span className="font-semibold">{item.aqi}</span>
                      </div>
                      <div className="text-[#65BFA7]">
                        PM2.5: <span className="font-semibold">{item.pm25} µg/m³</span>
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Area
              type="monotone"
              dataKey="aqi"
              stroke="#536C8A"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#aqiGradient)"
            />
            <Area
              type="monotone"
              dataKey="pm25"
              stroke="#65BFA7"
              strokeWidth={1.5}
              fillOpacity={1}
              fill="url(#pm25Gradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
