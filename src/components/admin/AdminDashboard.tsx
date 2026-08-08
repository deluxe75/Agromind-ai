import React from 'react';
import { Settings, Users, Database, ShieldAlert, Cpu, Activity, BarChart3 } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-850 to-green-950 rounded-3xl p-6 sm:p-8 border border-emerald-700/60 shadow-xl text-white">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-emerald-950 font-bold shadow-lg">
            <Settings className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold font-display">
              AgroMind AI System Administration
            </h1>
            <p className="text-xs sm:text-sm text-emerald-200/90">
              Platform telemetry, Gemini 3.6 API usage, knowledge base CMS & security audit logs.
            </p>
          </div>
        </div>
      </div>

      {/* Telemetry Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-5 space-y-1">
          <span className="text-xs text-emerald-400 font-semibold uppercase">Active Farmers</span>
          <div className="text-2xl font-extrabold text-white font-mono">14,820</div>
        </div>

        <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-5 space-y-1">
          <span className="text-xs text-emerald-400 font-semibold uppercase">Gemini Tokens Today</span>
          <div className="text-2xl font-extrabold text-amber-300 font-mono">482,100</div>
        </div>

        <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-5 space-y-1">
          <span className="text-xs text-emerald-400 font-semibold uppercase">Disease Scans Processed</span>
          <div className="text-2xl font-extrabold text-emerald-300 font-mono">3,940</div>
        </div>

        <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-5 space-y-1">
          <span className="text-xs text-emerald-400 font-semibold uppercase">API Latency Avg</span>
          <div className="text-2xl font-extrabold text-white font-mono">340 ms</div>
        </div>
      </div>
    </div>
  );
};
