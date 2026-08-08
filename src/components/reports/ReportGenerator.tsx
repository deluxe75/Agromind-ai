import React, { useState } from 'react';
import { FileText, Download, Printer, CheckCircle2, ShieldCheck, Sprout, Building } from 'lucide-react';
import { useFarm } from '../../context/FarmContext';

export const ReportGenerator: React.FC = () => {
  const { activeFarm, fields, weather, risk, expenses, revenues } = useFarm();
  const [reportType, setReportType] = useState<'Overview' | 'Health' | 'Financial'>('Overview');

  const handlePrint = () => {
    window.print();
  };

  const totalExp = expenses.reduce((s, e) => s + e.amountNaira, 0);
  const totalRev = revenues.reduce((s, r) => s + r.totalAmountNaira, 0);

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-850 to-green-950 rounded-3xl p-6 sm:p-8 border border-emerald-700/60 shadow-xl text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-emerald-950 font-bold shadow-lg">
              <FileText className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold font-display">
                Farm Intelligence Report & Audit Generator
              </h1>
              <p className="text-xs sm:text-sm text-emerald-200/90">
                Generate official agronomic audit reports for bank loans, cooperatives & extension verification.
              </p>
            </div>
          </div>

          <button
            onClick={handlePrint}
            className="bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold px-4 py-2.5 rounded-2xl shadow-lg transition-transform active:scale-95 flex items-center space-x-2 text-xs sm:text-sm"
          >
            <Printer className="w-4 h-4 text-emerald-950" />
            <span>Print / Export PDF</span>
          </button>
        </div>
      </div>

      {/* Report Preview Document */}
      <div className="bg-white text-slate-900 rounded-3xl p-8 shadow-2xl space-y-6 border border-slate-200 printable-area">
        {/* Document Header */}
        <div className="flex items-center justify-between border-b-2 border-emerald-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-900 text-white flex items-center justify-center font-bold">
              <Sprout className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-emerald-950">AgroMind AI Farm Audit</h2>
              <p className="text-xs text-slate-600">Official Decision Support & Agronomic Certificate</p>
            </div>
          </div>

          <div className="text-right text-xs text-slate-500">
            <div>Report Date: {new Date().toLocaleDateString()}</div>
            <div>Ref: AGROMIND-NG-2026-0807</div>
          </div>
        </div>

        {/* Farm Metadata */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
          <div>
            <span className="text-slate-500 block">Farm Name</span>
            <strong className="text-slate-900">{activeFarm.name}</strong>
          </div>
          <div>
            <span className="text-slate-500 block">Location</span>
            <strong className="text-slate-900">{activeFarm.location}</strong>
          </div>
          <div>
            <span className="text-slate-500 block">Total Area</span>
            <strong className="text-slate-900">{activeFarm.sizeHectares} Hectares</strong>
          </div>
          <div>
            <span className="text-slate-500 block">Primary Farmer</span>
            <strong className="text-slate-900">{activeFarm.farmerName}</strong>
          </div>
        </div>

        {/* Section 1: Crop Health Overview */}
        <div className="space-y-3">
          <h3 className="font-bold text-emerald-950 text-sm uppercase tracking-wider border-b border-slate-200 pb-1">
            1. Field & Crop Health Audit
          </h3>
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-emerald-950 text-white">
                <th className="p-2.5 rounded-l-lg">Field Name</th>
                <th className="p-2.5">Crop</th>
                <th className="p-2.5">Size (Ha)</th>
                <th className="p-2.5">Stage</th>
                <th className="p-2.5 rounded-r-lg">Health Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {fields.map((f) => (
                <tr key={f.id} className="hover:bg-slate-50">
                  <td className="p-2.5 font-bold text-slate-900">{f.name}</td>
                  <td className="p-2.5">{f.crop} ({f.variety})</td>
                  <td className="p-2.5">{f.sizeHectares}</td>
                  <td className="p-2.5">{f.currentStage}</td>
                  <td className="p-2.5 font-bold text-emerald-700">{f.healthScore}/100</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Section 2: Financial Summary */}
        <div className="space-y-3">
          <h3 className="font-bold text-emerald-950 text-sm uppercase tracking-wider border-b border-slate-200 pb-1">
            2. Farm Financial Ledger Summary
          </h3>
          <div className="grid grid-cols-3 gap-4 text-xs">
            <div className="bg-red-50 p-3 rounded-xl border border-red-200">
              <span className="text-red-700 font-semibold block">Total Operational Expense</span>
              <span className="font-extrabold text-red-900 text-sm">₦{totalExp.toLocaleString()}</span>
            </div>
            <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200">
              <span className="text-emerald-700 font-semibold block">Total Sales Revenue</span>
              <span className="font-extrabold text-emerald-900 text-sm">₦{totalRev.toLocaleString()}</span>
            </div>
            <div className="bg-amber-50 p-3 rounded-xl border border-amber-200">
              <span className="text-amber-800 font-semibold block">Net Farm Profit</span>
              <span className="font-extrabold text-amber-950 text-sm">₦{(totalRev - totalExp).toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Official Stamp Footer */}
        <div className="pt-6 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-emerald-700" />
            <span>AgroMind Certified AI Farm Intelligence Seal</span>
          </div>
          <div>Authorized Signature: _______________________</div>
        </div>
      </div>
    </div>
  );
};
