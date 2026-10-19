import React, { useCallback, useEffect, useMemo, useState } from 'react';
import api, { API_URL } from '../services/api';
import AuthContext from './AuthContextCore';

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(() => !localStorage.getItem('user'));

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    const fetchUser = async () => {
      if (!token) {
        setUser(null);
        localStorage.removeItem('user');
        setLoading(false);
        return;
      }

      try {
        const res = await api.get('/auth/me');
        if (res.data.success) {
          setUser(res.data.data);
          localStorage.setItem('user', JSON.stringify(res.data.data));
        } else {
          logout();
        }
      } catch (err) {
        console.error('Error fetching current user:', err);
        // Only log out if the token was specifically rejected with 401
        if (err.response?.status === 401) {
          logout();
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [token, logout]);

  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      if (res.data.success) {
        const userToken = res.data.data?.token;
        const userData = res.data.data?.user;

        localStorage.setItem('token', userToken);
        localStorage.setItem('user', JSON.stringify(userData));
        setToken(userToken);
        setUser(userData);

        return { success: true };
      }

      return { success: false, error: 'Login failed. Please try again.' };
    } catch (err) {
      const message =
        err.response?.data?.message ||
        (err.code === 'ECONNABORTED'
          ? 'Server is starting up from sleep. Please wait a moment and try again.'
          : err.message || 'Login failed. Please try again.');
      return {
        success: false,
        error: message
      };
    }
  };

  // Used by OAuthCallback — stores the JWT then fetches the user profile
  const loginWithToken = async (rawToken) => {
    try {
      localStorage.setItem('token', rawToken);
      setToken(rawToken);
      const res = await api.get('/auth/me', {
        headers: { Authorization: `Bearer ${rawToken}` }
      });
      if (res.data.success) {
        setUser(res.data.data);
        localStorage.setItem('user', JSON.stringify(res.data.data));
        return { success: true };
      }
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setToken(null);
      return { success: false, error: 'Failed to load user profile.' };
    } catch (err) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setToken(null);
      return {
        success: false,
        error: err.response?.data?.message || err.message || 'Authentication failed.'
      };
    }
  };

  const register = async (name, email, password, role, phone, bankDetails) => {
    try {
      const res = await api.post('/auth/register', { name, email, password, role, phone, bankDetails });
      if (res.data.success) {
        const userToken = res.data.data?.token;
        const userData = res.data.data?.user;

        localStorage.setItem('token', userToken);
        localStorage.setItem('user', JSON.stringify(userData));
        setToken(userToken);
        setUser(userData);

        return { success: true };
      }

      return { success: false, error: 'Registration failed.' };
    } catch (err) {
      const message =
        err.response?.data?.message ||
        (err.code === 'ECONNABORTED'
          ? 'Server is starting up from sleep. Please wait a moment and try again.'
          : err.message || 'Registration failed.');
      return {
        success: false,
        error: message
      };
    }
  };

  const value = useMemo(
    () => ({ user, token, loading, login, loginWithToken, register, logout, API_URL }),
    [user, token, loading, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
