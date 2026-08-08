import React from 'react';
import { Users, TrendingUp, Sprout, DollarSign } from 'lucide-react';

export const CooperativeDashboard: React.FC = () => {
  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-850 to-green-950 rounded-3xl p-6 sm:p-8 border border-emerald-700/60 shadow-xl text-white">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-emerald-950 font-bold shadow-lg">
            <Users className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold font-display">
              Agricultural Cooperative Union Hub
            </h1>
            <p className="text-xs sm:text-sm text-emerald-200/90">
              Multi-farmer aggregate yields, bulk input procurement & collective market selling.
            </p>
          </div>
        </div>
      </div>

      {/* Aggregate Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-5">
          <span className="text-xs text-emerald-400 font-semibold block uppercase">Member Farmers</span>
          <div className="text-2xl font-extrabold text-white font-mono mt-1">128 Farmers</div>
        </div>

        <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-5">
          <span className="text-xs text-emerald-400 font-semibold block uppercase">Total Farmland</span>
          <div className="text-2xl font-extrabold text-emerald-300 font-mono mt-1">340.5 Ha</div>
        </div>

        <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-5">
          <span className="text-xs text-emerald-400 font-semibold block uppercase">Est. Maize Harvest</span>
          <div className="text-2xl font-extrabold text-amber-300 font-mono mt-1">1,250 Tons</div>
        </div>

        <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-5">
          <span className="text-xs text-emerald-400 font-semibold block uppercase">Bulk Fertilizer Savings</span>
          <div className="text-2xl font-extrabold text-white font-mono mt-1">18.5%</div>
        </div>
      </div>
    </div>
  );
};
