export interface DailyKPI {
  date: string;
  internship: boolean;
  fitness: boolean;
  genai: boolean;
  brdr: boolean;
  notes: string;
  backupTier: 1 | 2 | 3;
}

export interface WeightEntry {
  date: string;
  weight: number;
}

export interface GenAIProgress {
  date: string;
  completed: boolean;
  progress: number;
  learnings: string;
}

export interface BRDRTask {
  date: string;
  clientDeliverable: boolean;
  outreach: boolean;
  admin: boolean;
}

export interface WeeklyReview {
  weekStartDate: string;
  wins: string;
  failures: string;
  fixes: string;
  priorities: string;
}

export interface AppData {
  dailyKPIs: DailyKPI[];
  weightEntries: WeightEntry[];
  genaiProgress: GenAIProgress[];
  brdrTasks: BRDRTask[];
  weeklyReviews: WeeklyReview[];
  userProfile: {
    currentWeight: number;
    targetWeight: number;
    startDate: string;
  };
  darkMode: boolean;
}

const STORAGE_KEY = 'sid-os-data';

export const getDefaultData = (): AppData => ({
  dailyKPIs: [],
  weightEntries: [],
  genaiProgress: [],
  brdrTasks: [],
  weeklyReviews: [],
  userProfile: {
    currentWeight: 110,
    targetWeight: 85,
    startDate: new Date().toISOString().split('T')[0],
  },
  darkMode: false,
});

export const loadData = (): AppData => {
  if (typeof window === 'undefined') return getDefaultData();
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return getDefaultData();
    
    const data = JSON.parse(stored);
    return { ...getDefaultData(), ...data };
  } catch (error) {
    console.error('Error loading data:', error);
    return getDefaultData();
  }
};

export const saveData = (data: AppData): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving data:', error);
  }
};

export const getTodayKPI = (data: AppData): DailyKPI | undefined => {
  const today = new Date().toISOString().split('T')[0];
  return data.dailyKPIs.find(kpi => kpi.date === today);
};

export const updateTodayKPI = (data: AppData, updates: Partial<DailyKPI>): AppData => {
  const today = new Date().toISOString().split('T')[0];
  const existingIndex = data.dailyKPIs.findIndex(kpi => kpi.date === today);
  
  if (existingIndex >= 0) {
    const updated = [...data.dailyKPIs];
    updated[existingIndex] = { ...updated[existingIndex], ...updates };
    return { ...data, dailyKPIs: updated };
  } else {
    const newKPI: DailyKPI = {
      date: today,
      internship: false,
      fitness: false,
      genai: false,
      brdr: false,
      notes: '',
      backupTier: 1,
      ...updates,
    };
    return { ...data, dailyKPIs: [...data.dailyKPIs, newKPI] };
  }
};

export const calculateDailyScore = (kpi: DailyKPI | undefined): number => {
  if (!kpi) return 0;
  return [kpi.internship, kpi.fitness, kpi.genai, kpi.brdr].filter(Boolean).length;
};

export const calculateWeeklyAverage = (data: AppData): number => {
  const today = new Date();
  const weekAgo = new Date(today);
  weekAgo.setDate(weekAgo.getDate() - 7);
  
  const weekKPIs = data.dailyKPIs.filter(kpi => {
    const kpiDate = new Date(kpi.date);
    return kpiDate >= weekAgo && kpiDate <= today;
  });
  
  if (weekKPIs.length === 0) return 0;
  
  const totalScore = weekKPIs.reduce((sum, kpi) => sum + calculateDailyScore(kpi), 0);
  return Math.round((totalScore / weekKPIs.length) * 10) / 10;
};

export const calculateStreak = (data: AppData): number => {
  const sortedKPIs = [...data.dailyKPIs].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  
  let streak = 0;
  const today = new Date();
  
  for (let i = 0; i < sortedKPIs.length; i++) {
    const kpiDate = new Date(sortedKPIs[i].date);
    const daysDiff = Math.floor((today.getTime() - kpiDate.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysDiff === i && calculateDailyScore(sortedKPIs[i]) >= 2) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
};

export const getPillarCompletion = (data: AppData, pillar: keyof Pick<DailyKPI, 'internship' | 'fitness' | 'genai' | 'brdr'>): number => {
  const last30Days = data.dailyKPIs.filter(kpi => {
    const kpiDate = new Date(kpi.date);
    const daysAgo = (new Date().getTime() - kpiDate.getTime()) / (1000 * 60 * 60 * 24);
    return daysAgo <= 30;
  });
  
  if (last30Days.length === 0) return 0;
  
  const completed = last30Days.filter(kpi => kpi[pillar]).length;
  return Math.round((completed / last30Days.length) * 100);
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

export const getWeekNumber = (date: Date): number => {
  const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
  const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000;
  return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
};
