import React from 'react';
import { KpiMetrics } from '../types';

export type TimelineOption = '15min' | '30min' | '1hour' | '2hours' | '4hours' | '24hours';

interface KpiPanelProps {
  kpi: KpiMetrics;
  timeline?: TimelineOption;
  onTimelineChange?: (timeline: TimelineOption) => void;
}

const KpiPanel: React.FC<KpiPanelProps> = ({ kpi, timeline = '30min', onTimelineChange }) => {
  const timelineOptions: { value: TimelineOption; label: string }[] = [
    { value: '15min', label: '15 min' },
    { value: '30min', label: '30 min' },
    { value: '1hour', label: '1 hour' },
    { value: '2hours', label: '2 hours' },
    { value: '4hours', label: '4 hours' },
    { value: '24hours', label: '24 hours' },
  ];

  const getTimelineLabel = (value: TimelineOption): string => {
    return timelineOptions.find(opt => opt.value === value)?.label || '30 min';
  };
  const getOnTimeColor = (percent: number) => {
    if (percent >= 85) return { bg: 'bg-green-500/10', text: 'text-green-400', bar: 'bg-green-500', border: 'border-green-500/30', badge: 'bg-green-500/20 text-green-400' };
    if (percent >= 70) return { bg: 'bg-amber-500/10', text: 'text-amber-400', bar: 'bg-amber-500', border: 'border-amber-500/30', badge: 'bg-amber-500/20 text-amber-400' };
    return { bg: 'bg-red-500/10', text: 'text-red-400', bar: 'bg-red-500', border: 'border-red-500/30', badge: 'bg-red-500/20 text-red-400' };
  };

  const getStopWaitColor = (minutes: number) => {
    if (minutes < 6) return { bg: 'bg-green-500/10', border: 'border-green-500/30', text: 'text-green-400', bar: 'bg-green-500' };
    if (minutes < 8) return { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400', bar: 'bg-amber-500' };
    return { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400', bar: 'bg-red-500' };
  };

  const getOccupancyColor = (percent: number) => {
    if (percent < 60) return { bg: 'bg-green-500/10', border: 'border-green-500/30', text: 'text-green-400', bar: 'bg-green-500' };
    if (percent < 85) return { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400', bar: 'bg-amber-500' };
    return { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400', bar: 'bg-red-500' };
  };

  const stopWaitColor = getStopWaitColor(kpi.stopWaitMinutes);
  const occupancyColor = getOccupancyColor(kpi.busOccupancyPct);
  const onTimeColor = getOnTimeColor(kpi.onTimePct);

  return (
    <div className="bg-[#1a2332] rounded-lg shadow-xl p-4 border-l-4 border-[#60a5fa] border border-slate-700">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-bold text-white">Service KPIs</h2>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-medium">Timeline:</span>
          <select
            value={timeline}
            onChange={(e) => onTimelineChange?.(e.target.value as TimelineOption)}
            className="bg-[#334155] text-white text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-600 hover:border-[#60a5fa] focus:outline-none focus:ring-2 focus:ring-[#60a5fa] focus:border-transparent transition-all cursor-pointer"
          >
            {timelineOptions.map(option => (
              <option key={option.value} value={option.value} className="bg-[#334155]">
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="text-xs text-slate-400 mb-3 font-medium">Last {getTimelineLabel(timeline)}</div>
      <div className="grid grid-cols-1 gap-2.5">
        {/* Stop Wait */}
        <div className={`${stopWaitColor.bg} rounded-lg p-3 border ${stopWaitColor.border} shadow-sm`}>
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs font-bold text-slate-300 uppercase tracking-wide">Stop Wait</div>
            <div className={`text-xs font-semibold ${stopWaitColor.text}`}>Target: &lt;8 min</div>
          </div>
          <div className="flex items-baseline gap-2 mb-2">
            <div className={`text-2xl font-bold ${stopWaitColor.text}`}>{kpi.stopWaitMinutes.toFixed(1)}</div>
            <div className="text-sm text-slate-400 font-medium">min</div>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2 mb-1">
            <div
              className={`h-2 rounded-full ${stopWaitColor.bar}`}
              style={{ width: `${Math.min((kpi.stopWaitMinutes / 10) * 100, 100)}%` }}
            />
          </div>
          <div className="text-xs text-slate-400 italic">Avg(Boarding_ts - Arrival_ts_at_stop)</div>
        </div>

        {/* Bus Occupancy */}
        <div className={`${occupancyColor.bg} rounded-lg p-3 border ${occupancyColor.border} shadow-sm`}>
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs font-bold text-slate-300 uppercase tracking-wide">Bus Occupancy</div>
            <div className={`text-xs font-semibold ${occupancyColor.text}`}>Optimal: 60-85%</div>
          </div>
          <div className="flex items-baseline gap-2 mb-2">
            <div className={`text-2xl font-bold ${occupancyColor.text}`}>{kpi.busOccupancyPct.toFixed(0)}%</div>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2 mb-1">
            <div
              className={`h-2 rounded-full ${occupancyColor.bar}`}
              style={{ width: `${kpi.busOccupancyPct}%` }}
            />
          </div>
          <div className="text-xs text-slate-400 italic">Onboard_count / Bus_capacity * 100</div>
        </div>

        {/* On-time Performance */}
        <div className={`${onTimeColor.bg} rounded-lg p-3 border ${onTimeColor.border} shadow-sm`}>
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs font-bold text-slate-300 uppercase tracking-wide">On-time Performance</div>
            <div className={`text-xs px-2 py-1 rounded-lg font-semibold border ${onTimeColor.badge} ${onTimeColor.border}`}>
              {kpi.onTimePct >= 85 ? 'Excellent' : kpi.onTimePct >= 70 ? 'Good' : 'Needs Improvement'}
            </div>
          </div>
          <div className="flex items-baseline gap-2 mb-2">
            <div className={`text-2xl font-bold ${onTimeColor.text}`}>
              {Math.round(kpi.onTimePct)}%
            </div>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2 mb-1">
            <div
              className={`h-2 rounded-full transition-all duration-500 ${onTimeColor.bar}`}
              style={{ width: `${Math.min(Math.max(kpi.onTimePct, 0), 100)}%` }}
            />
          </div>
          <div className="text-xs text-slate-400 italic">Arrivals_within_tolerance / Total_arrivals * 100</div>
        </div>

        {/* Accessibility Coverage */}
        <div className="bg-blue-500/10 rounded-lg p-3 border border-blue-500/30 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs font-bold text-slate-300 uppercase tracking-wide">Accessibility Coverage</div>
            <div className="text-[#3b82f6]">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
              </svg>
            </div>
          </div>
          <div className="flex items-baseline gap-2 mb-2">
            <div className="text-2xl font-bold text-[#3b82f6]">{kpi.accessibilityCoveragePct.toFixed(0)}%</div>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2 mb-1">
            <div
              className="h-2 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#2563eb]"
              style={{ width: `${kpi.accessibilityCoveragePct}%` }}
            />
          </div>
          <div className="text-xs text-slate-400 italic">Trips_with_wheelchair_capacity / Total_trips * 100</div>
        </div>
      </div>
    </div>
  );
};

export default KpiPanel;
