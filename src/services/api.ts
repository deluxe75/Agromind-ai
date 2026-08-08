import {
  Farm,
  Field,
  WeatherData,
  AIRecommendationFormat,
  DiseaseScanResult,
  MarketPriceItem,
  FarmTask,
  FarmAlert,
  FarmActivity,
  SoilRecord,
  ExpenseRecord,
  RevenueRecord,
  KnowledgeArticle,
  SatelliteIndexData,
  User,
  Role,
  Language,
} from '../types';

async function fetchJson<T>(url: string, options?: RequestInit): Promise<T> {
  const token = localStorage.getItem('agromind_token');
  const userId = localStorage.getItem('agromind_user_id');

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options?.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  if (userId) {
    headers['x-user-id'] = userId;
  }

  const res = await fetch(url, {
    ...options,
    headers,
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || `API Error ${res.status}: ${res.statusText}`);
  }
  return res.json();
}

export const api = {
  // Auth
  login: (email: string, password?: string, role?: Role) =>
    fetchJson<{ user: User; token: string; farm: Farm }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password, role }),
    }),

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
  }) =>
    fetchJson<{ user: User; token: string; farm: Farm }>('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  getCurrentUser: () => fetchJson<{ user: User; farm: Farm }>('/api/auth/me'),

  // Farms
  getFarms: () => fetchJson<{ farms: Farm[] }>('/api/farms'),
  createFarm: (farm: Partial<Farm>) =>
    fetchJson<{ farm: Farm }>('/api/farms', {
      method: 'POST',
      body: JSON.stringify(farm),
    }),

  // Fields
  getFields: () => fetchJson<{ fields: Field[] }>('/api/fields'),
  createField: (field: Partial<Field>) =>
    fetchJson<{ field: Field }>('/api/fields', {
      method: 'POST',
      body: JSON.stringify(field),
    }),

  // Weather
  getWeather: (location?: string) =>
    fetchJson<{ weather: WeatherData }>(`/api/weather${location ? `?location=${encodeURIComponent(location)}` : ''}`),

  // Risk
  getRisk: () => fetchJson<{ risk: any }>('/api/risk'),

  // Market
  getMarkets: () => fetchJson<{ markets: MarketPriceItem[] }>('/api/market'),

  // Tasks
  getTasks: () => fetchJson<{ tasks: FarmTask[] }>('/api/tasks'),
  createTask: (task: Partial<FarmTask>) =>
    fetchJson<{ task: FarmTask }>('/api/tasks', {
      method: 'POST',
      body: JSON.stringify(task),
    }),
  updateTaskStatus: (id: string, status: 'Pending' | 'In Progress' | 'Completed') =>
    fetchJson<{ success: boolean; tasks: FarmTask[] }>(`/api/tasks/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),

  // Alerts & Activities
  getAlerts: () => fetchJson<{ alerts: FarmAlert[] }>('/api/alerts'),
  getActivities: () => fetchJson<{ activities: FarmActivity[] }>('/api/activities'),

  // Soil
  getSoil: () => fetchJson<{ records: SoilRecord[] }>('/api/soil'),
  createSoilRecord: (record: Partial<SoilRecord>) =>
    fetchJson<{ record: SoilRecord }>('/api/soil', {
      method: 'POST',
      body: JSON.stringify(record),
    }),

  // Finance
  getFinance: () =>
    fetchJson<{
      expenses: ExpenseRecord[];
      revenues: RevenueRecord[];
      summary: {
        totalExpensesNaira: number;
        totalRevenuesNaira: number;
        netProfitNaira: number;
        costPerHectareNaira: number;
        roiPercent: number;
      };
    }>('/api/finance'),

  addExpense: (expense: Partial<ExpenseRecord>) =>
    fetchJson<{ expense: ExpenseRecord }>('/api/finance/expense', {
      method: 'POST',
      body: JSON.stringify(expense),
    }),

  addRevenue: (revenue: Partial<RevenueRecord>) =>
    fetchJson<{ revenue: RevenueRecord }>('/api/finance/revenue', {
      method: 'POST',
      body: JSON.stringify(revenue),
    }),

  // Satellite
  getSatellite: () => fetchJson<{ satellite: SatelliteIndexData }>('/api/satellite'),

  // Knowledge
  getKnowledge: (query?: string, category?: string) => {
    const params = new URLSearchParams();
    if (query) params.append('query', query);
    if (category) params.append('category', category);
    return fetchJson<{ articles: KnowledgeArticle[] }>(`/api/knowledge?${params.toString()}`);
  },

  // AI Advisor
  askAdvisor: (query: string, language: Language = 'en', farmContext?: any) =>
    fetchJson<{ recommendation: AIRecommendationFormat }>('/api/ai/advisor', {
      method: 'POST',
      body: JSON.stringify({ query, language, farmContext }),
    }),

  // Disease Scanner
  scanDisease: (cropName: string, imageBase64?: string, userNotes?: string) =>
    fetchJson<{ scan: DiseaseScanResult }>('/api/ai/disease-scan', {
      method: 'POST',
      body: JSON.stringify({ cropName, imageBase64, userNotes }),
    }),

  getDiseaseScans: () => fetchJson<{ scans: DiseaseScanResult[] }>('/api/disease-scans'),
};
