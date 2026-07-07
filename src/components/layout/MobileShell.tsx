import { AuthGate } from "@/components/layout/AuthGate";
import { SplashScreen } from "@/components/layout/SplashScreen";

export function MobileShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full w-full justify-center bg-background-alt">
      <div className="relative flex h-dvh w-full max-w-[430px] flex-col overflow-hidden bg-background text-foreground shadow-2xl">
        <AuthGate>{children}</AuthGate>
        <SplashScreen />
      </div>
    </div>
  );
}
