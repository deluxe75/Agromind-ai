import React, { useState } from 'react';
import {
  CloudSun,
  Droplets,
  Wind,
  Sun,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  MapPin,
  RefreshCw,
  Zap,
} from 'lucide-react';
import { useFarm } from '../../context/FarmContext';

export const WeatherIntelligence: React.FC = () => {
  const { weather, activeFarm } = useFarm();
  const [selectedLocation, setSelectedLocation] = useState<string>(
    activeFarm.location || 'Kuje, Abuja FCT, Nigeria'
  );

  const locations = [
    'Kuje, Abuja FCT, Nigeria',
    'Dawanau, Kano State, Nigeria',
    'Bodija, Ibadan, Oyo State, Nigeria',
    'Makarfi, Kaduna State, Nigeria',
    'Nsukka, Enugu State, Nigeria',
    'Jos, Plateau State, Nigeria',
  ];

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header & Location Picker */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-850 to-green-950 rounded-3xl p-6 sm:p-8 border border-emerald-700/60 shadow-xl text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-500 flex items-center justify-center text-emerald-950 font-bold shadow-lg">
              <CloudSun className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold font-display">
                Agricultural Weather Intelligence
              </h1>
              <p className="text-xs sm:text-sm text-emerald-200/90">
                Converting weather forecasts into actionable farm decisions & risk alerts.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 bg-emerald-950/80 px-3 py-1.5 rounded-2xl border border-emerald-700/60 text-xs text-emerald-300">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer"
            >
              {locations.map((loc) => (
                <option key={loc} value={loc} className="bg-emerald-950 text-white">
                  {loc}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Today Weather Hero Widget */}
      <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-6 shadow-xl space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Temp & Condition */}
          <div className="md:col-span-1 bg-gradient-to-br from-emerald-900 to-emerald-950 p-6 rounded-2xl border border-emerald-700/80 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                Current Weather
              </span>
              <div className="text-4xl font-extrabold text-white font-display mt-2">
                {weather.temperatureC}°C
              </div>
              <div className="text-sm font-semibold text-amber-300 mt-1">
                {weather.condition}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-emerald-800/80 text-xs text-emerald-300 space-y-1">
              <div>Location: {selectedLocation}</div>
              <div>Coordinates: 8.8786° N, 7.2281° E</div>
            </div>
          </div>

          {/* Meteorological Indicators Grid */}
          <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-emerald-900/40 border border-emerald-800 rounded-2xl p-4 text-center space-y-1">
              <Droplets className="w-6 h-6 text-blue-400 mx-auto" />
              <div className="text-[10px] text-emerald-400 uppercase font-semibold">Rain Probability</div>
              <div className="text-lg font-bold text-white">{weather.rainProbabilityPercent}%</div>
            </div>

            <div className="bg-emerald-900/40 border border-emerald-800 rounded-2xl p-4 text-center space-y-1">
              <CloudSun className="w-6 h-6 text-amber-400 mx-auto" />
              <div className="text-[10px] text-emerald-400 uppercase font-semibold">Humidity</div>
              <div className="text-lg font-bold text-white">{weather.humidityPercent}%</div>
            </div>

            <div className="bg-emerald-900/40 border border-emerald-800 rounded-2xl p-4 text-center space-y-1">
              <Wind className="w-6 h-6 text-emerald-300 mx-auto" />
              <div className="text-[10px] text-emerald-400 uppercase font-semibold">Wind Speed</div>
              <div className="text-lg font-bold text-white">{weather.windSpeedKmh} km/h</div>
            </div>

            <div className="bg-emerald-900/40 border border-emerald-800 rounded-2xl p-4 text-center space-y-1">
              <Sun className="w-6 h-6 text-amber-300 mx-auto" />
              <div className="text-[10px] text-emerald-400 uppercase font-semibold">UV Index</div>
              <div className="text-lg font-bold text-white">{weather.uvIndex} (Moderate)</div>
            </div>
          </div>
        </div>

        {/* Agricultural Intelligence Decision Cards */}
        <div className="space-y-3">
          <h3 className="font-bold text-white text-sm flex items-center space-x-2 font-display">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>Agricultural Decision Translations</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {weather.agriculturalAlerts.map((alert, idx) => (
              <div
                key={idx}
                className="bg-emerald-900/40 border border-emerald-750 rounded-2xl p-4 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-amber-300">
                    {alert.title}
                  </span>
                  <span
                    className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded ${
                      alert.severity === 'critical'
                        ? 'bg-red-950 text-red-300 border border-red-800'
                        : 'bg-amber-950 text-amber-300 border border-amber-800'
                    }`}
                  >
                    {alert.severity}
                  </span>
                </div>

                <p className="text-xs text-emerald-200 leading-relaxed">
                  {alert.message}
                </p>

                <div className="bg-emerald-950/80 p-2.5 rounded-xl border border-emerald-850 text-xs text-white">
                  <strong className="text-amber-400 font-semibold">Recommended Action: </strong>
                  {alert.recommendedAction}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 7-Day Forecast Grid */}
      <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-6 shadow-xl space-y-4">
        <h3 className="font-bold text-white text-base flex items-center space-x-2 font-display">
          <Calendar className="w-5 h-5 text-emerald-400" />
          <span>7-Day Agricultural Weather Outlook</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {weather.forecast.map((day, idx) => (
            <div
              key={idx}
              className={`p-3.5 rounded-2xl border text-center space-y-2 transition-all ${
                idx === 0
                  ? 'bg-emerald-900/90 border-amber-500 shadow-lg'
                  : 'bg-emerald-900/30 border-emerald-800'
              }`}
            >
              <div className="text-xs font-bold text-amber-300">{day.day}</div>
              <CloudSun className="w-6 h-6 text-emerald-300 mx-auto" />
              <div className="text-sm font-extrabold text-white">{day.tempHigh}° / {day.tempLow}°C</div>
              <div className="text-[10px] text-emerald-300 font-medium">{day.condition}</div>
              <div className="text-[10px] text-blue-300 bg-blue-950/80 rounded py-0.5 border border-blue-900">
                {day.rainProb}% Rain ({day.rainfallMm}mm)
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
