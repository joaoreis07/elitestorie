import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ADMIN_CREDENTIALS, STORAGE_KEYS } from "@/app/lib/constants";
import { loadJSON, removeKey, saveJSON } from "@/app/lib/storage";
import type { AuthSession } from "@/app/types";

interface AuthContextValue {
  session: AuthSession | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(() =>
    loadJSON<AuthSession | null>(STORAGE_KEYS.auth, null),
  );

  const login = useCallback((username: string, password: string) => {
    if (
      username.trim().toLowerCase() === ADMIN_CREDENTIALS.username &&
      password === ADMIN_CREDENTIALS.password
    ) {
      const next: AuthSession = {
        username: ADMIN_CREDENTIALS.username,
        loggedInAt: new Date().toISOString(),
      };
      setSession(next);
      saveJSON(STORAGE_KEYS.auth, next);
      return { ok: true };
    }
    return { ok: false, error: "Usuário ou senha inválidos." };
  }, []);

  const logout = useCallback(() => {
    setSession(null);
    removeKey(STORAGE_KEYS.auth);
  }, []);

  const value = useMemo(
    () => ({
      session,
      isAuthenticated: Boolean(session),
      login,
      logout,
    }),
    [session, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
