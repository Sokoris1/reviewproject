import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  getMe,
  login as apiLogin,
  logout as apiLogout,
  register as apiRegister,
} from '../api/client';
import type { User } from '../api/types';
import { AuthContext } from './AuthContext';
import type { AuthContextValue, AuthMode } from './AuthContext';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isRestoring, setIsRestoring] = useState(true);
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const authVersion = useRef(0);

  useEffect(() => {
    let cancelled = false;
    const version = authVersion.current;

    const restoreSession = async () => {
      try {
        const data = await getMe();
        if (!cancelled && authVersion.current === version) {
          setUser(data.user);
        }
      } catch {
        if (!cancelled && authVersion.current === version) {
          setUser(null);
        }
      } finally {
        if (!cancelled) {
          setIsRestoring(false);
        }
      }
    };

    void restoreSession();

    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(async (mail: string, password: string) => {
    const data = await apiLogin(mail, password);
    authVersion.current += 1;
    setUser(data.user);
    return data.user;
  }, []);

  const register = useCallback(async (nickname: string, mail: string, password: string) => {
    const data = await apiRegister(nickname, mail, password);
    authVersion.current += 1;
    setUser(data.user);
    return data.user;
  }, []);

  const logout = useCallback(async () => {
    await apiLogout();
    authVersion.current += 1;
    setUser(null);
  }, []);

  const openAuthModal = useCallback((mode: AuthMode = 'login') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false);
  }, []);

  const switchAuthMode = useCallback((mode: AuthMode) => {
    setAuthMode(mode);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isRestoring,
      authMode,
      isAuthModalOpen,
      openAuthModal,
      closeAuthModal,
      switchAuthMode,
      login,
      register,
      logout,
    }),
    [
      user,
      isRestoring,
      authMode,
      isAuthModalOpen,
      openAuthModal,
      closeAuthModal,
      switchAuthMode,
      login,
      register,
      logout,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
