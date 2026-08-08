import React from 'react';
import {
  LayoutDashboard,
  Bot,
  Scan,
  CloudSun,
  MapPin,
  Satellite,
  FlaskConical,
  Droplets,
  TrendingUp,
  DollarSign,
  CheckSquare,
  Bell,
  BookOpen,
  FileText,
  UserCheck,
  Users,
  Settings,
  Home,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { t } from '../../utils/i18n';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  isOpenMobile,
  onCloseMobile,
}) => {
  const { role, language } = useAuth();

  const mainNavItems = [
    { id: 'dashboard', label: t('dashboard', language), icon: LayoutDashboard },
    { id: 'advisor', label: t('advisor', language), icon: Bot, badge: 'AI' },
    { id: 'disease', label: t('diseaseScanner', language), icon: Scan, badge: 'Scan' },
    { id: 'weather', label: t('weather', language), icon: CloudSun },
    { id: 'fields', label: t('fields', language), icon: MapPin },
    { id: 'satellite', label: t('satellite', language), icon: Satellite },
    { id: 'soil', label: t('soil', language), icon: FlaskConical },
    { id: 'irrigation', label: t('irrigation', language), icon: Droplets },
    { id: 'market', label: t('market', language), icon: TrendingUp },
    { id: 'finance', label: t('finance', language), icon: DollarSign },
    { id: 'tasks', label: t('tasks', language), icon: CheckSquare },
    { id: 'alerts', label: t('alerts', language), icon: Bell },
    { id: 'knowledge', label: t('knowledge', language), icon: BookOpen },
    { id: 'reports', label: t('reports', language), icon: FileText },
  ];

  const roleNavItems = [
    { id: 'agronomist', label: t('agronomistView', language), icon: UserCheck, roles: ['agronomist', 'admin'] },
    { id: 'cooperative', label: t('cooperativeView', language), icon: Users, roles: ['cooperative', 'admin'] },
    { id: 'admin', label: t('admin', language), icon: Settings, roles: ['admin'] },
  ];

  const handleSelect = (id: string) => {
    setActiveTab(id);
    onCloseMobile();
  };

  const navContent = (
    <div className="flex flex-col h-full bg-[#1B4332] text-white border-r border-[#2D6A4F] w-64">
      {/* Mobile Header Close */}
      <div className="flex items-center justify-between p-4 border-b border-[#2D6A4F] lg:hidden">
        <span className="font-extrabold text-lg text-white font-display">AgroMind Navigation</span>
        <button onClick={onCloseMobile} className="p-1.5 text-emerald-200 hover:bg-[#2D6A4F] rounded-lg">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {/* Main Intelligence Features */}
        <div>
          <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-emerald-300/80">
            Farm Intelligence
          </div>
          <nav className="space-y-1">
            {mainNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-[#2D6A4F] text-white shadow-sm font-semibold'
                      : 'text-white/80 hover:bg-[#2D6A4F]/60 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-emerald-300/70'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase ${
                        isActive
                          ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-400/40'
                          : 'bg-[#122c21] text-emerald-300 border border-[#2D6A4F]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Specialized Account Consoles */}
        {roleNavItems.some((r) => r.roles.includes(role)) && (
          <div className="pt-2 border-t border-[#2D6A4F]">
            <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-amber-300/90">
              Specialized Views
            </div>
            <nav className="space-y-1">
              {roleNavItems
                .filter((item) => item.roles.includes(role))
                .map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelect(item.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                        isActive
                          ? 'bg-[#2D6A4F] text-amber-300 font-bold shadow-sm'
                          : 'text-white/80 hover:bg-[#2D6A4F]/60'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-amber-300/70'}`} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
            </nav>
          </div>
        )}

        {/* External Landing Page View Link */}
        <div className="pt-2 border-t border-[#2D6A4F]">
          <button
            onClick={() => handleSelect('landing')}
            className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-xs font-medium text-emerald-200/80 hover:bg-[#2D6A4F]/60 transition-all ${
              activeTab === 'landing' ? 'bg-[#2D6A4F] text-white font-bold' : ''
            }`}
          >
            <Home className="w-4 h-4 text-emerald-300" />
            <span>Product Landing Page</span>
          </button>
        </div>
      </div>

      {/* Footer Info */}
      <div className="p-4 border-t border-[#2D6A4F] bg-[#122c21]">
        <div className="flex items-center gap-3 rounded-lg bg-[#2D6A4F]/40 p-2.5">
          <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-xs text-white">
            MI
          </div>
          <div className="flex flex-col text-left">
            <span className="text-xs font-semibold text-white">Musa Ibrahim</span>
            <span className="text-[10px] text-emerald-200/70">Commercial Farmer</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block shrink-0 sticky top-16 h-[calc(100vh-4rem)] z-20">
        {navContent}
      </aside>

      {/* Mobile Drawer */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onCloseMobile} />
          <div className="relative z-10 w-64 max-w-full h-full shadow-2xl">{navContent}</div>
        </div>
      )}
    </>
  );
};
