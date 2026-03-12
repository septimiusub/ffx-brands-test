"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { User, Session } from "@/types";
import { track } from "@/lib/analytics";
import { getSession, setSession, getUserById, getUserByEmail, initializeData } from "@/data/repository";

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize data from seed on first load
    initializeData();

    // Check for existing session
    const session = getSession();
    if (session?.userId) {
      const existingUser = getUserById(session.userId);
      if (existingUser) {
        setUser(existingUser);
      } else {
        // Invalid session, clear it
        setSession(null);
      }
    }
    setIsLoading(false);
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    // Mock authentication - in real app, this would call an API
    // For demo purposes, any password works for seed users
    const foundUser = getUserByEmail(email);

    if (!foundUser) {
      return { success: false, error: "User not found" };
    }

    // For demo: password must be "demo" or match email prefix
    if (password !== "demo" && password !== email.split("@")[0]) {
      return { success: false, error: "Invalid password" };
    }

    // Create session
    const session: Session = {
      userId: foundUser.id,
      activeOrgId: null,
    };
    setSession(session);
    setUser(foundUser);
    track("user_signed_in", { userId: foundUser.id, email: foundUser.email });

    return { success: true };
  }, []);

  const signOut = useCallback(() => {
    setSession(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
