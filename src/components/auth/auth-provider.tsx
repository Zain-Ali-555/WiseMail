
"use client";

import { User } from "firebase/auth";
import { createContext, useEffect } from "react";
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

  useEffect(() => {
    // This effect will run once on initial load.
    // It's the perfect place to handle the redirect result from Google Sign-In.
    const handleRedirect = async () => {
      try {
        // This will be null if there was no redirect, or contain the user if login was successful.
        await getRedirectResult(auth);
        // We don't need to do anything with the result here.
        // The `useAuthState` hook will automatically pick up the new user session
        // and update the `user` variable, which will trigger the correct redirects
        // in the layouts.
      } catch (e) {
        // Handle any errors from the redirect flow if necessary
        console.error("Error during redirect sign-in:", e);
      }
    };
    handleRedirect();
  }, []); // Empty dependency array means this runs only once when the app loads.

  return (
    <authContext.Provider value={{ user, loading, error }}>
      {children}
    </authContext.Provider>
  );
}
