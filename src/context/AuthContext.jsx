import { createContext, useContext, useState, useEffect } from 'react';
import {
  loginUser,
  logoutUser,
  registerUser,
  getCurrentUser,
  isAuthenticated
} from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar si hay sesión activa al cargar la app
    const currentUser = getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setLoading(false);
  }, []);

  const login = (username, password) => {
    const result = loginUser(username, password);
    if (result.success) {
      setUser(result.user);
    }
    return result;
  };

  const register = (username, email, password) => {
    const result = registerUser(username, email, password);
    if (result.success) {
      // Auto-login después del registro
      const loginResult = loginUser(username, password);
      if (loginResult.success) {
        setUser(loginResult.user);
      }
    }
    return result;
  };

  const logout = () => {
    const result = logoutUser();
    if (result.success) {
      setUser(null);
    }
    return result;
  };

  const value = {
    user,
    login,
    register,
    logout,
    isAuthenticated: isAuthenticated(),
    loading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
