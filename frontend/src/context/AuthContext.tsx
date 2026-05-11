import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { api, setAuthToken } from "../api/client";
import type { Profile, TokenResponse } from "../api/types";

const STORAGE_KEY = "trabahub_token";

function extractErrorMessage(e: unknown, fallback: string): string {
  const err = e as { response?: { data?: { detail?: unknown } } };
  const d = err.response?.data?.detail;
  if (typeof d === "string") return d;
  if (Array.isArray(d)) return d.map((x: { msg?: string }) => x.msg ?? "").filter(Boolean).join(", ") || fallback;
  return fallback;
}

type AuthContextValue = {
  token: string | null;
  profile: Profile | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (payload: {
    full_name: string;
    birthdate: string;
    email: string;
    password: string;
  }) => Promise<void>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
  clearError: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(STORAGE_KEY));
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshProfile = useCallback(async () => {
    if (!token) {
      setProfile(null);
      return;
    }
    setAuthToken(token);
    const { data } = await api.get<Profile>("/profile");
    setProfile(data);
  }, [token]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!token) {
        setAuthToken(null);
        setProfile(null);
        setLoading(false);
        return;
      }
      setAuthToken(token);
      try {
        const { data } = await api.get<Profile>("/profile");
        if (!cancelled) setProfile(data);
      } catch {
        if (!cancelled) {
          localStorage.removeItem(STORAGE_KEY);
          setToken(null);
          setProfile(null);
          setAuthToken(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [token]);

  const login = useCallback(async (email: string, password: string) => {
    setError(null);
    try {
      const { data } = await api.post<TokenResponse>("/login", { email, password });
      localStorage.setItem(STORAGE_KEY, data.access_token);
      setAuthToken(data.access_token);
      setToken(data.access_token);
      const prof = await api.get<Profile>("/profile");
      setProfile(prof.data);
    } catch (e) {
      setError(extractErrorMessage(e, "Could not sign in."));
      throw e;
    }
  }, []);

  const register = useCallback(
    async (payload: { full_name: string; birthdate: string; email: string; password: string }) => {
      setError(null);
      try {
        const { data } = await api.post<TokenResponse>("/register", payload);
        localStorage.setItem(STORAGE_KEY, data.access_token);
        setAuthToken(data.access_token);
        setToken(data.access_token);
        const prof = await api.get<Profile>("/profile");
        setProfile(prof.data);
      } catch (e) {
        setError(extractErrorMessage(e, "Registration failed."));
        throw e;
      }
    },
    [],
  );

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setAuthToken(null);
    setToken(null);
    setProfile(null);
    setError(null);
  }, []);

  const clearError = useCallback(() => setError(null), []);

  const value = useMemo(
    () => ({
      token,
      profile,
      loading,
      error,
      login,
      register,
      logout,
      refreshProfile,
      clearError,
    }),
    [token, profile, loading, error, login, register, logout, refreshProfile, clearError],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
