import React from 'react';
import { PassengerProfileSummary } from '../types';

interface PassengerProfilesPanelProps {
  summary: PassengerProfileSummary;
}

const PassengerProfilesPanel: React.FC<PassengerProfilesPanelProps> = ({ summary }) => {
  const total = summary.employeesCount + summary.passengersCount;
  const employeesPercent = total > 0 ? (summary.employeesCount / total) * 100 : 0;
  const passengersPercent = total > 0 ? (summary.passengersCount / total) * 100 : 0;

  return (
    <div className="bg-[#1a2332] rounded-lg shadow-xl p-4 h-full flex flex-col border-l-4 border-[#10b981] border border-slate-700">
      <h2 className="text-lg font-bold text-white mb-3 flex-shrink-0">
        Passenger Profiles ({summary.intervalLabel})
      </h2>
      <div className="flex-1 flex flex-col gap-2.5 min-h-0">
        <div className="text-center bg-[#1e293b] rounded-lg p-2.5 border border-slate-600">
          <div className="text-2xl font-bold text-[#3b82f6]">Total: {total}</div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-[#1e293b] rounded-lg p-2.5 border border-slate-600">
            <div className="text-2xl font-bold text-[#3b82f6] mb-1">{summary.employeesCount}</div>
            <div className="text-xs font-semibold text-slate-300">Employees</div>
          </div>
          <div className="bg-[#1e293b] rounded-lg p-2.5 border border-slate-600">
            <div className="text-2xl font-bold text-[#10b981] mb-1">{summary.passengersCount}</div>
            <div className="text-xs font-semibold text-slate-300">Passengers</div>
          </div>
        </div>
        {/* Stacked bar representation */}
        <div className="flex h-6 bg-slate-700 rounded-lg overflow-hidden shadow-inner border border-slate-600">
          <div
            className="bg-gradient-to-r from-[#3b82f6] to-[#2563eb] transition-all"
            style={{ width: `${employeesPercent}%` }}
            title={`Employees: ${summary.employeesCount}`}
          />
          <div
            className="bg-gradient-to-r from-[#10b981] to-[#059669] transition-all"
            style={{ width: `${passengersPercent}%` }}
            title={`Passengers: ${summary.passengersCount}`}
          />
        </div>
        <div className="bg-[#1e293b] rounded-lg p-2.5 border border-slate-600">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xl font-bold text-[#3b82f6]">{summary.wheelchairRidersCount}</div>
              <div className="text-xs font-semibold text-slate-300">Wheelchair riders</div>
            </div>
            <div className="text-[#3b82f6]">
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="text-xs text-slate-400 text-center pt-2 border-t border-slate-700 font-medium">
          Source: VisionX detection models
        </div>
      </div>
    </div>
  );
};

export default PassengerProfilesPanel;
