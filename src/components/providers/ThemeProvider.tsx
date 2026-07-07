"use client";

import { useEffect } from "react";
import { useMall } from "@/hooks/useMall";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { theme, mallId } = useMall();

  useEffect(() => {
    const root = document.documentElement;
    const c = theme.colors;
    const vars: Record<string, string> = {
      "--background": c.background,
      "--background-alt": c.backgroundAlt,
      "--foreground": c.foreground,
      "--card": c.card,
      "--card-foreground": c.cardForeground,
      "--primary": c.primary,
      "--primary-foreground": c.primaryForeground,
      "--secondary": c.secondary,
      "--secondary-foreground": c.secondaryForeground,
      "--muted": c.muted,
      "--muted-foreground": c.mutedForeground,
      "--accent": c.accent,
      "--accent-foreground": c.accentForeground,
      "--border": c.border,
      "--ring": c.ring,
      "--success": c.success,
      "--warning": c.warning,
      "--destructive": c.destructive,
      "--destructive-foreground": c.destructiveForeground,
      "--hero-from": c.heroFrom,
      "--hero-via": c.heroVia,
      "--hero-to": c.heroTo,
      "--chip-bg": c.chipBg,
      "--radius": theme.radius.card,
      "--radius-card": theme.radius.card,
      "--radius-chip": theme.radius.chip,
      "--radius-button": theme.radius.button,
      "--radius-sheet": theme.radius.sheet,
      "--font-display": theme.fonts.display,
      "--font-body": theme.fonts.body,
      "--display-tracking": theme.fonts.displayTracking,
      "--display-transform": theme.fonts.displayTransform,
    };

    for (const [key, value] of Object.entries(vars)) {
      root.style.setProperty(key, value);
    }
    root.dataset.mall = mallId;
    root.dataset.iconStyle = theme.iconStyle;
    root.dataset.cardStyle = theme.cardStyle;
    root.dataset.bannerStyle = theme.bannerStyle;
    root.dataset.pattern = theme.pattern;
    root.style.colorScheme = theme.mode;
  }, [theme, mallId]);

  return <>{children}</>;
}
