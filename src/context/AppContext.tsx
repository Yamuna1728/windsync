import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserProfile,
  IoTLiveData,
  Plant,
  Alert,
  Role
} from '../types';
import {
  currentUser as initialUser,
  defaultIoTLiveData,
  samplePlants,
  sampleAlerts
} from '../data/mockData';

interface AppContextType {
  user: UserProfile;
  setUserRole: (role: Role) => void;
  selectedPlant: Plant;
  setSelectedPlant: (plant: Plant) => void;
  plants: Plant[];
  ioTLive: IoTLiveData;
  updateSimulator: (params: { windSpeed?: number; ambientTemp?: number; batterySoc?: number; batterySoh?: number; solarIrradiance?: number }) => void;
  alerts: Alert[];
  resolveAlert: (id: string) => void;
  mode: 'simulation' | 'live';
  setMode: (mode: 'simulation' | 'live') => void;
  cartCount: number;
  addToCart: (productName: string) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile>(initialUser);
  const [plants] = useState<Plant[]>(samplePlants);
  const [selectedPlant, setSelectedPlant] = useState<Plant>(samplePlants[0]);
  const [ioTLive, setIoTLive] = useState<IoTLiveData>(defaultIoTLiveData);
  const [alerts, setAlerts] = useState<Alert[]>(sampleAlerts);
  const [mode, setMode] = useState<'simulation' | 'live'>('simulation');
  const [cartCount, setCartCount] = useState<number>(2);
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Enforce Light Mode
  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  const setUserRole = (role: Role) => {
    setUser(prev => ({ ...prev, role }));
  };

  const resolveAlert = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, resolved: true } : a));
  };

  const addToCart = (_productName: string) => {
    setCartCount(prev => prev + 1);
  };

  // Poll live telemetry every 2 seconds
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await fetch('/api/iot/live');
        if (res.ok) {
          const data = await res.json();
          setIoTLive(prev => ({
            ...data,
            systemMode: mode
          }));
        }
      } catch {
        // Fallback smooth interpolation if network is quiet
        setIoTLive(prev => {
          const noise = (Math.random() - 0.5) * 0.15;
          const newWs = Math.max(0, parseFloat((prev.windSpeed + noise).toFixed(1)));
          const newRpm = Math.round(newWs * 42.5);
          const newPwr = Math.round(Math.pow(newWs, 2.7) * 4.2);
          return {
            ...prev,
            windSpeed: newWs,
            rpm: newRpm,
            power: newPwr,
            voltage: parseFloat((48 + (newPwr / 100) * 0.2).toFixed(1)),
            current: parseFloat((newPwr / 48).toFixed(1)),
            timestamp: new Date().toISOString()
          };
        });
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [mode]);

  // Simulator update function
  const updateSimulator = async (params: { windSpeed?: number; ambientTemp?: number; batterySoc?: number; batterySoh?: number; solarIrradiance?: number }) => {
    try {
      const res = await fetch('/api/simulator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params)
      });
      if (res.ok) {
        const data = await res.json();
        if (data.updated) {
          setIoTLive(data.updated);
        }
      }
    } catch {
      // Local fallback
      setIoTLive(prev => {
        const ws = params.windSpeed ?? prev.windSpeed;
        const rpm = Math.round(ws * 42.5);
        const power = Math.round(Math.pow(ws, 2.7) * 4.2);
        const solarIrradiance = params.solarIrradiance ?? prev.solarIrradiance;
        const solarOutput = Math.round(solarIrradiance * 1.2);
        return {
          ...prev,
          windSpeed: ws,
          rpm,
          power,
          ambientTemp: params.ambientTemp ?? prev.ambientTemp,
          batterySoc: params.batterySoc ?? prev.batterySoc,
          batterySoh: params.batterySoh ?? prev.batterySoh,
          solarIrradiance,
          solarOutput,
          voltage: parseFloat((48 + (power / 100) * 0.2).toFixed(1)),
          current: parseFloat((power / 48).toFixed(1))
        };
      });
    }
  };

  return (
    <AppContext.Provider value={{
      user,
      setUserRole,
      selectedPlant,
      setSelectedPlant,
      plants,
      ioTLive,
      updateSimulator,
      alerts,
      resolveAlert,
      mode,
      setMode,
      cartCount,
      addToCart,
      activeTab,
      setActiveTab
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
