import { Icons } from "@/components/icons";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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
