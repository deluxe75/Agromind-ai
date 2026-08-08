import React, { useState } from 'react';
import {
  Sprout,
  ShieldAlert,
  CloudSun,
  CheckCircle2,
  TrendingUp,
  Sparkles,
  ArrowUpRight,
  AlertTriangle,
  Calendar,
  Layers,
  Bot,
  Activity,
  Droplets,
  DollarSign,
  Scan,
} from 'lucide-react';
import { useFarm } from '../../context/FarmContext';
import { useAuth } from '../../context/AuthContext';
import { t } from '../../utils/i18n';

interface OverviewDashboardProps {
  setActiveTab: (tab: string) => void;
}

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({ setActiveTab }) => {
  const { activeFarm, fields, weather, risk, markets, tasks, alerts, activities } = useFarm();
  const { language } = useAuth();
  const [quickQuestion, setQuickQuestion] = useState('');

  const pendingTasks = tasks.filter((t) => t.status !== 'Completed');
  const criticalAlerts = alerts.filter((a) => a.type === 'Critical' || a.type === 'Warning');

  const avgHealthScore =
    fields.length > 0
      ? Math.round(fields.reduce((acc, f) => acc + f.healthScore, 0) / fields.length)
      : 80;

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner / Welcome Header */}
      <div className="bg-[#1B4332] rounded-xl p-6 sm:p-8 text-white shadow-sm relative overflow-hidden border border-[#2D6A4F]">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-[#2D6A4F]/60 border border-emerald-400/30 rounded-full px-3 py-1 text-xs text-emerald-200">
              <Sprout className="w-3.5 h-3.5 text-emerald-400" />
              <span>{activeFarm?.name || 'Abuja Main Farm'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display text-white">
              Welcome back, {activeFarm?.farmerName || 'Musa Ibrahim'}
            </h1>
            <p className="text-sm text-emerald-100/90 max-w-2xl leading-relaxed">
              AgroMind AI is monitoring <span className="font-semibold text-white">{fields.length} field blocks</span> ({activeFarm.sizeHectares} ha) in {activeFarm.location}. Rainfall probability today is{' '}
              <span className="font-bold text-amber-300">{weather.rainProbabilityPercent}%</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActiveTab('advisor')}
              className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold px-4 py-2.5 rounded-lg shadow-sm transition-transform active:scale-95 flex items-center space-x-2 text-xs sm:text-sm"
            >
              <Sparkles className="w-4 h-4 text-emerald-950" />
              <span>Ask AI Advisor</span>
            </button>

            <button
              onClick={() => setActiveTab('disease')}
              className="bg-[#2D6A4F] hover:bg-emerald-700/80 border border-emerald-400/30 text-white font-medium px-4 py-2.5 rounded-lg transition-colors flex items-center space-x-2 text-xs sm:text-sm"
            >
              <Scan className="w-4 h-4 text-emerald-300" />
              <span>Scan Crop Health</span>
            </button>
          </div>
        </div>
      </div>

      {/* Primary AgroMind Recommendation Callout (As shown in design mockup) */}
      <div className="rounded-xl border border-emerald-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-emerald-100 p-1.5">
              <Sparkles className="h-4 w-4 text-emerald-700" />
            </span>
            <h2 className="font-bold text-emerald-900 text-base">AgroMind AI Recommendation</h2>
          </div>
          <span className="text-xs font-medium text-gray-400">Updated 14m ago</span>
        </div>
        <div className="rounded-lg bg-emerald-50/60 p-4 border border-emerald-100">
          <p className="text-base sm:text-lg font-bold text-emerald-900 underline decoration-emerald-300 underline-offset-4">
            Delay fertilizer application for 48 hours in Maize Block A.
          </p>
          <p className="mt-2 text-xs sm:text-sm text-gray-700 leading-relaxed">
            Moderate to heavy rainfall (15mm) expected in Abuja tomorrow morning. Applying Urea fertilizer today risks heavy nutrient leaching and financial waste.
          </p>
          <div className="mt-4 flex flex-wrap gap-4">
            <div className="rounded border border-emerald-200 bg-white px-3 py-1.5 shadow-2xs">
              <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Risk Level</p>
              <p className="text-xs font-bold text-orange-600">Medium</p>
            </div>
            <div className="rounded border border-emerald-200 bg-white px-3 py-1.5 shadow-2xs">
              <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Confidence</p>
              <p className="text-xs font-bold text-emerald-700">High (92%)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Critical Weather / Agricultural Alert Bar */}
      {weather.agriculturalAlerts?.length > 0 && (
        <div className="bg-orange-50/70 border-l-4 border-orange-500 rounded-xl p-4 shadow-2xs text-gray-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start space-x-3">
            <div className="w-9 h-9 rounded-lg bg-orange-100 flex items-center justify-center shrink-0 text-orange-600">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-sm text-gray-900">
                  {weather.agriculturalAlerts[0].title}
                </span>
                <span className="uppercase text-[9px] font-bold px-2 py-0.5 rounded bg-orange-200 text-orange-900">
                  Action Required
                </span>
              </div>
              <p className="text-xs text-gray-600 mt-1">
                {weather.agriculturalAlerts[0].recommendedAction}
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('weather')}
            className="shrink-0 bg-white hover:bg-gray-50 text-orange-800 border border-orange-200 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors self-end sm:self-center shadow-2xs"
          >
            Weather Intelligence →
          </button>
        </div>
      )}

      {/* Core Health Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Farm & Crop Health */}
        <div
          onClick={() => setActiveTab('fields')}
          className="bg-white border border-gray-200 rounded-xl p-5 hover:border-emerald-500 transition-all cursor-pointer group shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              Overall Crop Health
            </span>
            <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Sprout className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-gray-900 font-display">
              {avgHealthScore}/100
            </span>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
              Healthy
            </span>
          </div>
          <p className="mt-2 text-xs text-gray-500">
            {fields.length} active fields under monitoring
          </p>
        </div>

        {/* Risk Score */}
        <div
          onClick={() => setActiveTab('advisor')}
          className="bg-white border border-gray-200 rounded-xl p-5 hover:border-emerald-500 transition-all cursor-pointer group shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              Farm Risk Index
            </span>
            <div className="w-9 h-9 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <ShieldAlert className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-orange-600 font-display">
              {risk.riskScore}/100
            </span>
            <span className="text-xs font-bold text-orange-800 uppercase bg-orange-100 px-2 py-0.5 rounded-full">
              {risk.riskLevel}
            </span>
          </div>
          <p className="mt-2 text-xs text-gray-500 truncate">
            Top threat: {risk.weatherRisks[0] || 'Downpour leaches fertilizer'}
          </p>
        </div>

        {/* Rain Forecast */}
        <div
          onClick={() => setActiveTab('weather')}
          className="bg-white border border-gray-200 rounded-xl p-5 hover:border-emerald-500 transition-all cursor-pointer group shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              24h Rain Chance
            </span>
            <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <CloudSun className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-blue-700 font-display">
              {weather.rainProbabilityPercent}%
            </span>
            <span className="text-xs font-bold text-blue-800 bg-blue-100 px-2 py-0.5 rounded-full">
              {weather.rainfallMm} mm
            </span>
          </div>
          <p className="mt-2 text-xs text-gray-500">
            {weather.condition} in Kuje, Abuja FCT
          </p>
        </div>

        {/* Pending Farm Tasks */}
        <div
          onClick={() => setActiveTab('tasks')}
          className="bg-white border border-gray-200 rounded-xl p-5 hover:border-emerald-500 transition-all cursor-pointer group shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              Pending Actions
            </span>
            <div className="w-9 h-9 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-gray-900 font-display">
              {pendingTasks.length}
            </span>
            <span className="text-xs font-bold text-purple-700 bg-purple-100 px-2 py-0.5 rounded-full">
              Tasks
            </span>
          </div>
          <p className="mt-2 text-xs text-gray-500 truncate">
            Next: {pendingTasks[0]?.taskName || 'Inspect field boundaries'}
          </p>
        </div>
      </div>

      {/* Main Content split: AI Advisor Prompt + Field Cards vs Tasks & Market */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Quick AI Advisor Input Bar */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-9 h-9 rounded-lg bg-[#1B4332] text-emerald-400 flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-base font-display">
                  Ask AgroMind AI Advisor
                </h3>
                <p className="text-xs text-gray-500">
                  Ask contextual questions using your live farm profile & weather data.
                </p>
              </div>
            </div>

            <div className="relative">
              <input
                type="text"
                value={quickQuestion}
                onChange={(e) => setQuickQuestion(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && quickQuestion.trim()) {
                    setActiveTab('advisor');
                  }
                }}
                placeholder="e.g. Should I apply Urea fertilizer to my Maize field today?"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-4 pr-28 text-xs sm:text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
              />
              <button
                onClick={() => setActiveTab('advisor')}
                className="absolute right-2 top-1.5 bottom-1.5 bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-bold px-4 rounded-lg text-xs transition-colors flex items-center space-x-1"
              >
                <span>Ask AI</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-[11px] text-gray-500 font-medium">Quick Prompts:</span>
              {[
                'Rainfall effect on Maize fertilizer?',
                'Cassava bacterial blight treatment?',
                'Current Abuja maize market price?',
              ].map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setQuickQuestion(prompt);
                    setActiveTab('advisor');
                  }}
                  className="bg-gray-100 hover:bg-emerald-50 text-gray-700 hover:text-emerald-800 text-[11px] px-2.5 py-1 rounded-full border border-gray-200 transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Active Field Blocks Overview */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Layers className="w-5 h-5 text-emerald-700" />
                <h3 className="font-bold text-gray-900 text-base font-display">
                  Active Field Blocks ({fields.length})
                </h3>
              </div>
              <button
                onClick={() => setActiveTab('fields')}
                className="text-xs text-emerald-700 hover:text-emerald-800 font-bold"
              >
                Manage Fields & Maps →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {fields.map((field) => (
                <div
                  key={field.id}
                  onClick={() => setActiveTab('fields')}
                  className="bg-gray-50 hover:bg-emerald-50/40 border border-gray-200 hover:border-emerald-300 rounded-xl p-4 transition-all cursor-pointer group shadow-2xs"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-sm text-gray-900 group-hover:text-emerald-800 transition-colors">
                      {field.name}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        field.healthScore >= 80
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          : 'bg-amber-100 text-amber-800 border border-amber-200'
                      }`}
                    >
                      NDVI: {field.healthScore >= 80 ? '0.82' : '0.64'}
                    </span>
                  </div>

                  <div className="space-y-1 text-xs text-gray-600">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Crop / Variety:</span>
                      <span className="font-medium text-gray-900">{field.crop} ({field.variety})</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Current Stage:</span>
                      <span className="font-medium text-emerald-700">{field.currentStage}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Area:</span>
                      <span>{field.sizeHectares} Hectares</span>
                    </div>
                  </div>

                  {field.notes && (
                    <p className="mt-2 text-[11px] text-gray-500 italic bg-white p-2 rounded-lg border border-gray-200">
                      "{field.notes}"
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (1 col) - Tasks & Market Trends */}
        <div className="space-y-6">
          {/* Farm Economics Widget */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm space-y-3">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              Farm Economics
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <span className="text-xs text-gray-500">Total Invested</span>
                <span className="font-bold text-gray-900 text-xs">₦1,240,000</span>
              </div>
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <span className="text-xs text-gray-500">Est. Revenue</span>
                <span className="font-bold text-emerald-700 text-xs">₦3,450,000</span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-bold text-gray-900">Projected ROI</span>
                <span className="rounded bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800">
                  +178%
                </span>
              </div>
            </div>
          </div>

          {/* Upcoming Farm Tasks */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-emerald-700" />
                <h3 className="font-bold text-gray-900 text-base font-display">
                  Action Items
                </h3>
              </div>
              <button
                onClick={() => setActiveTab('tasks')}
                className="text-xs text-emerald-700 hover:underline font-bold"
              >
                VIEW ALL
              </button>
            </div>

            <div className="space-y-3">
              {pendingTasks.slice(0, 3).map((task) => (
                <div
                  key={task.id}
                  className="bg-gray-50 border border-gray-200 rounded-xl p-3.5 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-gray-900">
                      {task.taskName}
                    </span>
                    <span
                      className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded ${
                        task.priority === 'High'
                          ? 'bg-red-100 text-red-800 border border-red-200'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {task.priority}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-600 leading-relaxed">
                    {task.notes}
                  </p>
                  <div className="flex items-center justify-between text-[10px] text-gray-500 pt-1 border-t border-gray-200">
                    <span>Due: {task.dueDate}</span>
                    {task.aiSuggested && (
                      <span className="text-emerald-700 font-semibold flex items-center space-x-1">
                        <Sparkles className="w-3 h-3" />
                        <span>AI Auto-Suggested</span>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Nigerian Market Intelligence Snippet */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-emerald-700" />
                <h3 className="font-bold text-gray-900 text-base font-display">
                  Market Price Watch
                </h3>
              </div>
              <button
                onClick={() => setActiveTab('market')}
                className="text-xs text-emerald-700 hover:underline font-bold"
              >
                Full Market →
              </button>
            </div>

            <div className="space-y-3">
              {markets.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="bg-gray-50 border border-gray-200 rounded-xl p-3 flex items-center justify-between"
                >
                  <div>
                    <div className="font-bold text-xs text-gray-900">
                      {item.crop}
                    </div>
                    <div className="text-[10px] text-gray-500">
                      {item.marketName} ({item.location})
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-xs text-emerald-800 font-mono">
                      ₦{item.pricePerUnitNaira.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-gray-500">
                      per {item.unit}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
