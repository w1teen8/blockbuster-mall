"use client";

import { useEffect, useState } from "react";
import { useCurrentUser } from "@/store/useAuthStore";
import { BottomNav } from "@/components/layout/BottomNav";
import { RouteTransition } from "@/components/layout/RouteTransition";
import { AuthScreen } from "@/components/auth/AuthScreen";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const user = useCurrentUser();

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  if (!user) {
    return (
      <main className="mall-scroll flex-1 overflow-y-auto overflow-x-hidden">
        <AuthScreen />
      </main>
    );
  }

  return (
    <>
      <main className="mall-scroll flex-1 overflow-y-auto overflow-x-hidden pb-[calc(72px+env(safe-area-inset-bottom))]">
        <RouteTransition>{children}</RouteTransition>
      </main>
      <BottomNav />
    </>
  );
}
