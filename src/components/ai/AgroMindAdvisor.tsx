import React, { useState } from 'react';
import {
  Bot,
  Send,
  Sparkles,
  ShieldAlert,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Volume2,
  VolumeX,
  RotateCcw,
  Languages,
  BookOpen,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useFarm } from '../../context/FarmContext';
import { api } from '../../services/api';
import { AIRecommendationFormat } from '../../types';

export const AgroMindAdvisor: React.FC = () => {
  const { language } = useAuth();
  const { activeFarm, fields, weather } = useFarm();

  const [inputQuery, setInputQuery] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [recommendations, setRecommendations] = useState<AIRecommendationFormat[]>([
    {
      id: 'rec-001',
      query: 'Should I apply top-dressing Urea fertilizer on my Maize field today?',
      recommendation:
        'Postpone Urea fertilizer application by 24 to 48 hours until forecasted downpours subside.',
      why: '82% rainfall probability with 28.5mm rain expected today. Unabsorbed surface nitrogen will be washed away into field drainage, causing monetary loss and potential water eutrophication.',
      whatToDo: [
        '1. Keep urea fertilizer bags dry and sealed in farm store.',
        '2. Inspect drainage channels in North Block Maize field to prevent standing puddle water.',
        '3. Apply top-dressing Urea (100kg/ha) via side-banding 24 hours after heavy rain ceases.',
      ],
      timing: 'Delay for 24-48 Hours',
      risk: 'Medium',
      confidence: 'High',
      dataConsidered: [
        'Local Weather Radar (Abuja FCT)',
        'Rain Probability 82%',
        'Maize Stage: Tasseling / Grain Filling',
        'Last Application: NPK 15:15:15 at planting',
      ],
      importantNote:
        'Always verify soil moisture level before entering field with heavy machinery.',
      createdAt: 'Today, 09:15 AM',
      category: 'Fertilizer',
    },
  ]);

  const [isTtsActive, setIsTtsActive] = useState(false);

  const handleSend = async () => {
    if (!inputQuery.trim() || isGenerating) return;

    const userPrompt = inputQuery.trim();
    setInputQuery('');
    setIsGenerating(true);

    try {
      const res = await api.askAdvisor(userPrompt, language, {
        name: activeFarm.name,
        location: activeFarm.location,
        activeFields: fields.map((f) => `${f.name} (${f.crop}, Stage: ${f.currentStage})`).join('; '),
        weather: `${weather.temperatureC}°C, ${weather.condition}, Humidity ${weather.humidityPercent}%, Rain Chance ${weather.rainProbabilityPercent}%`,
      });

      if (res.recommendation) {
        setRecommendations((prev) => [res.recommendation, ...prev]);
      }
    } catch (err) {
      console.error('Advisor error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const sampleQuestions = [
    'Should I apply fertilizer to my Maize today?',
    'How do I treat Cassava bacterial blight in humid weather?',
    'When is the best harvesting window for FARO 44 Rice?',
    'How can I lower irrigation pump costs during drought?',
  ];

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      if (isTtsActive) {
        window.speechSynthesis.cancel();
        setIsTtsActive(false);
      } else {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.onend = () => setIsTtsActive(false);
        setIsTtsActive(true);
        window.speechSynthesis.speak(utterance);
      }
    }
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-850 to-green-950 rounded-3xl p-6 sm:p-8 border border-emerald-700/60 shadow-xl text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-emerald-950 font-bold shadow-lg">
              <Bot className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold font-display">
                AgroMind AI Agricultural Advisor
              </h1>
              <p className="text-xs sm:text-sm text-emerald-200/90">
                Contextual decision support backed by live farm data, weather, soil & agronomic science.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 bg-emerald-950/80 px-3 py-1.5 rounded-full border border-emerald-700/60 text-xs text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>Farm Context Injected ({fields.length} Fields)</span>
          </div>
        </div>
      </div>

      {/* Query Input Box */}
      <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-4 sm:p-6 shadow-lg space-y-4">
        <div className="relative">
          <textarea
            rows={3}
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask AgroMind AI anything about your farm, crops, fertilizer, disease, weather or market strategy..."
            className="w-full bg-emerald-900/40 border border-emerald-700/80 rounded-2xl p-4 text-sm text-white placeholder-emerald-400 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
          />

          <div className="flex items-center justify-between mt-3 pt-2 border-t border-emerald-900">
            <div className="flex items-center space-x-2 text-xs text-emerald-400">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Powered by Gemini 3.6 Agricultural Intelligence</span>
            </div>

            <button
              onClick={handleSend}
              disabled={!inputQuery.trim() || isGenerating}
              className="bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-emerald-950 font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm transition-all shadow-md flex items-center space-x-2"
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-emerald-950 border-t-transparent rounded-full animate-spin" />
                  <span>Analyzing Farm Context...</span>
                </>
              ) : (
                <>
                  <span>Get Recommendation</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Quick Question Chips */}
        <div className="space-y-2">
          <span className="text-[11px] font-semibold text-emerald-400">
            Suggested Agronomic Queries:
          </span>
          <div className="flex flex-wrap gap-2">
            {sampleQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => setInputQuery(q)}
                className="bg-emerald-900/60 hover:bg-emerald-800 text-emerald-200 text-xs px-3 py-1.5 rounded-full border border-emerald-700/60 transition-colors text-left"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Recommendations Feed */}
      <div className="space-y-6">
        <h2 className="text-lg font-bold text-white flex items-center space-x-2 font-display">
          <BookOpen className="w-5 h-5 text-amber-400" />
          <span>Agricultural Recommendations ({recommendations.length})</span>
        </h2>

        {recommendations.map((rec) => (
          <div
            key={rec.id}
            className="bg-emerald-950/90 border border-emerald-800 rounded-3xl p-6 shadow-xl space-y-5"
          >
            {/* Header / Query */}
            {rec.query && (
              <div className="bg-emerald-900/40 p-3.5 rounded-2xl border border-emerald-800 text-xs text-emerald-200">
                <span className="font-bold text-amber-300">Farmer Question: </span>
                <span>"{rec.query}"</span>
              </div>
            )}

            {/* Core Recommendation Card */}
            <div className="bg-emerald-900/50 border border-emerald-700/80 rounded-2xl p-5 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center space-x-2">
                  <span className="bg-amber-500 text-emerald-950 font-bold text-[10px] uppercase px-2.5 py-0.5 rounded-md">
                    Recommendation
                  </span>
                  <span className="text-xs text-emerald-300/80 font-medium">{rec.createdAt}</span>
                </div>

                <button
                  onClick={() =>
                    speakText(
                      `Recommendation: ${rec.recommendation}. Why: ${rec.why}. Action steps: ${rec.whatToDo.join(
                        ', '
                      )}`
                    )
                  }
                  className="p-1.5 text-emerald-300 hover:text-amber-300 hover:bg-emerald-800 rounded-lg transition-colors"
                  title="Read aloud"
                >
                  {isTtsActive ? <VolumeX className="w-4 h-4 text-amber-400" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>

              <h3 className="text-base sm:text-lg font-extrabold text-white font-display leading-snug">
                {rec.recommendation}
              </h3>
            </div>

            {/* Reasoning & Action Steps */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Why This Matters */}
              <div className="bg-emerald-900/30 border border-emerald-850 rounded-2xl p-4 space-y-2">
                <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center space-x-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <span>Why This Matters</span>
                </span>
                <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                  {rec.why}
                </p>
              </div>

              {/* What To Do (Action Steps) */}
              <div className="bg-emerald-900/30 border border-emerald-850 rounded-2xl p-4 space-y-2">
                <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>What To Do</span>
                </span>
                <ul className="space-y-1.5 text-xs sm:text-sm text-emerald-100">
                  {rec.whatToDo.map((step, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="text-amber-400 font-bold">•</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Badges: Timing, Risk, Confidence */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-emerald-900/40 border border-emerald-800 rounded-xl p-3 flex items-center space-x-3">
                <Clock className="w-5 h-5 text-amber-400 shrink-0" />
                <div>
                  <div className="text-[10px] text-emerald-400 uppercase font-semibold">Timing Window</div>
                  <div className="text-xs font-bold text-white">{rec.timing}</div>
                </div>
              </div>

              <div className="bg-emerald-900/40 border border-emerald-800 rounded-xl p-3 flex items-center space-x-3">
                <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0" />
                <div>
                  <div className="text-[10px] text-emerald-400 uppercase font-semibold">Risk Level</div>
                  <div className="text-xs font-bold text-amber-300">{rec.risk} Risk</div>
                </div>
              </div>

              <div className="bg-emerald-900/40 border border-emerald-800 rounded-xl p-3 flex items-center space-x-3">
                <Sparkles className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <div className="text-[10px] text-emerald-400 uppercase font-semibold">AI Confidence</div>
                  <div className="text-xs font-bold text-emerald-200">{rec.confidence} Confidence</div>
                </div>
              </div>
            </div>

            {/* Data Considered */}
            <div className="bg-emerald-950/60 p-3 rounded-xl border border-emerald-850 text-xs space-y-1">
              <span className="font-semibold text-emerald-400">Data Sources Considered: </span>
              <span className="text-emerald-200">{rec.dataConsidered.join(' • ')}</span>
            </div>

            {/* Important Note */}
            <p className="text-[11px] text-amber-300/80 italic border-l-2 border-amber-500 pl-3">
              {rec.importantNote}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
