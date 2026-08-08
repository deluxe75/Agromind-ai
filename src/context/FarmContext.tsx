import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Farm,
  Field,
  WeatherData,
  MarketPriceItem,
  FarmTask,
  FarmAlert,
  FarmActivity,
  SoilRecord,
  ExpenseRecord,
  RevenueRecord,
  SatelliteIndexData,
  RiskAnalysis,
} from '../types';
import { api } from '../services/api';
import {
  DEMO_FARM,
  DEMO_FIELDS,
  DEMO_WEATHER,
  DEMO_MARKET_PRICES,
  DEMO_TASKS,
  DEMO_ALERTS,
  DEMO_ACTIVITIES,
  DEMO_SOIL_RECORDS,
  DEMO_EXPENSES,
  DEMO_REVENUES,
  DEMO_SATELLITE,
} from '../data/mockData';

interface FarmContextType {
  activeFarm: Farm;
  fields: Field[];
  weather: WeatherData;
  risk: RiskAnalysis;
  markets: MarketPriceItem[];
  tasks: FarmTask[];
  alerts: FarmAlert[];
  activities: FarmActivity[];
  soilRecords: SoilRecord[];
  expenses: ExpenseRecord[];
  revenues: RevenueRecord[];
  satellite: SatelliteIndexData;
  isLoading: boolean;
  refreshData: () => Promise<void>;
  addField: (field: Partial<Field>) => Promise<void>;
  addTask: (task: Partial<FarmTask>) => Promise<void>;
  toggleTaskStatus: (id: string) => Promise<void>;
  addExpense: (exp: Partial<ExpenseRecord>) => Promise<void>;
  addRevenue: (rev: Partial<RevenueRecord>) => Promise<void>;
  markAlertRead: (id: string) => void;
}

const FarmContext = createContext<FarmContextType | undefined>(undefined);

export const FarmProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeFarm, setActiveFarm] = useState<Farm>(DEMO_FARM);
  const [fields, setFields] = useState<Field[]>(DEMO_FIELDS);
  const [weather, setWeather] = useState<WeatherData>(DEMO_WEATHER);
  const [risk, setRisk] = useState<RiskAnalysis>({
    riskScore: 68,
    riskLevel: 'MEDIUM',
    weatherRisks: ['Heavy downpour expected in 24-48 hours.'],
    biologicalRisks: ['Early blight spore risk on flowering tomato.'],
    operationalRisks: ['Weeding delay on Cassava block.'],
    marketRisks: ['Northern tomato price volatility.'],
    topMitigationSteps: ['Delay urea top dressing for 2 days.'],
  });
  const [markets, setMarkets] = useState<MarketPriceItem[]>(DEMO_MARKET_PRICES);
  const [tasks, setTasks] = useState<FarmTask[]>(DEMO_TASKS);
  const [alerts, setAlerts] = useState<FarmAlert[]>(DEMO_ALERTS);
  const [activities, setActivities] = useState<FarmActivity[]>(DEMO_ACTIVITIES);
  const [soilRecords, setSoilRecords] = useState<SoilRecord[]>(DEMO_SOIL_RECORDS);
  const [expenses, setExpenses] = useState<ExpenseRecord[]>(DEMO_EXPENSES);
  const [revenues, setRevenues] = useState<RevenueRecord[]>(DEMO_REVENUES);
  const [satellite, setSatellite] = useState<SatelliteIndexData>(DEMO_SATELLITE);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const refreshData = async () => {
    setIsLoading(true);
    try {
      const [farmsRes, fieldsRes, weatherRes, riskRes, marketRes, tasksRes, alertsRes, financeRes, soilRes] =
        await Promise.allSettled([
          api.getFarms(),
          api.getFields(),
          api.getWeather(),
          api.getRisk(),
          api.getMarkets(),
          api.getTasks(),
          api.getAlerts(),
          api.getFinance(),
          api.getSoil(),
        ]);

      if (farmsRes.status === 'fulfilled' && farmsRes.value.farms?.[0]) {
        setActiveFarm(farmsRes.value.farms[0]);
      }
      if (fieldsRes.status === 'fulfilled' && fieldsRes.value.fields) {
        setFields(fieldsRes.value.fields);
      }
      if (weatherRes.status === 'fulfilled' && weatherRes.value.weather) {
        setWeather(weatherRes.value.weather);
      }
      if (riskRes.status === 'fulfilled' && riskRes.value.risk) {
        setRisk(riskRes.value.risk);
      }
      if (marketRes.status === 'fulfilled' && marketRes.value.markets) {
        setMarkets(marketRes.value.markets);
      }
      if (tasksRes.status === 'fulfilled' && tasksRes.value.tasks) {
        setTasks(tasksRes.value.tasks);
      }
      if (alertsRes.status === 'fulfilled' && alertsRes.value.alerts) {
        setAlerts(alertsRes.value.alerts);
      }
      if (financeRes.status === 'fulfilled' && financeRes.value) {
        setExpenses(financeRes.value.expenses);
        setRevenues(financeRes.value.revenues);
      }
      if (soilRes.status === 'fulfilled' && soilRes.value.records) {
        setSoilRecords(soilRes.value.records);
      }
    } catch (e) {
      console.warn('Using local farm state fallback:', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  const addField = async (field: Partial<Field>) => {
    try {
      const res = await api.createField(field);
      setFields((prev) => [...prev, res.field]);
    } catch {
      const fallbackField: Field = {
        id: `field-${Date.now()}`,
        farmId: activeFarm.id,
        name: field.name || 'New Field Block',
        crop: field.crop || 'Maize',
        variety: field.variety || 'Improved Variety',
        plantingDate: field.plantingDate || new Date().toISOString().split('T')[0],
        expectedHarvestDate: field.expectedHarvestDate || '2026-11-01',
        sizeHectares: field.sizeHectares || 1.0,
        soilType: field.soilType || 'Loamy',
        irrigationMethod: field.irrigationMethod || 'Rain-fed',
        fertilizerHistory: [],
        previousCrops: [],
        currentStage: 'Land Prep',
        gpsBoundary: field.gpsBoundary || [
          { lat: 8.878, lng: 7.227 },
          { lat: 8.879, lng: 7.228 },
          { lat: 8.877, lng: 7.229 },
        ],
        healthScore: 85,
      };
      setFields((prev) => [...prev, fallbackField]);
    }
  };

  const addTask = async (task: Partial<FarmTask>) => {
    try {
      const res = await api.createTask(task);
      setTasks((prev) => [res.task, ...prev]);
    } catch {
      const fallbackTask: FarmTask = {
        id: `task-${Date.now()}`,
        farmId: activeFarm.id,
        taskName: task.taskName || 'Farm Activity',
        dueDate: task.dueDate || new Date().toISOString().split('T')[0],
        priority: task.priority || 'Medium',
        status: 'Pending',
        category: task.category || 'Inspection',
        notes: task.notes || '',
      };
      setTasks((prev) => [fallbackTask, ...prev]);
    }
  };

  const toggleTaskStatus = async (id: string) => {
    const target = tasks.find((t) => t.id === id);
    if (!target) return;
    const nextStatus = target.status === 'Completed' ? 'Pending' : 'Completed';
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status: nextStatus } : t)));
    try {
      await api.updateTaskStatus(id, nextStatus);
    } catch {
      // already updated local state
    }
  };

  const addExpense = async (exp: Partial<ExpenseRecord>) => {
    try {
      const res = await api.addExpense(exp);
      setExpenses((prev) => [res.expense, ...prev]);
    } catch {
      const fallbackExp: ExpenseRecord = {
        id: `exp-${Date.now()}`,
        farmId: activeFarm.id,
        category: exp.category || 'Other',
        description: exp.description || 'Farm operational cost',
        amountNaira: exp.amountNaira || 10000,
        date: new Date().toISOString().split('T')[0],
      };
      setExpenses((prev) => [fallbackExp, ...prev]);
    }
  };

  const addRevenue = async (rev: Partial<RevenueRecord>) => {
    try {
      const res = await api.addRevenue(rev);
      setRevenues((prev) => [res.revenue, ...prev]);
    } catch {
      const fallbackRev: RevenueRecord = {
        id: `rev-${Date.now()}`,
        farmId: activeFarm.id,
        crop: rev.crop || 'Maize',
        quantitySold: rev.quantitySold || 1,
        quantityUnit: rev.quantityUnit || 'Bags',
        pricePerUnitNaira: rev.pricePerUnitNaira || 50000,
        totalAmountNaira: rev.totalAmountNaira || 50000,
        date: new Date().toISOString().split('T')[0],
      };
      setRevenues((prev) => [fallbackRev, ...prev]);
    }
  };

  const markAlertRead = (id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, read: true } : a)));
  };

  return (
    <FarmContext.Provider
      value={{
        activeFarm,
        fields,
        weather,
        risk,
        markets,
        tasks,
        alerts,
        activities,
        soilRecords,
        expenses,
        revenues,
        satellite,
        isLoading,
        refreshData,
        addField,
        addTask,
        toggleTaskStatus,
        addExpense,
        addRevenue,
        markAlertRead,
      }}
    >
      {children}
    </FarmContext.Provider>
  );
};

export const useFarm = () => {
  const context = useContext(FarmContext);
  if (!context) {
    throw new Error('useFarm must be used within a FarmProvider');
  }
  return context;
};
