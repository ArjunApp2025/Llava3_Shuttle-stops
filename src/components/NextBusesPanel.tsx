import React from 'react';
import { Shuttle, Stop } from '../types';

type FilterType = 'all' | 'on_time' | 'late' | 'high_occupancy';

interface NextBusesPanelProps {
  shuttles: Shuttle[];
  stops: Stop[];
}

const NextBusesPanel: React.FC<NextBusesPanelProps> = ({ shuttles, stops }) => {
  const [filter, setFilter] = React.useState<FilterType>('all');

  const getStopName = (stopId: string) => {
    return stops.find(s => s.id === stopId)?.name || stopId;
  };

  const getOccupancyColor = (percent: number) => {
    if (percent < 60) return 'bg-green-500';
    if (percent < 85) return 'bg-amber-500';
    return 'bg-red-500';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ON_TIME':
        return 'bg-green-500/20 text-green-400 border border-green-500/30';
      case 'EARLY':
        return 'bg-amber-500/20 text-amber-400 border border-amber-500/30';
      case 'LATE':
        return 'bg-red-500/20 text-red-400 border border-red-500/30';
      default:
        return 'bg-slate-500/20 text-slate-300 border border-slate-500/30';
    }
  };

  // Estimate ETA (simplified: use a fixed estimate based on distance)
  const estimateEta = (_shuttle: Shuttle): number => {
    // Simplified: return a random estimate between 1-10 minutes
    // In a real app, this would calculate based on route distance and speed
    return Math.floor(Math.random() * 10) + 1;
  };

  // Filter and sort shuttles
  const filteredShuttles = shuttles
    .filter(shuttle => {
      switch (filter) {
        case 'on_time':
          return shuttle.status === 'ON_TIME';
        case 'late':
          return shuttle.status === 'LATE';
        case 'high_occupancy':
          return shuttle.occupancyPct >= 85;
        default:
          return true;
      }
    })
    .sort((a, b) => estimateEta(a) - estimateEta(b));

  return (
    <div className="bg-[#1a2332] rounded-lg shadow-xl p-5 h-full flex flex-col border-l-4 border-[#3b82f6] border border-slate-700">
      <div className="flex items-center justify-between mb-4 flex-shrink-0">
        <h2 className="text-xl font-bold text-white">Next Buses</h2>
        <div className="flex gap-2 flex-wrap">
          {(['all', 'on_time', 'late', 'high_occupancy'] as FilterType[]).map(filterType => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                filter === filterType
                  ? 'bg-[#3b82f6] text-white shadow-md border border-[#60a5fa]'
                  : 'bg-[#1e293b] text-slate-300 hover:bg-[#334155] border border-slate-600'
              }`}
            >
              {filterType === 'all'
                ? 'All'
                : filterType === 'on_time'
                ? 'On time'
                : filterType === 'late'
                ? 'Late'
                : 'High occupancy'}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-3 flex-1 overflow-y-auto min-h-0">
        {filteredShuttles.length === 0 ? (
          <div className="text-center text-slate-400 py-8 text-base">No buses match the selected filter</div>
        ) : (
          filteredShuttles.map(shuttle => {
            const eta = estimateEta(shuttle);
            return (
            <div
              key={shuttle.id}
              className="border border-slate-700 rounded-lg p-4 hover:border-[#3b82f6] hover:shadow-lg transition-all bg-[#1e293b]"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="font-bold text-lg text-white mb-1">LAX Loop</div>
                  <div className="text-base text-slate-300 font-medium">→ {getStopName(shuttle.nextStopId)}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-2xl text-[#3b82f6] mb-1">
                    {eta === 0 ? 'Arriving' : eta < 0 ? 'Departed' : `${eta} min`}
                  </div>
                  <div className={`text-sm px-3 py-1 rounded-lg inline-block font-semibold ${getStatusColor(shuttle.status)}`}>
                    {shuttle.status === 'ON_TIME' ? 'ON TIME' : shuttle.status === 'EARLY' ? 'EARLY' : 'LATE'}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 mt-3">
                <div className="flex-1">
                  <div className="flex items-center justify-between text-sm text-slate-300 mb-2 font-medium">
                    <span>Occupancy</span>
                    <span className="font-bold text-white">
                      {shuttle.occupancyPct}% full ({shuttle.onboardCount} / {shuttle.capacity})
                    </span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-3 shadow-inner">
                    <div
                      className={`h-3 rounded-full transition-all shadow-sm ${getOccupancyColor(shuttle.occupancyPct)}`}
                      style={{ width: `${shuttle.occupancyPct}%` }}
                    />
                  </div>
                </div>
                <div className="flex items-center">
                  {shuttle.wheelchairCapacity ? (
                    <div className="text-[#3b82f6]" title="Wheelchair accessible">
                      <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                        </svg>
                      </div>
                    ) : (
                      <div className="text-slate-600" title="Not wheelchair accessible">
                        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default NextBusesPanel;
