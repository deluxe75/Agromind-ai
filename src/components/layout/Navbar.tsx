import React, { useState } from 'react';
import {
  Sprout,
  Bell,
  Globe,
  UserCheck,
  ChevronDown,
  MapPin,
  Sparkles,
  ShieldAlert,
  Search,
  Menu,
  X,
  LogOut,
  User as UserIcon,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useFarm } from '../../context/FarmContext';
import { Language, Role } from '../../types';
import { t } from '../../utils/i18n';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenMobileMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenMobileMenu,
}) => {
  const { user, role, language, switchRole, switchLanguage, logout } = useAuth();
  const { activeFarm, alerts, markAlertRead } = useFarm();
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showAlertMenu, setShowAlertMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const unreadAlerts = alerts.filter((a) => !a.read);

  const roleLabels: Record<Role, string> = {
    farmer: 'Farmer Profile',
    agronomist: 'Agronomist Officer',
    cooperative: 'Cooperative Union',
    admin: 'System Admin',
  };

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'en', label: 'English', flag: '🇳🇬' },
    { code: 'ha', label: 'Hausa', flag: '🇳🇬' },
    { code: 'yo', label: 'Yorùbá', flag: '🇳🇬' },
    { code: 'ig', label: 'Igbo', flag: '🇳🇬' },
    { code: 'pcm', label: 'Pidgin', flag: '🇳🇬' },
  ] as any;

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200 text-[#1A1C1E] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left branding & Mobile Trigger */}
          <div className="flex items-center space-x-3">
            <button
              onClick={onOpenMobileMenu}
              className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 focus:outline-none"
            >
              <Menu className="w-6 h-6" />
            </button>

            <div
              onClick={() => setActiveTab('dashboard')}
              className="flex items-center space-x-3 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#2D6A4F] flex items-center justify-center text-emerald-400 shadow-sm group-hover:scale-105 transition-transform">
                <Sprout className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center space-x-1.5">
                  <span className="font-bold text-xl tracking-tight text-[#1A1C1E] font-display">
                    AgroMind
                  </span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded border border-emerald-200">
                    AI
                  </span>
                </div>
                <p className="text-[10px] text-gray-500 hidden sm:block font-medium">
                  Farm Intelligence & Decision Support
                </p>
              </div>
            </div>

            {/* Farm Location Badge */}
            <div className="hidden md:flex items-center space-x-2 border-l border-gray-200 pl-4 ml-2">
              <div className="text-left">
                <p className="text-xs font-bold text-[#1A1C1E]">{activeFarm?.name || 'Abuja Main Farm'}</p>
                <p className="text-[10px] text-gray-500 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-emerald-600" />
                  <span>{activeFarm?.location || 'Abuja, Nigeria'}</span>
                  <span className="ml-1 rounded bg-emerald-100 px-1.5 py-0.2 text-[9px] font-bold text-emerald-700">
                    ACTIVE
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Center Quick AI Trigger */}
          <div className="hidden md:flex items-center flex-1 max-w-xs mx-4">
            <button
              onClick={() => setActiveTab('advisor')}
              className="w-full flex items-center justify-between bg-gray-50 hover:bg-emerald-50/60 border border-gray-200 rounded-lg px-3.5 py-2 text-xs text-gray-700 transition-colors group"
            >
              <span className="flex items-center space-x-2 truncate">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600 group-hover:rotate-12 transition-transform" />
                <span className="font-medium">{t('askQuestion', language)}</span>
              </span>
              <kbd className="hidden lg:inline-block bg-white px-1.5 py-0.5 rounded text-[10px] text-gray-500 border border-gray-200 shadow-2xs">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Weather Quick Widget */}
            <div className="hidden lg:flex items-center gap-2 border-r border-gray-200 pr-4">
              <div className="text-right">
                <p className="text-xs font-bold text-gray-900">29°C</p>
                <p className="text-[10px] text-gray-500">Abuja, Nigeria</p>
              </div>
              <span className="text-xl">☀️</span>
            </div>

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowLangMenu(!showLangMenu);
                  setShowRoleMenu(false);
                  setShowAlertMenu(false);
                }}
                className="flex items-center space-x-1.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs text-gray-700 transition-colors font-medium"
              >
                <Globe className="w-3.5 h-3.5 text-emerald-600" />
                <span className="uppercase font-bold tracking-wider text-xs">{language}</span>
                <ChevronDown className="w-3 h-3 text-gray-400" />
              </button>

              {showLangMenu && (
                <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-xl shadow-xl py-1.5 z-50 text-xs">
                  <div className="px-3 py-1 text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                    Select Language
                  </div>
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        switchLanguage(l.code);
                        setShowLangMenu(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 flex items-center justify-between hover:bg-gray-50 ${
                        language === l.code ? 'text-emerald-700 font-bold bg-emerald-50' : 'text-gray-700'
                      }`}
                    >
                      <span>{l.label}</span>
                      <span className="text-sm">{l.flag}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Role Switcher */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowRoleMenu(!showRoleMenu);
                  setShowLangMenu(false);
                  setShowAlertMenu(false);
                }}
                className="flex items-center space-x-1.5 bg-[#1B4332] hover:bg-[#2D6A4F] text-white rounded-lg px-3 py-1.5 text-xs font-semibold transition-all shadow-xs"
              >
                <UserCheck className="w-3.5 h-3.5 text-emerald-300" />
                <span className="hidden sm:inline">{roleLabels[role]}</span>
                <ChevronDown className="w-3 h-3 text-emerald-300" />
              </button>

              {showRoleMenu && (
                <div className="absolute right-0 mt-2 w-52 bg-white border border-gray-200 rounded-xl shadow-2xl py-2 z-50 text-xs">
                  <div className="px-3 py-1 text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                    {t('switchRole', language)}
                  </div>
                  {(['farmer', 'agronomist', 'cooperative', 'admin'] as Role[]).map((r) => (
                    <button
                      key={r}
                      onClick={() => {
                        switchRole(r);
                        setShowRoleMenu(false);
                        if (r === 'agronomist') setActiveTab('agronomist');
                        else if (r === 'cooperative') setActiveTab('cooperative');
                        else if (r === 'admin') setActiveTab('admin');
                        else setActiveTab('dashboard');
                      }}
                      className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-gray-50 ${
                        role === r ? 'text-emerald-800 font-bold bg-emerald-50' : 'text-gray-700'
                      }`}
                    >
                      <span>{roleLabels[r]}</span>
                      {role === r && <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowAlertMenu(!showAlertMenu);
                  setShowLangMenu(false);
                  setShowRoleMenu(false);
                }}
                className="relative p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
              >
                <Bell className="w-4 h-4" />
                {unreadAlerts.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white font-bold text-[10px] rounded-full flex items-center justify-center shadow-xs">
                    {unreadAlerts.length}
                  </span>
                )}
              </button>

              {showAlertMenu && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-2xl shadow-2xl p-3 z-50 text-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-gray-100 mb-2">
                    <span className="font-bold text-gray-900 text-sm flex items-center space-x-1.5">
                      <ShieldAlert className="w-4 h-4 text-orange-600" />
                      <span>Farm Alerts ({alerts.length})</span>
                    </span>
                    <button
                      onClick={() => {
                        setActiveTab('alerts');
                        setShowAlertMenu(false);
                      }}
                      className="text-[11px] text-emerald-700 hover:underline font-semibold"
                    >
                      View All
                    </button>
                  </div>

                  <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                    {alerts.slice(0, 4).map((alt) => (
                      <div
                        key={alt.id}
                        onClick={() => {
                          markAlertRead(alt.id);
                          if (alt.actionUrl) {
                            setActiveTab(alt.actionUrl.replace('/', ''));
                            setShowAlertMenu(false);
                          }
                        }}
                        className={`p-2.5 rounded-xl border cursor-pointer transition-all ${
                          !alt.read
                            ? 'bg-emerald-50/60 border-emerald-200 text-gray-900'
                            : 'bg-gray-50 border-gray-200 text-gray-600'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span
                            className={`font-semibold text-[11px] ${
                              alt.type === 'Critical'
                                ? 'text-red-600'
                                : alt.type === 'Warning'
                                ? 'text-orange-600'
                                : 'text-emerald-700'
                            }`}
                          >
                            {alt.title}
                          </span>
                          <span className="text-[9px] text-gray-400">{alt.date.split(' ')[1]}</span>
                        </div>
                        <p className="text-[11px] text-gray-600 line-clamp-2 leading-snug">
                          {alt.message}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Avatar & Menu */}
            <div className="relative pl-1 border-l border-gray-200">
              <button
                onClick={() => {
                  setShowProfileMenu(!showProfileMenu);
                  setShowRoleMenu(false);
                  setShowLangMenu(false);
                  setShowAlertMenu(false);
                }}
                className="flex items-center space-x-2 focus:outline-none group"
              >
                <div className="w-8 h-8 rounded-full bg-[#1B4332] text-white flex items-center justify-center font-bold text-xs shadow-xs border border-emerald-600/30 group-hover:bg-[#2D6A4F] transition-colors">
                  {user?.name?.[0] || 'M'}
                </div>
                <div className="hidden xl:block text-left">
                  <p className="text-xs font-bold text-gray-900 truncate max-w-[120px]">{user?.name || 'Musa Ibrahim'}</p>
                  <p className="text-[10px] text-gray-500 capitalize">{user?.role || 'Farmer'}</p>
                </div>
                <ChevronDown className="w-3 h-3 text-gray-400 hidden xl:block" />
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-2xl shadow-2xl p-3 z-50 text-xs">
                  <div className="flex items-center space-x-3 pb-3 border-b border-gray-100">
                    <div className="w-10 h-10 rounded-full bg-[#1B4332] text-white flex items-center justify-center font-bold text-sm">
                      {user?.name?.[0] || 'M'}
                    </div>
                    <div className="overflow-hidden">
                      <p className="font-bold text-gray-900 truncate text-xs">{user?.name || 'Musa Ibrahim'}</p>
                      <p className="text-[11px] text-gray-500 truncate">{user?.email || 'musa.ibrahim@agromind.ai'}</p>
                      <span className="inline-block mt-1 text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded border border-emerald-200 uppercase">
                        {user?.subscriptionPlan || 'Pro Member'}
                      </span>
                    </div>
                  </div>

                  <div className="py-2 space-y-1 border-b border-gray-100">
                    <div className="px-2 py-1 flex items-center justify-between text-gray-600 text-[11px]">
                      <span>Location:</span>
                      <span className="font-semibold text-gray-900">{user?.location || 'Abuja FCT'}</span>
                    </div>
                    <div className="px-2 py-1 flex items-center justify-between text-gray-600 text-[11px]">
                      <span>Account ID:</span>
                      <span className="font-mono text-gray-500 text-[10px]">{user?.id || 'user-001'}</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => {
                        logout();
                        setShowProfileMenu(false);
                      }}
                      className="w-full flex items-center justify-center space-x-2 bg-red-50 hover:bg-red-100 text-red-700 font-bold py-2 rounded-xl transition-colors text-xs"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
