import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import useSWR, { useSWRConfig } from 'swr';
import { fetcher, TOKEN_KEY } from '../services/api.js';
import { loginUser, registerUser } from '../services/authService.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const { mutate: globalMutate } = useSWRConfig();

  const { data, isLoading } = useSWR(token ? '/auth/me' : null, fetcher, {
    revalidateOnFocus: false,
    shouldRetryOnError: false,
  });

  useEffect(() => {
    const handleLogout = () => setToken(null);
    window.addEventListener('auth:logout', handleLogout);
    return () => window.removeEventListener('auth:logout', handleLogout);
  }, []);

  const startSession = useCallback(
    async (result) => {
      localStorage.setItem(TOKEN_KEY, result.token);
      await globalMutate('/auth/me', { success: true, user: result.user }, { revalidate: false });
      setToken(result.token);
      return result.user;
    },
    [globalMutate]
  );

  const login = useCallback(async (credentials) => startSession(await loginUser(credentials)), [startSession]);
  const register = useCallback(async (details) => startSession(await registerUser(details)), [startSession]);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    globalMutate(() => true, undefined, { revalidate: false });
  }, [globalMutate]);

  const value = useMemo(
    () => ({
      token,
      user: token ? data?.user ?? null : null,
      isAuthenticated: Boolean(token),
      isLoading: Boolean(token) && isLoading,
      login,
      register,
      logout,
    }),
    [token, data, isLoading, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
