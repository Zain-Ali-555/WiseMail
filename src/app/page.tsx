
"use client";

import { useAuth } from "@/hooks/use-auth";
import { redirect } from "next/navigation";
import { useEffect } from "react";
import { Icons } from "@/components/icons";
import { Skeleton } from "@/components/ui/skeleton";

export default function RootPage() {
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (user) {
        redirect('/dashboard');
      } else {
        redirect('/login');
      }
    }
  }, [user, loading]);

  return (
    <div className="flex min-h-screen w-full items-center justify-center">
        <div className="flex flex-col items-center gap-4">
            <Icons.logo className="h-12 w-12 animate-pulse" />
            <Skeleton className="h-4 w-48" />
        </div>
    </div>
  )
}
