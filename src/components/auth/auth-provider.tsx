
"use client";

import { getAuth, User } from "firebase/auth";
import { createContext } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { app } from "@/lib/firebase";

const auth = getAuth(app);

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
