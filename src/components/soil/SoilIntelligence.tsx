import React, { useState } from 'react';
import { FlaskConical, Plus, CheckCircle2, Sparkles, AlertCircle } from 'lucide-react';
import { useFarm } from '../../context/FarmContext';

export const SoilIntelligence: React.FC = () => {
  const { soilRecords, fields } = useFarm();
  const [selectedRecord, setSelectedRecord] = useState(soilRecords[0] || null);

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-850 to-green-950 rounded-3xl p-6 sm:p-8 border border-emerald-700/60 shadow-xl text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-emerald-950 font-bold shadow-lg">
              <FlaskConical className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold font-display">
                Soil Chemistry & N-P-K Intelligence
              </h1>
              <p className="text-xs sm:text-sm text-emerald-200/90">
                Track soil pH, Nitrogen, Phosphorus, Potassium & Organic Matter for targeted yield optimization.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Soil Test Grid */}
      {selectedRecord && (
        <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-6 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-emerald-800 pb-4">
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase">Field Soil Test</span>
              <h2 className="text-xl font-bold text-white font-display">
                North Block Maize Field ({selectedRecord.testDate})
              </h2>
            </div>
            <span className="bg-emerald-900 text-emerald-300 border border-emerald-700 px-3 py-1 rounded-full text-xs font-semibold">
              Texture: {selectedRecord.soilTexture}
            </span>
          </div>

          {/* N-P-K + pH Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-emerald-900/40 border border-emerald-800 rounded-2xl p-4 text-center">
              <div className="text-xs text-emerald-400 font-semibold uppercase">Soil pH Balance</div>
              <div className="text-2xl font-extrabold text-white mt-1 font-mono">{selectedRecord.ph}</div>
              <div className="text-[10px] text-emerald-300 mt-0.5">Slightly Acidic (Optimal for Maize)</div>
            </div>

            <div className="bg-emerald-900/40 border border-emerald-800 rounded-2xl p-4 text-center">
              <div className="text-xs text-emerald-400 font-semibold uppercase">Nitrogen (N)</div>
              <div className="text-2xl font-extrabold text-amber-300 mt-1 font-mono">{selectedRecord.nitrogenPpm} ppm</div>
              <div className="text-[10px] text-amber-400 mt-0.5">Moderate (Needs Top-Dressing)</div>
            </div>

            <div className="bg-emerald-900/40 border border-emerald-800 rounded-2xl p-4 text-center">
              <div className="text-xs text-emerald-400 font-semibold uppercase">Phosphorus (P)</div>
              <div className="text-2xl font-extrabold text-white mt-1 font-mono">{selectedRecord.phosphorusPpm} ppm</div>
              <div className="text-[10px] text-emerald-300 mt-0.5">Adequate</div>
            </div>

            <div className="bg-emerald-900/40 border border-emerald-800 rounded-2xl p-4 text-center">
              <div className="text-xs text-emerald-400 font-semibold uppercase">Potassium (K)</div>
              <div className="text-2xl font-extrabold text-white mt-1 font-mono">{selectedRecord.potassiumPpm} ppm</div>
              <div className="text-[10px] text-emerald-300 mt-0.5">High</div>
            </div>
          </div>

          {/* AI Interpretation */}
          {selectedRecord.aiInterpretation && (
            <div className="bg-emerald-900/30 border border-emerald-750 p-4 rounded-2xl space-y-2">
              <div className="flex items-center space-x-2 font-bold text-xs text-amber-300 uppercase">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>AI Agronomist Soil Recommendation</span>
              </div>
              <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
                {selectedRecord.aiInterpretation}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
