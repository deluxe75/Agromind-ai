import React from 'react';
import { Bell, ShieldAlert, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { useFarm } from '../../context/FarmContext';

export const AlertCenter: React.FC<{ setActiveTab: (tab: string) => void }> = ({ setActiveTab }) => {
  const { alerts, markAlertRead } = useFarm();

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-850 to-green-950 rounded-3xl p-6 sm:p-8 border border-emerald-700/60 shadow-xl text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-emerald-950 font-bold shadow-lg">
              <Bell className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold font-display">
                Farm Risk & Alert Notifications Hub
              </h1>
              <p className="text-xs sm:text-sm text-emerald-200/90">
                Weather, biological, market & operational risk warnings requiring attention.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {alerts.map((alt) => (
          <div
            key={alt.id}
            onClick={() => {
              markAlertRead(alt.id);
              if (alt.actionUrl) setActiveTab(alt.actionUrl.replace('/', ''));
            }}
            className={`p-5 rounded-3xl border cursor-pointer transition-all ${
              !alt.read
                ? 'bg-emerald-900/80 border-emerald-600 shadow-lg'
                : 'bg-emerald-950/60 border-emerald-850 opacity-80'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <span
                  className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                    alt.type === 'Critical'
                      ? 'bg-red-950 text-red-300 border border-red-800'
                      : alt.type === 'Warning'
                      ? 'bg-amber-950 text-amber-300 border border-amber-800'
                      : 'bg-emerald-900 text-emerald-300'
                  }`}
                >
                  {alt.type}
                </span>
                <span className="font-bold text-white text-sm">{alt.title}</span>
              </div>
              <span className="text-xs text-emerald-400">{alt.date}</span>
            </div>

            <p className="text-xs sm:text-sm text-emerald-200 leading-relaxed">{alt.message}</p>

            {alt.actionUrl && (
              <div className="mt-3 text-xs text-amber-300 font-semibold flex items-center space-x-1">
                <span>Take Recommended Action</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
