import React from 'react';
import {
  Sprout,
  Sparkles,
  Scan,
  CloudSun,
  Satellite,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Users,
  Building,
} from 'lucide-react';

export const LandingPage: React.FC<{ onLaunchApp: () => void }> = ({ onLaunchApp }) => {
  return (
    <div className="min-h-screen bg-emerald-950 text-white font-sans selection:bg-amber-500 selection:text-emerald-950">
      {/* Navigation */}
      <nav className="border-b border-emerald-800/60 bg-emerald-950/90 sticky top-0 z-50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-lg">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <span className="font-extrabold text-xl tracking-tight font-display text-white">
              AgroMind <span className="text-amber-400">AI</span>
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={onLaunchApp}
              className="bg-amber-500 hover:bg-amber-400 text-emerald-950 font-extrabold px-5 py-2.5 rounded-2xl shadow-lg transition-transform active:scale-95 text-xs sm:text-sm flex items-center space-x-2"
            >
              <span>Launch Platform</span>
              <ArrowRight className="w-4 h-4 text-emerald-950" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <div className="inline-flex items-center space-x-2 bg-emerald-900/80 border border-emerald-700/80 rounded-full px-4 py-1.5 text-xs font-semibold text-emerald-300">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>AI Agricultural Intelligence for West Africa</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight font-display max-w-4xl mx-auto leading-tight">
            Intelligent Agriculture.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-emerald-400">
              Better Decisions.
            </span>{' '}
            Stronger Harvests.
          </h1>

          <p className="text-base sm:text-xl text-emerald-200/90 max-w-2xl mx-auto font-normal leading-relaxed">
            AgroMind AI combines Gemini 3.6 multimodal intelligence, Sentinel-2 remote sensing, localized weather translation, and Nigerian market spot prices to guide African farmers at every step.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={onLaunchApp}
              className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-emerald-950 font-extrabold px-8 py-4 rounded-2xl shadow-xl transition-all text-sm sm:text-base flex items-center justify-center space-x-2"
            >
              <span>Start Free Farm Diagnosis</span>
              <ArrowRight className="w-5 h-5 text-emerald-950" />
            </button>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-16 bg-emerald-900/30 border-y border-emerald-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display">
              Built for Real Farm Intelligence
            </h2>
            <p className="text-xs sm:text-sm text-emerald-300 max-w-xl mx-auto">
              Not a generic chatbot—a decision platform backed by West African agronomic data.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-white">AgroMind AI Advisor</h3>
              <p className="text-xs text-emerald-300/90 leading-relaxed">
                Structured decision support answering "What should I do next, and why?" with confidence ratings & step-by-step actions.
              </p>
            </div>

            <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Scan className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-white">AI Crop Disease Scanner</h3>
              <p className="text-xs text-emerald-300/90 leading-relaxed">
                Multimodal plant disease detection providing severity, organic treatments, chemical controls, and agronomist verification.
              </p>
            </div>

            <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
                <CloudSun className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-white">Weather & Risk Engine</h3>
              <p className="text-xs text-emerald-300/90 leading-relaxed">
                Translating rainfall forecasts into explicit farm warnings—preventing premature fertilizer leaching & irrigation fuel waste.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-emerald-950 border-t border-emerald-900 text-center text-xs text-emerald-400">
        <p>© 2026 AgroMind AI. Intelligent Agricultural Intelligence Platform for West Africa.</p>
      </footer>
    </div>
  );
};
