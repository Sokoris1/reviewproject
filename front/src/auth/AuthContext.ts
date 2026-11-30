import { createContext, useContext } from 'react';
import type { User } from '../api/types';

export type AuthMode = 'login' | 'register';

export interface AuthContextValue {
  user: User | null;
  isRestoring: boolean;
  authMode: AuthMode;
  isAuthModalOpen: boolean;
  openAuthModal: (mode?: AuthMode) => void;
  closeAuthModal: () => void;
  switchAuthMode: (mode: AuthMode) => void;
  login: (mail: string, password: string) => Promise<User>;
  register: (nickname: string, mail: string, password: string) => Promise<User>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
};
