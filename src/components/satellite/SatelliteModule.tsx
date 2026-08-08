import React from 'react';
import { Satellite, Activity, Droplets, Sun, Sparkles, TrendingUp } from 'lucide-react';
import { useFarm } from '../../context/FarmContext';

export const SatelliteModule: React.FC = () => {
  const { satellite } = useFarm();

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-850 to-green-950 rounded-3xl p-6 sm:p-8 border border-emerald-700/60 shadow-xl text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center text-emerald-950 font-bold shadow-lg">
              <Satellite className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold font-display">
                Satellite Remote Sensing & Vegetation Indices
              </h1>
              <p className="text-xs sm:text-sm text-emerald-200/90">
                Sentinel-2 MSI spectral band analysis: NDVI, NDMI (Moisture), EVI & Chlorophyll vigor.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 bg-emerald-950/80 px-3 py-1.5 rounded-2xl border border-emerald-700 text-xs text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>Last Sentinel Pass: {satellite.lastSatellitePass}</span>
          </div>
        </div>
      </div>

      {/* Primary Vegetation Indicators Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-emerald-400">
            <span>NDVI Vegetation Health</span>
            <Activity className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold text-white font-display">
            {satellite.ndviAverage}
          </div>
          <div className="text-xs text-emerald-300 bg-emerald-900/60 px-2 py-0.5 rounded-full inline-block">
            {satellite.vegetationStatus}
          </div>
        </div>

        <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-blue-400">
            <span>NDMI Water Stress Index</span>
            <Droplets className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-3xl font-extrabold text-blue-300 font-display">
            {satellite.ndmiWaterIndex}
          </div>
          <div className="text-xs text-blue-200 bg-blue-950 px-2 py-0.5 rounded-full inline-block">
            Optimal Soil Hydration
          </div>
        </div>

        <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-amber-400">
            <span>EVI (Enhanced Veg Index)</span>
            <Sun className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-extrabold text-amber-300 font-display">
            {satellite.eviIndex}
          </div>
          <div className="text-xs text-amber-200 bg-amber-950 px-2 py-0.5 rounded-full inline-block">
            Dense Canopy Layer
          </div>
        </div>

        <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-purple-400">
            <span>Chlorophyll Concentration</span>
            <Sparkles className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-3xl font-extrabold text-purple-300 font-display">
            {satellite.chlorophyllIndex}
          </div>
          <div className="text-xs text-purple-200 bg-purple-950 px-2 py-0.5 rounded-full inline-block">
            High Photosynthetic Rate
          </div>
        </div>
      </div>

      {/* Historical Growth Curves */}
      <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-6 shadow-xl space-y-4">
        <h3 className="font-bold text-white text-base flex items-center space-x-2 font-display">
          <TrendingUp className="w-5 h-5 text-emerald-400" />
          <span>Historical NDVI Growth Trajectory (North Block Maize)</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {satellite.historicalNdvi.map((item, idx) => (
            <div
              key={idx}
              className="bg-emerald-900/40 border border-emerald-800 rounded-2xl p-4 text-center space-y-1"
            >
              <div className="text-xs text-emerald-400 font-semibold">{item.date}</div>
              <div className="text-xl font-bold text-white font-mono">{item.ndvi}</div>
              <div className="w-full bg-emerald-950 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-400 h-full rounded-full"
                  style={{ width: `${item.ndvi * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
