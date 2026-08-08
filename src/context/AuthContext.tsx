import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role, Language } from '../types';
import { api } from '../services/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  role: Role;
  language: Language;
  authLoading: boolean;
  login: (email: string, password?: string, role?: Role) => Promise<void>;
  signup: (userData: {
    name: string;
    email: string;
    password?: string;
    role?: Role;
    location?: string;
    language?: Language;
    farmName?: string;
    sizeHectares?: number;
    mainCrops?: string[];
  }) => Promise<void>;
  switchRole: (role: Role) => void;
  switchLanguage: (lang: Language) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('agromind_token'));
  const [role, setRole] = useState<Role>('farmer');
  const [language, setLanguage] = useState<Language>('en');
  const [authLoading, setAuthLoading] = useState<boolean>(true);

  // Check auth session on boot from backend
  useEffect(() => {
    const checkAuthSession = async () => {
      const storedToken = localStorage.getItem('agromind_token');
      if (!storedToken) {
        setAuthLoading(false);
        return;
      }

      try {
        const data = await api.getCurrentUser();
        if (data && data.user) {
          setUser(data.user);
          setRole(data.user.role || 'farmer');
          setLanguage(data.user.language || 'en');
        }
      } catch (err) {
        console.warn('Failed to verify existing session with backend:', err);
        // Clear invalid token
        localStorage.removeItem('agromind_token');
        localStorage.removeItem('agromind_user_id');
        setToken(null);
        setUser(null);
      } finally {
        setAuthLoading(false);
      }
    };

    checkAuthSession();
  }, []);

  const login = async (email: string, password?: string, targetRole?: Role) => {
    setAuthLoading(true);
    try {
      const res = await api.login(email, password, targetRole);
      setUser(res.user);
      setToken(res.token);
      setRole(res.user.role);
      setLanguage(res.user.language || 'en');

      localStorage.setItem('agromind_token', res.token);
      localStorage.setItem('agromind_user_id', res.user.id);
    } finally {
      setAuthLoading(false);
    }
  };

  const signup = async (userData: {
    name: string;
    email: string;
    password?: string;
    role?: Role;
    location?: string;
    language?: Language;
    farmName?: string;
    sizeHectares?: number;
    mainCrops?: string[];
  }) => {
    setAuthLoading(true);
    try {
      const res = await api.signup(userData);
      setUser(res.user);
      setToken(res.token);
      setRole(res.user.role);
      setLanguage(res.user.language || 'en');

      localStorage.setItem('agromind_token', res.token);
      localStorage.setItem('agromind_user_id', res.user.id);
    } finally {
      setAuthLoading(false);
    }
  };

  const switchRole = (newRole: Role) => {
    setRole(newRole);
    if (user) {
      setUser({ ...user, role: newRole });
    }
  };

  const switchLanguage = (newLang: Language) => {
    setLanguage(newLang);
    if (user) {
      setUser({ ...user, language: newLang });
    }
  };

  const logout = () => {
    localStorage.removeItem('agromind_token');
    localStorage.removeItem('agromind_user_id');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        role,
        language,
        authLoading,
        login,
        signup,
        switchRole,
        switchLanguage,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

