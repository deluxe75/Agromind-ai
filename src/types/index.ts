export type Role = 'farmer' | 'agronomist' | 'cooperative' | 'admin';

export type Language = 'en' | 'ha' | 'yo' | 'ig' | 'pcm'; // English, Hausa, Yoruba, Igbo, Pidgin

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  phone?: string;
  location?: string;
  language: Language;
  createdAt: string;
  subscriptionPlan: 'free' | 'pro' | 'business';
}

export interface Farm {
  id: string;
  userId: string;
  name: string;
  farmerName: string;
  location: string;
  state: string;
  country: string;
  gpsCoordinates: {
    lat: number;
    lng: number;
  };
  sizeHectares: number;
  farmingSystem: 'Rain-fed' | 'Irrigated' | 'Mixed' | 'Organic' | 'Hydroponic';
  soilType: 'Loamy' | 'Clay' | 'Sandy' | 'Silty' | 'Peaty' | 'Chalky';
  waterSource: 'Borehole' | 'River/Stream' | 'Rainwater' | 'Municipal' | 'Dam';
  irrigationAvailability: boolean;
  farmingExperienceYears: number;
  mainCrops: string[];
  farmingSeason: 'Early Rainy' | 'Late Rainy' | 'Dry Season / Irrigation' | 'All Year';
  preferredLanguage: Language;
}

export interface Field {
  id: string;
  farmId: string;
  name: string;
  crop: string;
  variety: string;
  plantingDate: string;
  expectedHarvestDate: string;
  sizeHectares: number;
  soilType: string;
  irrigationMethod: string;
  fertilizerHistory: string[];
  previousCrops: string[];
  currentStage: 'Land Prep' | 'Germination' | 'Vegetative' | 'Flowering' | 'Tasseling / Fruiting' | 'Maturity / Harvest Ready';
  gpsBoundary: { lat: number; lng: number }[];
  healthScore: number; // 0 - 100
  notes?: string;
}

export interface WeatherData {
  location: string;
  temperatureC: number;
  humidityPercent: number;
  rainProbabilityPercent: number;
  rainfallMm: number;
  windSpeedKmh: number;
  uvIndex: number;
  condition: 'Sunny' | 'Partly Cloudy' | 'Cloudy' | 'Light Rain' | 'Heavy Rain' | 'Thunderstorm';
  forecast: {
    day: string;
    tempHigh: number;
    tempLow: number;
    condition: string;
    rainProb: number;
    rainfallMm: number;
  }[];
  agriculturalAlerts: {
    title: string;
    type: 'rain' | 'irrigation' | 'heat' | 'spray' | 'frost';
    severity: 'info' | 'warning' | 'critical';
    message: string;
    recommendedAction: string;
  }[];
}

export interface AIRecommendationFormat {
  id: string;
  query?: string;
  recommendation: string;
  why: string;
  whatToDo: string[];
  timing: string;
  risk: 'Low' | 'Medium' | 'High';
  confidence: 'Low' | 'Medium' | 'High';
  dataConsidered: string[];
  importantNote: string;
  createdAt: string;
  category?: 'Fertilizer' | 'Pest & Disease' | 'Irrigation' | 'Harvesting' | 'Market' | 'General';
}

export interface DiseaseScanResult {
  id: string;
  imageUrl?: string;
  cropName: string;
  diagnosis: string;
  conditionType: 'Disease' | 'Pest damage' | 'Nutrient deficiency' | 'Water stress' | 'Healthy plant' | 'Unknown condition';
  confidencePercent: number;
  severity: 'Mild' | 'Moderate' | 'Severe' | 'None';
  symptoms: string[];
  recommendedAction: string[];
  organicTreatment: string[];
  chemicalTreatment: string[];
  preventionAdvice: string[];
  verifiedByAgronomist?: boolean;
  agronomistNotes?: string;
  createdAt: string;
}

export interface RiskAnalysis {
  riskScore: number; // 0 - 100
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  weatherRisks: string[];
  biologicalRisks: string[];
  operationalRisks: string[];
  marketRisks: string[];
  topMitigationSteps: string[];
}

export interface SoilRecord {
  id: string;
  fieldId: string;
  testDate: string;
  ph: number;
  nitrogenPpm: number;
  phosphorusPpm: number;
  potassiumPpm: number;
  organicMatterPercent: number;
  moisturePercent: number;
  soilTexture: string;
  aiInterpretation?: string;
}

export interface MarketPriceItem {
  id: string;
  crop: string;
  marketName: string;
  location: string;
  state: string;
  pricePerUnitNaira: number;
  unit: '100kg bag' | '50kg bag' | 'Ton' | 'Crate' | 'Basket';
  change24hPercent: number;
  trend: 'increasing' | 'stable' | 'decreasing';
  historical7Days: { date: string; price: number }[];
  marketRecommendation: string;
  isLive: boolean;
}

export interface ExpenseRecord {
  id: string;
  farmId: string;
  fieldId?: string;
  category: 'Seeds' | 'Fertilizer' | 'Pesticides' | 'Labor' | 'Transportation' | 'Irrigation' | 'Equipment' | 'Land Rent' | 'Other';
  description: string;
  amountNaira: number;
  date: string;
}

export interface RevenueRecord {
  id: string;
  farmId: string;
  fieldId?: string;
  crop: string;
  quantitySold: number;
  quantityUnit: 'Bags' | 'Tons' | 'Baskets' | 'Kg';
  pricePerUnitNaira: number;
  totalAmountNaira: number;
  buyerName?: string;
  date: string;
}

export interface FarmTask {
  id: string;
  farmId: string;
  fieldId?: string;
  fieldName?: string;
  taskName: string;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Pending' | 'In Progress' | 'Completed';
  category: 'Fertilization' | 'Inspection' | 'Spraying' | 'Irrigation' | 'Weeding' | 'Harvest' | 'Agronomist Call';
  aiSuggested?: boolean;
  notes?: string;
}

export interface FarmAlert {
  id: string;
  type: 'Critical' | 'Warning' | 'Information';
  title: string;
  message: string;
  date: string;
  read: boolean;
  actionUrl?: string;
}

export interface FarmActivity {
  id: string;
  type: 'Planting' | 'Fertilization' | 'Spraying' | 'Irrigation' | 'Weather' | 'Disease Scan' | 'Harvest' | 'Expense' | 'AI Recommendation';
  title: string;
  description: string;
  timestamp: string;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  crop: string;
  category: 'Crop Guide' | 'Pest & Disease' | 'Fertilizer' | 'Soil Management' | 'Irrigation' | 'Climate Adaptation' | 'Harvesting & Storage';
  region: string;
  growthStage?: string;
  summary: string;
  symptoms?: string[];
  recommendedAction: string;
  prevention: string;
  source: string;
  lastReviewed: string;
}

export interface SatelliteIndexData {
  fieldId: string;
  ndviAverage: number; // 0 - 1
  ndmiWaterIndex: number; // -1 to 1
  eviIndex: number;
  chlorophyllIndex: number;
  historicalNdvi: { date: string; ndvi: number }[];
  vegetationStatus: 'Vigorous Growth' | 'Moderate Growth' | 'Water Stressed' | 'Decline / Anomaly';
  lastSatellitePass: string;
}
