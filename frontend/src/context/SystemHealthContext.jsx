import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getSystemHealth } from '../services/system.service';

const SystemHealthContext = createContext();

export const SystemHealthProvider = ({ children }) => {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastRefreshed, setLastRefreshed] = useState(new Date());

  const fetchHealth = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getSystemHealth();
      setHealth(data);
    } catch (err) {
      setHealth({
        status: "unhealthy",
        server: "offline",
        database: "disconnected",
        ml_model: "error",
        gemini: "offline",
        version: "1.0.0"
      });
    } finally {
      setLoading(false);
      setLastRefreshed(new Date());
    }
  }, []);

  useEffect(() => {
    fetchHealth();
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchHealth, 30000);
    return () => clearInterval(interval);
  }, [fetchHealth]);

  const isConnected = health?.status === 'healthy';

  return (
    <SystemHealthContext.Provider
      value={{
        health,
        loading,
        isConnected,
        lastRefreshed,
        refreshHealth: fetchHealth
      }}
    >
      {children}
    </SystemHealthContext.Provider>
  );
};

export const useSystemHealth = () => {
  const context = useContext(SystemHealthContext);
  if (!context) {
    throw new Error('useSystemHealth must be used within a SystemHealthProvider');
  }
  return context;
};
