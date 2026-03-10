import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../utils/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('skillpath_user');
      return stored ? JSON.parse(stored) : null;
    } catch { return null; }
  });
  const [loading, setLoading] = useState(true);

  // Verify token on mount
  useEffect(() => {
    const token = localStorage.getItem('skillpath_token');
    if (token) {
      api.get('/auth/me')
        .then(({ data }) => setUser(data.user))
        .catch(() => {
          localStorage.removeItem('skillpath_token');
          localStorage.removeItem('skillpath_user');
          setUser(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const persistUser = useCallback((userData) => {
    setUser(userData);
    localStorage.setItem('skillpath_user', JSON.stringify(userData));
  }, []);

  const login = useCallback(async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('skillpath_token', data.token);
    persistUser(data.user);
    return data;
  }, [persistUser]);

  const register = useCallback(async (name, email, password, careerGoal) => {
    const { data } = await api.post('/auth/register', { name, email, password, careerGoal });
    localStorage.setItem('skillpath_token', data.token);
    persistUser(data.user);
    return data;
  }, [persistUser]);

  const logout = useCallback(() => {
    localStorage.removeItem('skillpath_token');
    localStorage.removeItem('skillpath_user');
    setUser(null);
  }, []);

  const updateUser = useCallback((updates) => {
    setUser(prev => {
      const updated = { ...prev, ...updates };
      localStorage.setItem('skillpath_user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
