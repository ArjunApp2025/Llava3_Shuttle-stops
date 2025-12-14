import React from 'react';
import { BaggageStats } from '../types';

interface BaggageWidgetProps {
  baggage: BaggageStats;
}

const BaggageWidget: React.FC<BaggageWidgetProps> = ({ baggage }) => {
  const [showAnomaliesOnly, setShowAnomaliesOnly] = React.useState(false);

  const displayAnomalies = showAnomaliesOnly ? baggage.anomalyFlags : baggage.anomalyFlags;

  return (
    <div className="bg-[#1a2332] rounded-lg shadow-xl p-4 h-full flex flex-col border-l-4 border-[#f59e0b] border border-slate-700">
      <div className="flex items-center justify-between mb-3 flex-shrink-0">
        <h2 className="text-lg font-bold text-white">Baggage Detection</h2>
        <button
          onClick={() => setShowAnomaliesOnly(!showAnomaliesOnly)}
          className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
            showAnomaliesOnly
              ? 'bg-red-500/20 text-red-400 border border-red-500/30'
              : 'bg-[#1e293b] text-slate-300 hover:bg-[#334155] border border-slate-600'
          }`}
        >
          Anomalies only
        </button>
      </div>
      <div className="flex-1 flex flex-col gap-2.5 min-h-0">
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-[#1e293b] rounded-lg p-2.5 border border-slate-600">
            <div className="text-2xl font-bold text-[#3b82f6] mb-1">{baggage.totalBags}</div>
            <div className="text-xs font-semibold text-slate-300">Total bags</div>
          </div>
          <div className="bg-[#1e293b] rounded-lg p-2.5 border border-slate-600">
            <div className="text-2xl font-bold text-[#f59e0b] mb-1">{baggage.oversizedBags}</div>
            <div className="text-xs font-semibold text-slate-300">Oversized</div>
          </div>
        </div>
        {/* Bar showing oversized/total ratio */}
        <div className="w-full bg-slate-700 rounded-full h-2.5 shadow-inner border border-slate-600">
          <div
            className="bg-gradient-to-r from-[#f59e0b] to-[#d97706] h-2.5 rounded-full transition-all"
            style={{ width: `${(baggage.oversizedBags / baggage.totalBags) * 100}%` }}
          />
        </div>
        {baggage.anomalyFlags.length > 0 && (
          <div className="flex-1 min-h-0 flex flex-col">
            <div className="text-xs font-bold text-slate-300 mb-2">Anomaly Flags</div>
            <div className="flex-1 overflow-y-auto space-y-1.5">
              {displayAnomalies.map(anomaly => (
                <div
                  key={anomaly.id}
                  className="flex items-start gap-2 bg-red-500/10 border border-red-500/30 rounded-lg p-2"
                >
                  <div className="text-red-400 mt-0.5 flex-shrink-0">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-red-300 leading-tight">{anomaly.message}</div>
                    <div className="text-xs text-red-400/70 mt-0.5 font-medium">
                      {Math.floor(anomaly.ageMinutes)} min ago
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {baggage.anomalyFlags.length === 0 && (
          <div className="text-center text-slate-400 py-2 text-sm font-medium">No anomalies detected</div>
        )}
      </div>
    </div>
  );
};

export default BaggageWidget;
