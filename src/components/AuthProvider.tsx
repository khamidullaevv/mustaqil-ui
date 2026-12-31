"use client";

import { createContext, useContext, useState } from "react";

interface AuthContextValue {
  user: { name: string; email: string } | null;
  login: (email: string, password: string) => Promise<void>;
  register: (data: { name: string; email: string; password: string }) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const login = async (_email: string) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setUser({ name: "User", email: _email });
    setLoading(false);
  };

  const register = async (_data: { name: string; email: string; password: string }) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setUser({ name: _data.name, email: _data.email });
    setLoading(false);
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
