
"use client";

import { User } from "firebase/auth";
import { createContext } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "@/lib/firebase";

interface AuthContext {
  user: User | null | undefined;
  loading: boolean;
  error: Error | undefined;
}

export const authContext = createContext<AuthContext | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, loading, error] = useAuthState(auth);

  return (
    <authContext.Provider value={{ user, loading, error }}>
      {children}
    </authContext.Provider>
  );
}
