import React, { createContext, useContext, useState, useEffect } from 'react';
import type {
  PredictionRequest,
  PredictionResponse,
  CollegeDTO,
  StatsResponse,
  SignupRequest,
  SigninRequest,
  AuthResponse,
} from '../services/api';
import {
  getPredictions,
  getDistricts,
  getBranches,
  getStats,
  signup,
  signin,
} from '../services/api';

interface AppContextType {
  darkMode: boolean;
  toggleDarkMode: () => void;
  predictionRequest: PredictionRequest | null;
  setPredictionRequest: (req: PredictionRequest) => void;
  predictions: PredictionResponse[];
  predict: (req: PredictionRequest) => Promise<void>;
  favorites: CollegeDTO[];
  addToFavorites: (college: CollegeDTO) => void;
  removeFromFavorites: (sno: number) => void;
  isFavorite: (sno: number) => boolean;
  compareList: CollegeDTO[];
  addToCompare: (college: CollegeDTO) => boolean; // Returns true if added successfully
  removeFromCompare: (sno: number) => void;
  isComparing: (sno: number) => boolean;
  districts: string[];
  branches: string[];
  isLoading: boolean;
  error: string | null;
  stats: StatsResponse | null;
  fetchDashboardStats: () => Promise<void>;
  user: AuthResponse | null;
  login: (req: SigninRequest) => Promise<boolean>;
  register: (req: SignupRequest) => Promise<boolean>;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Dark mode state
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : true; // Default to dark mode for premium look
  });

  const [predictionRequest, setPredictionRequestState] = useState<PredictionRequest | null>(() => {
    const saved = localStorage.getItem('predictionRequest');
    return saved ? JSON.parse(saved) : null;
  });

  const [predictions, setPredictions] = useState<PredictionResponse[]>(() => {
    const saved = localStorage.getItem('predictions');
    return saved ? JSON.parse(saved) : [];
  });

  const [favorites, setFavorites] = useState<CollegeDTO[]>(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [compareList, setCompareList] = useState<CollegeDTO[]>(() => {
    const saved = localStorage.getItem('compareList');
    return saved ? JSON.parse(saved) : [];
  });

  const [districts, setDistricts] = useState<string[]>([]);
  const [branches, setBranches] = useState<string[]>([]);
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<AuthResponse | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  // Apply dark mode class
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      root.classList.remove('dark');
      document.body.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Fetch districts and branches on startup
  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const [distRes, branchRes] = await Promise.all([getDistricts(), getBranches()]);
        setDistricts(distRes.data);
        setBranches(branchRes.data);
      } catch (err) {
        console.error('Failed to fetch districts/branches metadata', err);
      }
    };
    fetchMetadata();
  }, []);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const setPredictionRequest = (req: PredictionRequest) => {
    setPredictionRequestState(req);
    localStorage.setItem('predictionRequest', JSON.stringify(req));
  };

  const predict = async (req: PredictionRequest) => {
    setIsLoading(true);
    setError(null);
    try {
      setPredictionRequest(req);
      const res = await getPredictions(req);
      setPredictions(res.data);
      localStorage.setItem('predictions', JSON.stringify(res.data));
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.error || 'Failed to predict colleges. Check connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchDashboardStats = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await getStats();
      setStats(res.data);
    } catch (err: any) {
      console.error(err);
      setError('Failed to fetch dashboard stats.');
    } finally {
      setIsLoading(false);
    }
  };

  // Favorites management
  const addToFavorites = (college: CollegeDTO) => {
    if (!favorites.some(f => f.sno === college.sno)) {
      const updated = [...favorites, college];
      setFavorites(updated);
      localStorage.setItem('favorites', JSON.stringify(updated));
    }
  };

  const removeFromFavorites = (sno: number) => {
    const updated = favorites.filter(f => f.sno !== sno);
    setFavorites(updated);
    localStorage.setItem('favorites', JSON.stringify(updated));
  };

  const isFavorite = (sno: number) => favorites.some(f => f.sno === sno);

  // Compare management (limit to 3)
  const addToCompare = (college: CollegeDTO) => {
    if (compareList.some(c => c.sno === college.sno)) {
      return false;
    }
    if (compareList.length >= 3) {
      return false;
    }
    const updated = [...compareList, college];
    setCompareList(updated);
    localStorage.setItem('compareList', JSON.stringify(updated));
    return true;
  };

  const removeFromCompare = (sno: number) => {
    const updated = compareList.filter(c => c.sno !== sno);
    setCompareList(updated);
    localStorage.setItem('compareList', JSON.stringify(updated));
  };

  const isComparing = (sno: number) => compareList.some(c => c.sno === sno);

  const login = async (req: SigninRequest) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await signin(req);
      setUser(res.data);
      localStorage.setItem('user', JSON.stringify(res.data));
      return true;
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.error || 'Invalid credentials or connection error');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (req: SignupRequest) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await signup(req);
      setUser(res.data);
      localStorage.setItem('user', JSON.stringify(res.data));
      return true;
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.error || 'Failed to sign up. Username or Email may be taken.');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AppContext.Provider
      value={{
        darkMode,
        toggleDarkMode,
        predictionRequest,
        setPredictionRequest,
        predictions,
        predict,
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        compareList,
        addToCompare,
        removeFromCompare,
        isComparing,
        districts,
        branches,
        isLoading,
        error,
        stats,
        fetchDashboardStats,
        user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
