import React from 'react';
import { TimePoint, Stop, KpiMetrics } from '../types';

interface TrendsPanelProps {
  onTimeTrend: TimePoint[];
  avgWaitPerStop: { stopId: string; waitMinutes: number }[];
  stops: Stop[];
  kpi: KpiMetrics;
}

const TrendsPanel: React.FC<TrendsPanelProps> = ({ onTimeTrend, avgWaitPerStop, stops, kpi }) => {
  // Find worst stop
  const worstStop = avgWaitPerStop.reduce((worst, current) =>
    current.waitMinutes > worst.waitMinutes ? current : worst
  , avgWaitPerStop[0] || { stopId: '', waitMinutes: 0 });

  const getStopName = (stopId: string) => {
    return stops.find(s => s.id === stopId)?.name || stopId;
  };

  // Normalize trend values for display (0-100%)
  const maxTrendValue = Math.max(...onTimeTrend.map(t => t.value), 100);
  const minTrendValue = Math.min(...onTimeTrend.map(t => t.value), 0);

  // Calculate trend direction (improving or declining)
  const currentOnTime = kpi.onTimePct;
  const avgOnTime = onTimeTrend.reduce((sum, p) => sum + p.value, 0) / onTimeTrend.length;
  const trendDirection = currentOnTime > avgOnTime ? 'up' : currentOnTime < avgOnTime ? 'down' : 'stable';
  const trendDiff = Math.abs(currentOnTime - avgOnTime);

  return (
    <div className="bg-[#1a2332] rounded-lg shadow-xl p-4 border-l-4 border-[#10b981] border border-slate-700">
      <h2 className="text-lg font-bold text-white mb-3">Trends</h2>
      <div className="space-y-4">
        {/* On-time Performance Summary - Cleaner design */}
        <div className="bg-[#1e293b] rounded-lg p-3 border border-slate-600">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs font-bold text-slate-300 uppercase tracking-wide">On-time Performance</div>
            <div className={`text-xs px-2 py-1 rounded-lg font-semibold border ${
              trendDirection === 'up' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
              trendDirection === 'down' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
              'bg-slate-500/20 text-slate-300 border-slate-500/30'
            }`}>
              {trendDirection === 'up' ? '↑ Improving' : trendDirection === 'down' ? '↓ Declining' : '→ Stable'}
            </div>
          </div>
          <div className="flex items-baseline gap-2 mb-2">
            <div className="text-2xl font-bold text-[#3b82f6]">{Math.round(currentOnTime)}%</div>
            <div className="text-sm text-slate-400">current</div>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2 mb-1">
            <div
              className="h-2 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#2563eb] transition-all duration-500"
              style={{ width: `${Math.min(Math.max(currentOnTime, 0), 100)}%` }}
            />
          </div>
          <div className="text-xs text-slate-400">Average: {Math.round(avgOnTime)}% over last 2 hours</div>
        </div>

        {/* Average Wait per Stop - Horizontal bars */}
        <div>
          <div className="text-sm font-bold text-white mb-3">Average Wait per Stop</div>
          <div className="space-y-3">
            {avgWaitPerStop.map(({ stopId, waitMinutes }) => {
              const isWorst = stopId === worstStop.stopId;
              const maxWait = Math.max(...avgWaitPerStop.map(s => s.waitMinutes), 10);
              const widthPercent = (waitMinutes / maxWait) * 100;

              return (
                <div key={stopId} className="flex items-center gap-3">
                  <div className="text-sm text-slate-300 w-28 truncate font-semibold">{getStopName(stopId)}</div>
                  <div className="flex-1 bg-slate-700 rounded-full h-5 relative shadow-inner border border-slate-600">
                    <div
                      className={`h-5 rounded-full transition-all shadow-sm ${
                        isWorst ? 'bg-gradient-to-r from-red-500 to-red-600' : 'bg-gradient-to-r from-[#3b82f6] to-[#2563eb]'
                      }`}
                      style={{ width: `${widthPercent}%` }}
                    />
                    <div className="absolute inset-0 flex items-center justify-end pr-3">
                      <span className="text-sm font-bold text-white">
                        {waitMinutes.toFixed(1)} min
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {worstStop && (
            <div className="text-sm text-slate-400 mt-3 font-medium">
              Worst: <span className="font-bold text-red-400">{getStopName(worstStop.stopId)}</span> ({worstStop.waitMinutes.toFixed(1)} min)
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrendsPanel;
