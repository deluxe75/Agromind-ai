import React, { useState } from 'react';
import { DollarSign, Plus, TrendingUp, TrendingDown, PieChart, PlusCircle, X } from 'lucide-react';
import { useFarm } from '../../context/FarmContext';

export const FarmEconomics: React.FC = () => {
  const { expenses, revenues, addExpense, addRevenue } = useFarm();
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [showRevenueModal, setShowRevenueModal] = useState(false);

  // Modal forms
  const [expCategory, setExpCategory] = useState('Fertilizer');
  const [expDesc, setExpDesc] = useState('');
  const [expAmount, setExpAmount] = useState('45000');

  const [revCrop, setRevCrop] = useState('Maize');
  const [revQty, setRevQty] = useState('10');
  const [revPrice, setRevPrice] = useState('50000');

  const totalExpenseNaira = expenses.reduce((sum, e) => sum + e.amountNaira, 0);
  const totalRevenueNaira = revenues.reduce((sum, r) => sum + r.totalAmountNaira, 0);
  const netProfitNaira = totalRevenueNaira - totalExpenseNaira;
  const roiPercentage = totalExpenseNaira > 0 ? ((netProfitNaira / totalExpenseNaira) * 100).toFixed(1) : '0.0';

  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    await addExpense({
      category: expCategory,
      description: expDesc || 'Farm operational cost',
      amountNaira: parseFloat(expAmount) || 0,
      date: new Date().toISOString().split('T')[0],
    });
    setExpDesc('');
    setShowExpenseModal(false);
  };

  const handleAddRevenue = async (e: React.FormEvent) => {
    e.preventDefault();
    const qty = parseFloat(revQty) || 1;
    const unitPrice = parseFloat(revPrice) || 0;
    await addRevenue({
      crop: revCrop,
      quantitySold: qty,
      quantityUnit: 'Bags',
      pricePerUnitNaira: unitPrice,
      totalAmountNaira: qty * unitPrice,
      date: new Date().toISOString().split('T')[0],
    });
    setShowRevenueModal(false);
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-850 to-green-950 rounded-3xl p-6 sm:p-8 border border-emerald-700/60 shadow-xl text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center text-emerald-950 font-bold shadow-lg">
              <DollarSign className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold font-display">
                Farm Economics & ROI Calculator
              </h1>
              <p className="text-xs sm:text-sm text-emerald-200/90">
                Track operational expenses, harvest revenues, cost per hectare & farm profitability.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowExpenseModal(true)}
              className="bg-red-900/80 hover:bg-red-800 text-red-200 border border-red-700 font-bold px-3.5 py-2 rounded-2xl text-xs flex items-center space-x-1.5 shadow"
            >
              <Plus className="w-4 h-4" />
              <span>Record Expense</span>
            </button>
            <button
              onClick={() => setShowRevenueModal(true)}
              className="bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold px-3.5 py-2 rounded-2xl text-xs flex items-center space-x-1.5 shadow"
            >
              <Plus className="w-4 h-4 text-emerald-950" />
              <span>Record Revenue</span>
            </button>
          </div>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-5">
          <span className="text-xs text-emerald-400 font-semibold block">Total Expenses</span>
          <div className="text-2xl font-extrabold text-red-400 font-mono mt-1">
            ₦{totalExpenseNaira.toLocaleString()}
          </div>
        </div>

        <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-5">
          <span className="text-xs text-emerald-400 font-semibold block">Total Harvest Revenue</span>
          <div className="text-2xl font-extrabold text-emerald-300 font-mono mt-1">
            ₦{totalRevenueNaira.toLocaleString()}
          </div>
        </div>

        <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-5">
          <span className="text-xs text-emerald-400 font-semibold block">Net Profit</span>
          <div
            className={`text-2xl font-extrabold font-mono mt-1 ${
              netProfitNaira >= 0 ? 'text-amber-300' : 'text-red-400'
            }`}
          >
            ₦{netProfitNaira.toLocaleString()}
          </div>
        </div>

        <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-5">
          <span className="text-xs text-emerald-400 font-semibold block">Return on Investment (ROI)</span>
          <div className="text-2xl font-extrabold text-white font-mono mt-1">{roiPercentage}%</div>
        </div>
      </div>

      {/* Financial Records Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Expenses List */}
        <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-6 shadow-xl space-y-4">
          <h3 className="font-bold text-white text-base flex items-center justify-between font-display">
            <span className="flex items-center space-x-2">
              <TrendingDown className="w-5 h-5 text-red-400" />
              <span>Operational Expenses</span>
            </span>
            <span className="text-xs text-emerald-400">({expenses.length} Records)</span>
          </h3>

          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {expenses.map((exp) => (
              <div
                key={exp.id}
                className="bg-emerald-900/30 border border-emerald-800 rounded-2xl p-3.5 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-bold text-white">{exp.description}</div>
                  <div className="text-emerald-400 text-[10px]">
                    Category: {exp.category} • Date: {exp.date}
                  </div>
                </div>
                <div className="font-extrabold text-red-400 font-mono text-sm">
                  -₦{exp.amountNaira.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Revenues List */}
        <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-6 shadow-xl space-y-4">
          <h3 className="font-bold text-white text-base flex items-center justify-between font-display">
            <span className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <span>Harvest Sales Revenues</span>
            </span>
            <span className="text-xs text-emerald-400">({revenues.length} Records)</span>
          </h3>

          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {revenues.map((rev) => (
              <div
                key={rev.id}
                className="bg-emerald-900/30 border border-emerald-800 rounded-2xl p-3.5 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-bold text-white">
                    {rev.crop} Sales ({rev.quantitySold} {rev.quantityUnit})
                  </div>
                  <div className="text-emerald-400 text-[10px]">
                    Price: ₦{rev.pricePerUnitNaira.toLocaleString()}/{rev.quantityUnit} • Date: {rev.date}
                  </div>
                </div>
                <div className="font-extrabold text-emerald-300 font-mono text-sm">
                  +₦{rev.totalAmountNaira.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Expense Modal */}
      {showExpenseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-emerald-950 border border-emerald-700 rounded-3xl p-6 max-w-md w-full text-white space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
              <h3 className="font-bold text-base font-display">Record Farm Expense</h3>
              <button onClick={() => setShowExpenseModal(false)} className="text-emerald-400 p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddExpense} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-emerald-300 mb-1">Category:</label>
                <select
                  value={expCategory}
                  onChange={(e) => setExpCategory(e.target.value)}
                  className="w-full bg-emerald-900/50 border border-emerald-700 rounded-xl p-2.5 text-white focus:outline-none"
                >
                  {['Fertilizer', 'Seed', 'Pesticide', 'Labor', 'Fuel & Pump', 'Equipment', 'Transport'].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-emerald-300 mb-1">Description:</label>
                <input
                  type="text"
                  required
                  value={expDesc}
                  onChange={(e) => setExpDesc(e.target.value)}
                  placeholder="e.g. 2 bags Urea for North Block Maize"
                  className="w-full bg-emerald-900/50 border border-emerald-700 rounded-xl p-2.5 text-white placeholder-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-emerald-300 mb-1">Amount (₦ Naira):</label>
                <input
                  type="number"
                  required
                  value={expAmount}
                  onChange={(e) => setExpAmount(e.target.value)}
                  className="w-full bg-emerald-900/50 border border-emerald-700 rounded-xl p-2.5 text-white focus:outline-none font-mono"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowExpenseModal(false)}
                  className="px-4 py-2 rounded-xl bg-emerald-900 text-emerald-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-red-800 text-white font-bold text-xs shadow"
                >
                  Save Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Revenue Modal */}
      {showRevenueModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-emerald-950 border border-emerald-700 rounded-3xl p-6 max-w-md w-full text-white space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
              <h3 className="font-bold text-base font-display">Record Harvest Revenue</h3>
              <button onClick={() => setShowRevenueModal(false)} className="text-emerald-400 p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddRevenue} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-emerald-300 mb-1">Crop Sold:</label>
                <select
                  value={revCrop}
                  onChange={(e) => setRevCrop(e.target.value)}
                  className="w-full bg-emerald-900/50 border border-emerald-700 rounded-xl p-2.5 text-white focus:outline-none"
                >
                  {['Maize', 'Cassava', 'Tomato', 'Rice', 'Soybeans'].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-emerald-300 mb-1">Quantity (Bags):</label>
                  <input
                    type="number"
                    required
                    value={revQty}
                    onChange={(e) => setRevQty(e.target.value)}
                    className="w-full bg-emerald-900/50 border border-emerald-700 rounded-xl p-2.5 text-white focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-emerald-300 mb-1">Price / Bag (₦):</label>
                  <input
                    type="number"
                    required
                    value={revPrice}
                    onChange={(e) => setRevPrice(e.target.value)}
                    className="w-full bg-emerald-900/50 border border-emerald-700 rounded-xl p-2.5 text-white focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowRevenueModal(false)}
                  className="px-4 py-2 rounded-xl bg-emerald-900 text-emerald-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 text-emerald-950 font-bold text-xs shadow"
                >
                  Save Revenue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
