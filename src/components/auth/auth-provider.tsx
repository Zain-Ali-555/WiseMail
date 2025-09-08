
"use client";

import { User } from "firebase/auth";
import { createContext, useEffect, useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "@/lib/firebase";
import { getRedirectResult } from "firebase/auth";

interface AuthContext {
  user: User | null | undefined;
  loading: boolean;
  error: Error | undefined;
}

export const authContext = createContext<AuthContext | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, loading, error] = useAuthState(auth);
  const [isRedirecting, setIsRedirecting] = useState(true);

  useEffect(() => {
    // This effect runs once on initial load to handle the redirect result from Google Sign-In.
    const handleRedirect = async () => {
      try {
        // This will be null if there was no redirect, or contain the user if login was successful.
        // The `useAuthState` hook will automatically pick up the new user session.
        await getRedirectResult(auth);
      } catch (e) {
        // Handle any errors from the redirect flow if necessary
        console.error("Error during redirect sign-in:", e);
      } finally {
        // Whether it succeeded or failed, the redirect attempt is over.
        setIsRedirecting(false);
      }
    };
    handleRedirect();
  }, []); // Empty dependency array means this runs only once when the app loads.

  // We are loading if the initial user state is loading OR if we are still processing a redirect.
  const isLoading = loading || isRedirecting;

  return (
    <authContext.Provider value={{ user, loading: isLoading, error }}>
      {children}
    </authContext.Provider>
  );
}
