import React, { useState } from 'react';
import {
  Scan,
  Upload,
  Camera,
  AlertTriangle,
  CheckCircle2,
  Shield,
  Sprout,
  Sparkles,
  FileText,
  UserCheck,
  RefreshCw,
} from 'lucide-react';
import { api } from '../../services/api';
import { DiseaseScanResult } from '../../types';

export const DiseaseScanner: React.FC = () => {
  const [selectedCrop, setSelectedCrop] = useState<string>('Cassava');
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [userNotes, setUserNotes] = useState<string>('');
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [latestScan, setLatestScan] = useState<DiseaseScanResult | null>({
    id: 'scan-001',
    cropName: 'Cassava',
    diagnosis: 'Cassava Bacterial Blight (Xanthomonas axonopodis)',
    conditionType: 'Disease',
    confidencePercent: 88,
    severity: 'Moderate',
    symptoms: [
      'Angular water-soaked leaf spots under canopy',
      'Leaf wilting and shoot tip dieback',
      'Yellowish gum exudation on young stems',
    ],
    recommendedAction: [
      'Prune infected stem tips 15cm below visible lesion',
      'Sterilize pruning shears with 70% alcohol between cuts',
      'Avoid sprinkler or overhead drenching to minimize water-splash',
    ],
    organicTreatment: [
      'Apply copper-based Bordeaux mixture (1%) as protective barrier spray',
      'Intercrop with Cowpea or Soybeans to widen host distance',
    ],
    chemicalTreatment: [
      'Spray Copper Hydroxide (2.5g/L water) at 14-day intervals during wet weather',
    ],
    preventionAdvice: [
      'Plant certified disease-resistant stem cuttings (TME 419 or TMS 98/0505)',
      'Rotate field location every 2-3 years to starve residual soil bacteria',
    ],
    verifiedByAgronomist: true,
    agronomistNotes: 'Diagnosis confirmed by Extension Officer Dr. O. Bello.',
    createdAt: 'Aug 06, 2026',
  });

  const samplePresets = [
    {
      name: 'Cassava Blight Leaf',
      crop: 'Cassava',
      image: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb231fc?auto=format&fit=crop&w=600&q=80',
      notes: 'Water-soaked brown spots under lower leaf canopy.',
    },
    {
      name: 'Maize Armyworm Whorl',
      crop: 'Maize',
      image: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=600&q=80',
      notes: 'Ragged holes in leaf whorl with sawdust frass inside funnel.',
    },
    {
      name: 'Tomato Blight Fruit',
      crop: 'Tomato',
      image: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=600&q=80',
      notes: 'Dark sunken leathery spots on green tomatoes.',
    },
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleScan = async () => {
    setIsScanning(true);
    try {
      const res = await api.scanDisease(selectedCrop, previewImage || undefined, userNotes);
      if (res.scan) {
        setLatestScan(res.scan);
      }
    } catch (err) {
      console.error('Scan error:', err);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-850 to-green-950 rounded-3xl p-6 sm:p-8 border border-emerald-700/60 shadow-xl text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-emerald-950 font-bold shadow-lg">
              <Scan className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold font-display">
                AI Crop Health & Disease Scanner
              </h1>
              <p className="text-xs sm:text-sm text-emerald-200/90">
                Upload or capture plant photos to detect disease, pests, or nutrient deficiencies instantly.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Input Form & Upload */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-5 shadow-lg space-y-4">
            <h3 className="font-bold text-white text-sm flex items-center space-x-2 font-display">
              <Upload className="w-4 h-4 text-amber-400" />
              <span>1. Select Crop & Image</span>
            </h3>

            {/* Crop Selector */}
            <div>
              <label className="block text-xs font-semibold text-emerald-300 mb-1">
                Target Crop:
              </label>
              <select
                value={selectedCrop}
                onChange={(e) => setSelectedCrop(e.target.value)}
                className="w-full bg-emerald-900/50 border border-emerald-700 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                {['Cassava', 'Maize', 'Tomato', 'Rice', 'Yam', 'Cowpea', 'Soybeans'].map((crop) => (
                  <option key={crop} value={crop}>
                    {crop}
                  </option>
                ))}
              </select>
            </div>

            {/* Photo Upload Area */}
            <div className="border-2 border-dashed border-emerald-700/80 hover:border-amber-500 rounded-2xl p-4 text-center transition-colors bg-emerald-900/30 relative">
              {previewImage ? (
                <div className="space-y-2">
                  <img
                    src={previewImage}
                    alt="Uploaded leaf"
                    className="w-full h-40 object-cover rounded-xl border border-emerald-700"
                  />
                  <button
                    onClick={() => setPreviewImage(null)}
                    className="text-[11px] text-red-400 hover:underline font-medium"
                  >
                    Remove / Choose another photo
                  </button>
                </div>
              ) : (
                <label className="cursor-pointer block py-4">
                  <Camera className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                  <span className="text-xs font-semibold text-emerald-200 block">
                    Click or Drag Crop Photo
                  </span>
                  <span className="text-[10px] text-emerald-400 block mt-1">
                    Supports JPG, PNG (Leaf, Stem or Fruit)
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {/* Sample Preset Buttons */}
            <div>
              <span className="text-[11px] text-emerald-400 font-semibold block mb-2">
                Or Use Sample Leaf Presets:
              </span>
              <div className="space-y-2">
                {samplePresets.map((preset, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedCrop(preset.crop);
                      setPreviewImage(preset.image);
                      setUserNotes(preset.notes);
                    }}
                    className="w-full text-left p-2 rounded-xl bg-emerald-900/40 hover:bg-emerald-800/60 border border-emerald-700/50 flex items-center space-x-3 transition-colors"
                  >
                    <img
                      src={preset.image}
                      alt={preset.name}
                      className="w-10 h-10 object-cover rounded-lg shrink-0"
                    />
                    <div>
                      <div className="text-xs font-bold text-white">{preset.name}</div>
                      <div className="text-[10px] text-emerald-300 truncate max-w-[170px]">
                        {preset.notes}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* User Notes */}
            <div>
              <label className="block text-xs font-semibold text-emerald-300 mb-1">
                Visual Observations (Optional):
              </label>
              <textarea
                rows={2}
                value={userNotes}
                onChange={(e) => setUserNotes(e.target.value)}
                placeholder="e.g. Lower leaves turning yellow with dark spots after rain..."
                className="w-full bg-emerald-900/50 border border-emerald-700 rounded-xl p-2.5 text-xs text-white placeholder-emerald-500 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
              />
            </div>

            {/* Action Trigger */}
            <button
              onClick={handleScan}
              disabled={isScanning}
              className="w-full bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold py-3 rounded-2xl text-xs sm:text-sm transition-all shadow-md flex items-center justify-center space-x-2"
            >
              {isScanning ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-emerald-950" />
                  <span>Scanning Crop Health...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-emerald-950" />
                  <span>Run AI Diagnostic Scan</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Diagnostic Results */}
        <div className="lg:col-span-2 space-y-6">
          {latestScan ? (
            <div className="bg-emerald-950/90 border border-emerald-800 rounded-3xl p-6 shadow-xl space-y-6">
              {/* Top Diagnosis Result */}
              <div className="bg-gradient-to-br from-emerald-900 to-emerald-950 border border-emerald-700/80 rounded-2xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex items-center space-x-2">
                    <span className="bg-amber-500 text-emerald-950 font-bold text-[10px] uppercase px-2.5 py-0.5 rounded-md">
                      AI Diagnosis Result
                    </span>
                    <span className="text-xs text-emerald-300">{latestScan.cropName}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    {latestScan.verifiedByAgronomist && (
                      <span className="bg-emerald-900 text-emerald-200 border border-emerald-500 px-2.5 py-0.5 rounded-full text-[11px] font-bold flex items-center space-x-1">
                        <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Agronomist Verified</span>
                      </span>
                    )}

                    <span className="bg-emerald-900 text-amber-300 border border-amber-500/50 px-2.5 py-0.5 rounded-full text-[11px] font-bold">
                      {latestScan.confidencePercent}% Confidence
                    </span>
                  </div>
                </div>

                <h2 className="text-xl sm:text-2xl font-extrabold text-white font-display">
                  {latestScan.diagnosis}
                </h2>

                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-emerald-200">
                  <span className="bg-emerald-900/80 px-3 py-1 rounded-lg border border-emerald-700">
                    Type: <strong className="text-amber-300">{latestScan.conditionType}</strong>
                  </span>
                  <span className="bg-emerald-900/80 px-3 py-1 rounded-lg border border-emerald-700">
                    Severity: <strong className="text-red-400">{latestScan.severity}</strong>
                  </span>
                </div>
              </div>

              {/* Symptoms Observed */}
              <div className="bg-emerald-900/30 border border-emerald-850 rounded-2xl p-4 space-y-2">
                <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <span>Symptoms Detected</span>
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-emerald-100">
                  {latestScan.symptoms.map((symptom, idx) => (
                    <li key={idx} className="flex items-start space-x-2 bg-emerald-950/60 p-2 rounded-xl border border-emerald-900">
                      <span className="text-amber-400 font-bold">•</span>
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recommended Immediate Actions */}
              <div className="bg-emerald-900/30 border border-emerald-850 rounded-2xl p-4 space-y-2">
                <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Recommended Action Steps</span>
                </h4>
                <div className="space-y-2 text-xs sm:text-sm text-emerald-100">
                  {latestScan.recommendedAction.map((action, idx) => (
                    <div key={idx} className="bg-emerald-950/80 p-3 rounded-xl border border-emerald-800 flex items-start space-x-2.5">
                      <span className="bg-emerald-800 text-amber-300 font-bold text-[11px] w-5 h-5 rounded-full flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span>{action}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Treatment Options: Organic vs Chemical */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-emerald-900/20 border border-emerald-800 rounded-2xl p-4 space-y-2">
                  <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center space-x-1.5">
                    <Sprout className="w-4 h-4 text-emerald-400" />
                    <span>Organic Treatment</span>
                  </h4>
                  <ul className="space-y-1.5 text-xs text-emerald-200">
                    {latestScan.organicTreatment.map((item, idx) => (
                      <li key={idx} className="flex items-start space-x-1.5">
                        <span className="text-emerald-400 font-bold">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-emerald-900/20 border border-emerald-800 rounded-2xl p-4 space-y-2">
                  <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center space-x-1.5">
                    <Shield className="w-4 h-4 text-amber-400" />
                    <span>Chemical Treatment</span>
                  </h4>
                  <ul className="space-y-1.5 text-xs text-emerald-200">
                    {latestScan.chemicalTreatment.map((item, idx) => (
                      <li key={idx} className="flex items-start space-x-1.5">
                        <span className="text-amber-400 font-bold">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Prevention Advice */}
              <div className="bg-emerald-900/20 border border-emerald-800 rounded-2xl p-4 space-y-2">
                <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
                  Long-Term Field Prevention
                </h4>
                <ul className="space-y-1 text-xs text-emerald-200">
                  {latestScan.preventionAdvice.map((prev, idx) => (
                    <li key={idx}>• {prev}</li>
                  ))}
                </ul>
              </div>

              {/* Disclaimer */}
              <p className="text-[11px] text-emerald-400/80 italic text-center">
                Note: AI diagnosis is a decision-support aid. Never claim 100% certainty. Consult your local extension officer before applying heavy chemical controls.
              </p>
            </div>
          ) : (
            <div className="bg-emerald-950/60 border border-emerald-800/80 rounded-3xl p-12 text-center text-emerald-300">
              <Scan className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
              <p className="font-bold text-white text-base">No Disease Scan Run Yet</p>
              <p className="text-xs text-emerald-400 mt-1">
                Upload a plant photo on the left or select a preset to analyze crop health.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
