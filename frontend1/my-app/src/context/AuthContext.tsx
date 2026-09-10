"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { api } from "@/src/lib/api";
import type { User } from "@/src/lib/types";

type AuthContextValue = {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (payload: {
    username: string;
    email: string;
    password: string;
    phonenumber: string;
    age: number;
    gender: string;
  }) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem("dermacare_token");
    const storedUser = localStorage.getItem("dermacare_user");
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser) as User);
    }
    setLoading(false);
  }, []);

  const persist = (nextToken: string, nextUser: User) => {
    setToken(nextToken);
    setUser(nextUser);
    localStorage.setItem("dermacare_token", nextToken);
    localStorage.setItem("dermacare_user", JSON.stringify(nextUser));
  };

  const login = useCallback(async (email: string, password: string) => {
    const data = await api<{ token: string; user: User }>("/user/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    persist(data.token, data.user);
  }, []);

  const register = useCallback(
    async (payload: {
      username: string;
      email: string;
      password: string;
      phonenumber: string;
      age: number;
      gender: string;
    }) => {
      const data = await api<{ token?: string; user?: User }>("/user/register", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      if (data?.token && data?.user) {
        persist(data.token, data.user);
      } else {
        await login(payload.email, payload.password);
      }
    },
    [login]
  );


  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("dermacare_token");
    localStorage.removeItem("dermacare_user");
  }, []);

  const value = useMemo(
    () => ({ user, token, loading, login, register, logout }),
    [user, token, loading, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
