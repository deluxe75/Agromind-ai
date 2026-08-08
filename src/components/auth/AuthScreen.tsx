import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useFarm } from '../../context/FarmContext';
import { Role, Language } from '../../types';
import { Sprout, Lock, Mail, User as UserIcon, MapPin, ShieldAlert, ArrowRight, CheckCircle2, Sparkles, Globe, KeyRound, Building2 } from 'lucide-react';

interface AuthScreenProps {
  onSuccess?: () => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onSuccess }) => {
  const { login, signup, authLoading } = useAuth();
  const { refreshData } = useFarm();

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [error, setError] = useState<string | null>(null);

  // Login state
  const [loginEmail, setLoginEmail] = useState<string>('musa.ibrahim@agromind.ai');
  const [loginPassword, setLoginPassword] = useState<string>('password123');
  const [loginRole, setLoginRole] = useState<Role>('farmer');

  // Signup state
  const [signupName, setSignupName] = useState<string>('');
  const [signupEmail, setSignupEmail] = useState<string>('');
  const [signupPassword, setSignupPassword] = useState<string>('');
  const [signupRole, setSignupRole] = useState<Role>('farmer');
  const [signupLocation, setSignupLocation] = useState<string>('Kuje, Abuja FCT');
  const [signupLanguage, setSignupLanguage] = useState<Language>('en');
  const [farmName, setFarmName] = useState<string>('');
  const [farmSize, setFarmSize] = useState<number>(5.0);
  const [selectedCrops, setSelectedCrops] = useState<string[]>(['Maize', 'Cassava']);

  const cropOptions = ['Maize', 'Cassava', 'Tomato', 'Rice', 'Soybean', 'Yam', 'Sorghum', 'Vegetables'];

  const toggleCrop = (crop: string) => {
    if (selectedCrops.includes(crop)) {
      if (selectedCrops.length > 1) {
        setSelectedCrops(selectedCrops.filter((c) => c !== crop));
      }
    } else {
      setSelectedCrops([...selectedCrops, crop]);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!loginEmail) {
      setError('Please enter your email address.');
      return;
    }
    try {
      await login(loginEmail, loginPassword, loginRole);
      await refreshData();
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setError(err.message || 'Failed to authenticate. Please check your credentials.');
    }
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!signupName.trim() || !signupEmail.trim() || !signupPassword) {
      setError('Please complete all required fields (Name, Email, Password).');
      return;
    }

    try {
      await signup({
        name: signupName.trim(),
        email: signupEmail.trim(),
        password: signupPassword,
        role: signupRole,
        location: signupLocation,
        language: signupLanguage,
        farmName: farmName || `${signupName}'s Farm`,
        sizeHectares: farmSize,
        mainCrops: selectedCrops,
      });
      await refreshData();
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again with a different email.');
    }
  };

  const handleDemoLogin = async (demoEmail: string, demoRole: Role) => {
    setError(null);
    setLoginEmail(demoEmail);
    setLoginRole(demoRole);
    try {
      await login(demoEmail, 'password123', demoRole);
      await refreshData();
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setError('Demo login failed: ' + err.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F6F8] flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 grid grid-cols-1 lg:grid-cols-12">
        
        {/* Left Side Branding Banner */}
        <div className="lg:col-span-5 bg-[#1B4332] text-white p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div>
            {/* Logo */}
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#2D6A4F] flex items-center justify-center text-emerald-400 shadow-sm">
                <Sprout className="w-6 h-6" />
              </div>
              <div>
                <span className="font-extrabold text-2xl tracking-tight text-white font-display">
                  AgroMind <span className="text-emerald-400 text-sm font-semibold px-1.5 py-0.5 rounded bg-emerald-900/60 border border-emerald-500/30">AI</span>
                </span>
                <p className="text-[11px] text-emerald-200/80 font-medium">
                  West African Farm Intelligence
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-white font-display mb-3 leading-snug">
              Data-Driven Agricultural Decisions in Real Time
            </h2>
            <p className="text-xs text-emerald-100/80 leading-relaxed mb-6">
              Join thousands of West African smallholders, commercial growers, and agricultural cooperatives using AI weather forecasts, crop health diagnostics, and market pricing.
            </p>

            <div className="space-y-3">
              <div className="flex items-start space-x-3 text-xs text-emerald-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Hyper-Local Weather Intelligence:</strong> Rain risk warnings & soil leaching protection.</span>
              </div>
              <div className="flex items-start space-x-3 text-xs text-emerald-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>AI Disease Scanner:</strong> Identify plant leaf pathogens in seconds.</span>
              </div>
              <div className="flex items-start space-x-3 text-xs text-emerald-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Localized Multilingual AI:</strong> Ask questions in English, Hausa, Yoruba, Igbo, or Pidgin.</span>
              </div>
            </div>
          </div>

          {/* Demo Profiles Card */}
          <div className="mt-8 pt-6 border-t border-[#2D6A4F]">
            <p className="text-[10px] uppercase font-bold text-emerald-300 tracking-wider mb-2">
              ⚡ Quick Demo Sign-In (1-Click Test)
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleDemoLogin('musa.ibrahim@agromind.ai', 'farmer')}
                className="text-left bg-[#2D6A4F]/60 hover:bg-[#2D6A4F] p-2 rounded-lg border border-emerald-400/30 transition-colors"
              >
                <p className="text-xs font-bold text-white truncate">Musa Ibrahim</p>
                <p className="text-[10px] text-emerald-200">Commercial Farmer</p>
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('amina.bello@agromind.ai', 'agronomist')}
                className="text-left bg-[#2D6A4F]/60 hover:bg-[#2D6A4F] p-2 rounded-lg border border-emerald-400/30 transition-colors"
              >
                <p className="text-xs font-bold text-white truncate">Dr. Amina Bello</p>
                <p className="text-[10px] text-emerald-200">Agronomist</p>
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('bamidele.ojo@agromind.ai', 'cooperative')}
                className="text-left bg-[#2D6A4F]/60 hover:bg-[#2D6A4F] p-2 rounded-lg border border-emerald-400/30 transition-colors"
              >
                <p className="text-xs font-bold text-white truncate">Bamidele Ojo</p>
                <p className="text-[10px] text-emerald-200">Cooperative Director</p>
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('admin@agromind.ai', 'admin')}
                className="text-left bg-[#2D6A4F]/60 hover:bg-[#2D6A4F] p-2 rounded-lg border border-emerald-400/30 transition-colors"
              >
                <p className="text-xs font-bold text-white truncate">Admin User</p>
                <p className="text-[10px] text-emerald-200">System Admin</p>
              </button>
            </div>
          </div>

        </div>

        {/* Right Side Form */}
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
          
          {/* Header Switcher */}
          <div className="flex items-center justify-between border-b border-gray-200 pb-4 mb-6">
            <div className="flex space-x-2 bg-gray-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => { setMode('login'); setError(null); }}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                  mode === 'login'
                    ? 'bg-white text-[#1A1C1E] shadow-xs'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => { setMode('signup'); setError(null); }}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                  mode === 'signup'
                    ? 'bg-white text-[#1A1C1E] shadow-xs'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                Create Account
              </button>
            </div>

            <span className="text-xs text-gray-400 font-medium hidden sm:inline">
              {mode === 'login' ? 'Existing Member' : 'New Registration'}
            </span>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-700 flex items-start space-x-2">
              <ShieldAlert className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* SIGN IN FORM */}
          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="e.g. farmer@agromind.ai"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 pl-9 pr-3 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 pl-9 pr-3 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Account Role Console
                </label>
                <select
                  value={loginRole}
                  onChange={(e) => setLoginRole(e.target.value as Role)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 px-3 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white font-medium"
                >
                  <option value="farmer">Commercial Farmer / Smallholder</option>
                  <option value="agronomist">Certified Extension Agronomist</option>
                  <option value="cooperative">Cooperative Union Leader</option>
                  <option value="admin">System Administrator</option>
                </select>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center space-x-2 text-xs text-gray-600 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded text-emerald-600 focus:ring-emerald-500" />
                  <span>Remember this session</span>
                </label>
                <button type="button" className="text-xs text-emerald-700 font-semibold hover:underline">
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-bold py-3 rounded-xl text-xs sm:text-sm transition-all shadow-sm flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {authLoading ? (
                  <span>Authenticating...</span>
                ) : (
                  <>
                    <span>Sign In to Farm Intelligence</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* SIGN UP FORM */}
          {mode === 'signup' && (
            <form onSubmit={handleSignupSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      value={signupName}
                      onChange={(e) => setSignupName(e.target.value)}
                      placeholder="e.g. Musa Ibrahim"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 pl-9 pr-3 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                    <input
                      type="email"
                      required
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      placeholder="musa@agromind.ai"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 pl-9 pr-3 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Password *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                    <input
                      type="password"
                      required
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 pl-9 pr-3 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Account Type
                  </label>
                  <select
                    value={signupRole}
                    onChange={(e) => setSignupRole(e.target.value as Role)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 px-3 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                  >
                    <option value="farmer">Farmer / Grower</option>
                    <option value="agronomist">Agronomist Specialist</option>
                    <option value="cooperative">Cooperative Leader</option>
                    <option value="admin">System Admin</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Farm Location / State
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={signupLocation}
                      onChange={(e) => setSignupLocation(e.target.value)}
                      placeholder="e.g. Kuje, Abuja FCT"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 pl-9 pr-3 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Preferred AI Language
                  </label>
                  <div className="relative">
                    <Globe className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                    <select
                      value={signupLanguage}
                      onChange={(e) => setSignupLanguage(e.target.value as Language)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 pl-9 pr-3 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                    >
                      <option value="en">English</option>
                      <option value="ha">Hausa</option>
                      <option value="yo">Yoruba</option>
                      <option value="ig">Igbo</option>
                      <option value="pcm">Nigerian Pidgin</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Farm Profile Setup */}
              <div className="p-3 bg-emerald-50/60 border border-emerald-200 rounded-xl space-y-2">
                <div className="flex items-center space-x-1.5">
                  <Building2 className="w-4 h-4 text-emerald-700" />
                  <span className="font-bold text-xs text-emerald-900">Farm Setup</span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={farmName}
                    onChange={(e) => setFarmName(e.target.value)}
                    placeholder="Farm Name (e.g. Kuje Green Farm)"
                    className="w-full bg-white border border-gray-200 rounded-lg py-1.5 px-2.5 text-xs text-gray-900"
                  />
                  <div className="flex items-center space-x-1">
                    <input
                      type="number"
                      step="0.5"
                      min="0.5"
                      value={farmSize}
                      onChange={(e) => setFarmSize(parseFloat(e.target.value) || 1)}
                      className="w-full bg-white border border-gray-200 rounded-lg py-1.5 px-2.5 text-xs text-gray-900"
                    />
                    <span className="text-[10px] text-gray-500 font-bold">Hectares</span>
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-bold text-emerald-900 uppercase tracking-wider mb-1">
                    Main Crops Grown:
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {cropOptions.map((crop) => {
                      const isSelected = selectedCrops.includes(crop);
                      return (
                        <button
                          key={crop}
                          type="button"
                          onClick={() => toggleCrop(crop)}
                          className={`text-[10px] px-2 py-0.5 rounded-md font-semibold transition-colors ${
                            isSelected
                              ? 'bg-emerald-700 text-white'
                              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
                          }`}
                        >
                          {crop} {isSelected ? '✓' : '+'}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-bold py-3 rounded-xl text-xs sm:text-sm transition-all shadow-sm flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {authLoading ? (
                  <span>Registering Account...</span>
                ) : (
                  <>
                    <span>Create Free AgroMind Account</span>
                    <Sparkles className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

        </div>
      </div>
    </div>
  );
};
