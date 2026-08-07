import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { authService } from '../services/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  loading: boolean;
  login: (email: string, password: string, role?: UserRole) => Promise<void>;
  loginAsRole: (role: UserRole) => Promise<void>;
  register: (name: string, email: string, password: string, role: UserRole) => Promise<void>;
  sendOtp: (data: { identifier: string; name?: string; role?: UserRole; password?: string; isRegister?: boolean }) => Promise<{ success: boolean; otp: string; message: string }>;
  verifyOtp: (data: { identifier: string; otp: string; name?: string; password?: string; role?: UserRole; isRegister?: boolean }) => Promise<void>;
  loginWithGoogle: (data: { email: string; name?: string; avatar?: string; role?: UserRole; credential?: string }) => Promise<void>;
  updateUser: (updatedUser: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('movemind_token'));
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        try {
          const currentUser = await authService.getMe();
          setUser(currentUser);
        } catch (err) {
          console.error('Failed to verify stored token:', err);
          localStorage.removeItem('movemind_token');
          setToken(null);
          setUser(null);
        }
      }
      setIsLoading(false);
    };

    initAuth();
  }, [token]);

  const login = async (email: string, password: string, role?: UserRole) => {
    setIsLoading(true);
    try {
      const res = await authService.login(email, password, role);
      localStorage.setItem('movemind_token', res.token);
      setToken(res.token);
      setUser(res.user);
    } finally {
      setIsLoading(false);
    }
  };

  const loginAsRole = async (role: UserRole) => {
    const emailMap: Record<UserRole, string> = {
      'Admin': 'admin@movemind.ai',
      'Fleet Manager': 'manager@movemind.ai',
      'Driver': 'driver@movemind.ai'
    };
    await login(emailMap[role], 'password123');
  };

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
  };

  const register = async (name: string, email: string, password: string, role: UserRole) => {
    setIsLoading(true);
    try {
      const res = await authService.register({ name, email, password, role });
      localStorage.setItem('movemind_token', res.token);
      setToken(res.token);
      setUser(res.user);
    } finally {
      setIsLoading(false);
    }
  };

  const sendOtp = async (data: { identifier: string; name?: string; role?: UserRole; password?: string; isRegister?: boolean }) => {
    return await authService.sendOtp(data);
  };

  const verifyOtp = async (data: { identifier: string; otp: string; name?: string; password?: string; role?: UserRole; isRegister?: boolean }) => {
    setIsLoading(true);
    try {
      const res = await authService.verifyOtp(data);
      localStorage.setItem('movemind_token', res.token);
      setToken(res.token);
      setUser(res.user);
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithGoogle = async (data: { email: string; name?: string; avatar?: string; role?: UserRole; credential?: string }) => {
    setIsLoading(true);
    try {
      const res = await authService.googleLogin(data);
      localStorage.setItem('movemind_token', res.token);
      setToken(res.token);
      setUser(res.user);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('movemind_token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        isLoading,
        loading: isLoading,
        login,
        loginAsRole,
        register,
        sendOtp,
        verifyOtp,
        loginWithGoogle,
        updateUser,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
