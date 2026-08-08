import React, { useState } from 'react';
import { TrendingUp, MapPin, DollarSign, ArrowUpRight, ArrowDownRight, Tag } from 'lucide-react';
import { useFarm } from '../../context/FarmContext';

export const MarketIntelligence: React.FC = () => {
  const { markets } = useFarm();
  const [selectedCropFilter, setSelectedCropFilter] = useState<string>('All');

  const filteredMarkets =
    selectedCropFilter === 'All'
      ? markets
      : markets.filter((m) => m.crop === selectedCropFilter);

  const inputPrices = [
    { name: 'Urea Fertilizer (50kg)', price: '₦46,500', trend: '+2.1%', status: 'up' },
    { name: 'NPK 15:15:15 (50kg)', price: '₦48,000', trend: 'Stable', status: 'flat' },
    { name: 'Glyphosate Herbicide (1L)', price: '₦8,200', trend: '-1.5%', status: 'down' },
    { name: 'Hybrid Maize Seed (10kg)', price: '₦28,500', trend: 'Stable', status: 'flat' },
  ];

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-850 to-green-950 rounded-3xl p-6 sm:p-8 border border-emerald-700/60 shadow-xl text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-emerald-950 font-bold shadow-lg">
              <TrendingUp className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold font-display">
                Nigerian Market Price & Trend Intelligence
              </h1>
              <p className="text-xs sm:text-sm text-emerald-200/90">
                Live commodity spot prices across Dawanau, Bodija, Mile 12 & Utako markets.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {['All', 'Maize', 'Cassava', 'Tomato', 'Rice', 'Soybeans'].map((crop) => (
          <button
            key={crop}
            onClick={() => setSelectedCropFilter(crop)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedCropFilter === crop
                ? 'bg-amber-500 text-emerald-950 shadow-md'
                : 'bg-emerald-950 text-emerald-200 border border-emerald-800 hover:bg-emerald-900'
            }`}
          >
            {crop}
          </button>
        ))}
      </div>

      {/* Market Commodity Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredMarkets.map((item) => (
          <div
            key={item.id}
            className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-5 shadow-lg space-y-3"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase">{item.crop}</span>
                <h3 className="font-extrabold text-white text-base font-display">{item.marketName}</h3>
                <p className="text-xs text-emerald-300">{item.location}</p>
              </div>

              <div className="text-right">
                <div className="text-2xl font-extrabold text-amber-300 font-mono">
                  ₦{item.pricePerUnitNaira.toLocaleString()}
                </div>
                <div className="text-xs text-emerald-300">per {item.unit}</div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-emerald-850 text-xs">
              <span className="text-emerald-400">Weekly Trend:</span>
              <span
                className={`font-bold flex items-center space-x-1 ${
                  item.trend === 'Up'
                    ? 'text-emerald-400'
                    : item.trend === 'Down'
                    ? 'text-red-400'
                    : 'text-amber-300'
                }`}
              >
                {item.trend === 'Up' && <ArrowUpRight className="w-3.5 h-3.5" />}
                {item.trend === 'Down' && <ArrowDownRight className="w-3.5 h-3.5" />}
                <span>{item.trendPercentage}</span>
              </span>
            </div>

            <p className="text-[11px] text-emerald-300/80 bg-emerald-900/40 p-2.5 rounded-xl border border-emerald-900">
              💡 {item.recommendation}
            </p>
          </div>
        ))}
      </div>

      {/* Agricultural Input Prices Tracker */}
      <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-6 shadow-xl space-y-4">
        <h3 className="font-bold text-white text-base flex items-center space-x-2 font-display">
          <Tag className="w-5 h-5 text-emerald-400" />
          <span>Agricultural Farm Input Prices (Abuja & Northern Hubs)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {inputPrices.map((inp, idx) => (
            <div key={idx} className="bg-emerald-900/40 border border-emerald-800 p-4 rounded-2xl space-y-1">
              <div className="text-xs text-emerald-300 font-semibold">{inp.name}</div>
              <div className="text-xl font-extrabold text-white font-mono">{inp.price}</div>
              <div className="text-[10px] text-amber-400 font-bold">Change: {inp.trend}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
