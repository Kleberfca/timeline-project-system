// src/contexts/index.tsx
/**
 * Arquivo temporário com stubs dos contextos
 * Substitua com implementações completas conforme necessário
 */

import React, { createContext, useContext, ReactNode } from 'react';

// AuthContext Stub
interface AuthContextType {
  user: any;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const value: AuthContextType = {
    user: null,
    loading: false,
    signIn: async () => {},
    signOut: async () => {},
    isAdmin: false,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

// NotificationContext Stub
interface NotificationContextType {
  showNotification: (type: 'success' | 'error' | 'warning' | 'info', message: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const showNotification = (type: string, message: string) => {
    console.log(`[${type}] ${message}`);
  };

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) throw new Error('useNotification must be used within NotificationProvider');
  return context;
};

// SystemConfigContext Stub
interface SystemConfigContextType {
  logo: string | null;
  favicon: string | null;
}

const SystemConfigContext = createContext<SystemConfigContextType | undefined>(undefined);

export const SystemConfigProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const value: SystemConfigContextType = {
    logo: null,
    favicon: null,
  };

  return <SystemConfigContext.Provider value={value}>{children}</SystemConfigContext.Provider>;
};

export const useSystemConfig = () => {
  const context = useContext(SystemConfigContext);
  if (!context) throw new Error('useSystemConfig must be used within SystemConfigProvider');
  return context;
};