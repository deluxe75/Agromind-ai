import React, { useState } from 'react';
import { UserCheck, CheckCircle2, Scan, FileText, Send, Sparkles } from 'lucide-react';
import { useFarm } from '../../context/FarmContext';

export const AgronomistDashboard: React.FC = () => {
  const { alerts } = useFarm();
  const [agronomistNotes, setAgronomistNotes] = useState('');
  const [isVerified, setIsVerified] = useState(false);

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-850 to-green-950 rounded-3xl p-6 sm:p-8 border border-emerald-700/60 shadow-xl text-white">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-emerald-950 font-bold shadow-lg">
            <UserCheck className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold font-display">
              Agronomist & Extension Officer Console
            </h1>
            <p className="text-xs sm:text-sm text-emerald-200/90">
              Review AI disease scans, verify field diagnoses & issue official treatment advisories.
            </p>
          </div>
        </div>
      </div>

      {/* Review Queue */}
      <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-6 shadow-xl space-y-4">
        <h3 className="font-bold text-white text-base font-display flex items-center space-x-2">
          <Scan className="w-5 h-5 text-amber-400" />
          <span>Pending Diagnostic Scan Reviews (1 Unverified)</span>
        </h3>

        <div className="bg-emerald-900/40 border border-emerald-800 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-amber-300">Farmer: Ibrahim Musa (Kuje, Abuja FCT)</span>
            <span className="text-emerald-400">Crop: Cassava (TME 419)</span>
          </div>

          <div className="text-sm font-bold text-white">
            AI Diagnosis: Cassava Bacterial Blight (88% Confidence)
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-emerald-300">
              Agronomist Certification & Additional Notes:
            </label>
            <textarea
              rows={3}
              value={agronomistNotes}
              onChange={(e) => setAgronomistNotes(e.target.value)}
              placeholder="Enter extension officer verification notes..."
              className="w-full bg-emerald-950/80 border border-emerald-700 rounded-xl p-3 text-xs text-white placeholder-emerald-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <button
            onClick={() => setIsVerified(true)}
            className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center space-x-1.5 shadow"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-950" />
            <span>{isVerified ? 'Verified & Advisory Sent!' : 'Approve & Issue Certified Advisory'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
