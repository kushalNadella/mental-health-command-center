import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginUser as apiLoginUser, logoutUser as apiLogoutUser, getCurrentUser as apiGetCurrentUser } from '../services/auth.service';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);

  // Restore session on mount / refresh
  useEffect(() => {
    const restoreSession = async () => {
      const storedToken = localStorage.getItem('token');
      if (!storedToken) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const response = await apiGetCurrentUser();
        if (response?.data?.user) {
          setUser(response.data.user);
          setToken(storedToken);
        } else {
          // Token invalid, clear state
          localStorage.removeItem('token');
          setToken(null);
          setUser(null);
        }
      } catch (error) {
        console.warn('[AuthContext] Session restoration failed:', error.message);
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  // Login handler
  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await apiLoginUser({ email, password });
      const { user: userData, token: accessToken } = res.data || {};

      if (accessToken) {
        localStorage.setItem('token', accessToken);
        setToken(accessToken);
        setUser(userData);
      }
      return res;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Logout handler
  const logout = async () => {
    setLoading(true);
    try {
      await apiLogoutUser();
    } catch (error) {
      console.warn('[AuthContext] Logout API warning:', error.message);
    } finally {
      localStorage.removeItem('token');
      setToken(null);
      setUser(null);
      setLoading(false);
    }
  };

  const value = {
    user,
    token,
    isAuthenticated: !!user && !!token,
    loading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
