import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('cinebook-token') || '');

  const login = (payload) => {
    setUser(payload.user);
    setToken(payload.token);
    localStorage.setItem('cinebook-token', payload.token);
  };

  const logout = () => {
    setUser(null);
    setToken('');
    localStorage.removeItem('cinebook-token');
  };

  const value = useMemo(() => ({ user, token, login, logout, isAuthenticated: Boolean(token) }), [user, token]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
