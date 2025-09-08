
"use client";

import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Icons } from "@/components/icons";
import { Skeleton } from "@/components/ui/skeleton";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push("/dashboard");
    }
  }, [user, loading, router]);

  if (loading || user) {
    return (
       <div className="flex min-h-screen w-full items-center justify-center">
        <div className="flex flex-col items-center gap-4">
            <Icons.logo className="h-12 w-12 animate-pulse" />
            <Skeleton className="h-4 w-48" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative grid min-h-screen grid-cols-1 overflow-hidden md:grid-cols-2">
      <div className="relative hidden flex-col items-center justify-center bg-primary text-primary-foreground md:flex">
        <div className="flex items-center gap-4 text-5xl font-bold">
          <Icons.logo className="h-12 w-12" />
          EmailWise
        </div>
        <p className="mt-4 text-lg">Track your emails wisely.</p>
      </div>
      <main className="container flex w-full flex-col items-center justify-center">
        {children}
      </main>
    </div>
  );
}
