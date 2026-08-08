import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { FarmProvider } from './context/FarmContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { LandingPage } from './components/layout/LandingPage';
import { AuthScreen } from './components/auth/AuthScreen';
import { OverviewDashboard } from './components/dashboard/OverviewDashboard';
import { AgroMindAdvisor } from './components/ai/AgroMindAdvisor';
import { DiseaseScanner } from './components/disease/DiseaseScanner';
import { WeatherIntelligence } from './components/weather/WeatherIntelligence';
import { FieldManager } from './components/fields/FieldManager';
import { SatelliteModule } from './components/satellite/SatelliteModule';
import { SoilIntelligence } from './components/soil/SoilIntelligence';
import { SmartIrrigation } from './components/irrigation/SmartIrrigation';
import { MarketIntelligence } from './components/market/MarketIntelligence';
import { FarmEconomics } from './components/finance/FarmEconomics';
import { TaskManager } from './components/tasks/TaskManager';
import { AlertCenter } from './components/alerts/AlertCenter';
import { KnowledgeBase } from './components/knowledge/KnowledgeBase';
import { ReportGenerator } from './components/reports/ReportGenerator';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AgronomistDashboard } from './components/agronomist/AgronomistDashboard';
import { CooperativeDashboard } from './components/cooperative/CooperativeDashboard';
import { Sprout } from 'lucide-react';

const AppContent: React.FC = () => {
  const { isAuthenticated, authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  // Show loading spinner while checking token on boot
  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex flex-col items-center justify-center p-4">
        <div className="w-12 h-12 rounded-2xl bg-[#1B4332] text-emerald-400 flex items-center justify-center animate-bounce shadow-lg mb-4">
          <Sprout className="w-7 h-7" />
        </div>
        <p className="text-xs font-bold text-gray-700 tracking-wide uppercase">
          Verifying AgroMind Credentials...
        </p>
      </div>
    );
  }

  // Landing page view
  if (activeTab === 'landing') {
    return (
      <LandingPage
        onLaunchApp={() => {
          if (isAuthenticated) {
            setActiveTab('dashboard');
          } else {
            setActiveTab('login');
          }
        }}
      />
    );
  }

  // Require Auth for main app views unless user signs in
  if (!isAuthenticated || activeTab === 'login') {
    return <AuthScreen onSuccess={() => setActiveTab('dashboard')} />;
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <OverviewDashboard setActiveTab={setActiveTab} />;
      case 'advisor':
        return <AgroMindAdvisor />;
      case 'disease':
        return <DiseaseScanner />;
      case 'weather':
        return <WeatherIntelligence />;
      case 'fields':
        return <FieldManager />;
      case 'satellite':
        return <SatelliteModule />;
      case 'soil':
        return <SoilIntelligence />;
      case 'irrigation':
        return <SmartIrrigation />;
      case 'market':
        return <MarketIntelligence />;
      case 'finance':
        return <FarmEconomics />;
      case 'tasks':
        return <TaskManager />;
      case 'alerts':
        return <AlertCenter setActiveTab={setActiveTab} />;
      case 'knowledge':
        return <KnowledgeBase />;
      case 'reports':
        return <ReportGenerator />;
      case 'agronomist':
        return <AgronomistDashboard />;
      case 'cooperative':
        return <CooperativeDashboard />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <OverviewDashboard setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1C1E] flex flex-col font-sans selection:bg-[#2D6A4F] selection:text-white">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenMobileMenu={() => setIsMobileSidebarOpen(true)}
      />

      <div className="flex-1 flex max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isOpenMobile={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        <main className="flex-1 lg:pl-6 overflow-x-hidden">
          {renderTabContent()}
        </main>
      </div>
    </div>
  );
};

export function App() {
  return (
    <AuthProvider>
      <FarmProvider>
        <AppContent />
      </FarmProvider>
    </AuthProvider>
  );
}

export default App;
