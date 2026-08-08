import React, { useState } from 'react';
import { BookOpen, Search, Sprout, Tag, FileText, ChevronRight } from 'lucide-react';
import { KNOWLEDGE_ARTICLES } from '../../data/knowledgeBase';

export const KnowledgeBase: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState(KNOWLEDGE_ARTICLES[0] || null);

  const categories = ['All', 'Crops', 'Pest Control', 'Fertilizer & Soil', 'Irrigation'];

  const filteredArticles = KNOWLEDGE_ARTICLES.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-850 to-green-950 rounded-3xl p-6 sm:p-8 border border-emerald-700/60 shadow-xl text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-emerald-950 font-bold shadow-lg">
              <BookOpen className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold font-display">
                Agricultural Extension Knowledge Base
              </h1>
              <p className="text-xs sm:text-sm text-emerald-200/90">
                Peer-reviewed agronomic guides for Nigerian smallholders & extension workers.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-5 shadow-lg space-y-4">
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search extension guides (e.g. Maize Fall Armyworm, Cassava Blight, NPK calculation)..."
            className="w-full bg-emerald-900/40 border border-emerald-700 rounded-2xl py-3 pl-10 pr-4 text-xs sm:text-sm text-white placeholder-emerald-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <Search className="w-4 h-4 text-emerald-400 absolute left-3.5 top-3.5" />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-emerald-950 font-bold shadow'
                  : 'bg-emerald-900/60 text-emerald-200 border border-emerald-700/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid & Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left List */}
        <div className="lg:col-span-1 space-y-3">
          {filteredArticles.map((article) => (
            <div
              key={article.id}
              onClick={() => setActiveArticle(article)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                activeArticle?.id === article.id
                  ? 'bg-emerald-900/90 border-amber-500 shadow-lg'
                  : 'bg-emerald-950/60 border-emerald-800 hover:bg-emerald-900/40'
              }`}
            >
              <span className="text-[10px] font-bold text-amber-400 uppercase">{article.category}</span>
              <h4 className="font-bold text-xs text-white mt-1 leading-snug">{article.title}</h4>
              <p className="text-[11px] text-emerald-300 line-clamp-2 mt-1">{article.summary}</p>
            </div>
          ))}
        </div>

        {/* Right Reader */}
        <div className="lg:col-span-2">
          {activeArticle ? (
            <div className="bg-emerald-950/90 border border-emerald-800 rounded-3xl p-6 shadow-xl space-y-4">
              <span className="text-xs font-bold text-amber-400 uppercase bg-amber-950 px-3 py-1 rounded-full border border-amber-800">
                {activeArticle.category}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white font-display">
                {activeArticle.title}
              </h2>

              <p className="text-xs text-emerald-200/90 italic border-l-2 border-emerald-500 pl-3">
                {activeArticle.summary}
              </p>

              <div className="prose prose-invert max-w-none text-xs sm:text-sm text-emerald-100 whitespace-pre-line leading-relaxed border-t border-emerald-850 pt-4">
                {activeArticle.content}
              </div>
            </div>
          ) : (
            <div className="bg-emerald-950/60 border border-emerald-800 rounded-3xl p-12 text-center text-emerald-400">
              Select an agronomic guide from the list to read.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
