"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface AuthState {
  userId: string | null;
  email: string | null;
  name: string | null;
  isAuthenticated: boolean;
}

interface AuthContextType {
  authState: AuthState;
  login: (email: string, userId: string, name: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    userId: null,
    email: null,
    name: null,
    isAuthenticated: false,
  });
  const router = useRouter();

  // Load session from local storage on mount
  useEffect(() => {
    const session = localStorage.getItem("codeforge_session");
    if (session) {
      try {
        const parsed = JSON.parse(session);
        setAuthState({
          userId: parsed.userId,
          email: parsed.email,
          name: parsed.name,
          isAuthenticated: true,
        });
      } catch (e) {
        console.error("Failed to parse auth session", e);
      }
    }
  }, []);

  const login = (email: string, userId: string, name: string) => {
    const newState = { userId, email, name, isAuthenticated: true };
    setAuthState(newState);
    localStorage.setItem("codeforge_session", JSON.stringify(newState));
  };

  const logout = () => {
    setAuthState({ userId: null, email: null, name: null, isAuthenticated: false });
    localStorage.removeItem("codeforge_session");
    router.push("/");
  };

  return (
    <AuthContext.Provider value={{ authState, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
