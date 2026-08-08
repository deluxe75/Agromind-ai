import React from 'react';
import { Droplets, CloudSun, CheckCircle2, Clock, Zap } from 'lucide-react';
import { useFarm } from '../../context/FarmContext';

export const SmartIrrigation: React.FC = () => {
  const { fields, weather } = useFarm();

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-850 to-green-950 rounded-3xl p-6 sm:p-8 border border-emerald-700/60 shadow-xl text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-500 flex items-center justify-center text-emerald-950 font-bold shadow-lg">
              <Droplets className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold font-display">
                Smart Irrigation & Water Management
              </h1>
              <p className="text-xs sm:text-sm text-emerald-200/90">
                Evapotranspiration calculations & rain forecasts to prevent over-watering and fuel waste.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Status */}
      <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="bg-blue-950/60 border border-blue-800 p-5 rounded-2xl text-blue-100 flex items-start space-x-3">
          <Droplets className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-white text-base">Irrigation Recommendation: SKIP TODAY</h3>
            <p className="text-xs text-blue-200 mt-1 leading-relaxed">
              28.5mm of natural rainfall forecasted within 24 hours ({weather.rainProbabilityPercent}% probability). Running diesel pumps today will waste ~₦8,500 in fuel and cause waterlogging.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-emerald-900/40 p-4 rounded-2xl border border-emerald-800">
            <span className="text-xs text-emerald-400 font-semibold block">Evapotranspiration Rate</span>
            <span className="text-2xl font-bold text-white font-mono">4.2 mm/day</span>
          </div>
          <div className="bg-emerald-900/40 p-4 rounded-2xl border border-emerald-800">
            <span className="text-xs text-emerald-400 font-semibold block">Soil Moisture Reserve</span>
            <span className="text-2xl font-bold text-emerald-300 font-mono">68% Capacity</span>
          </div>
          <div className="bg-emerald-900/40 p-4 rounded-2xl border border-emerald-800">
            <span className="text-xs text-emerald-400 font-semibold block">Next Pump Window</span>
            <span className="text-2xl font-bold text-amber-300 font-mono">In 3 Days</span>
          </div>
        </div>
      </div>
    </div>
  );
};
