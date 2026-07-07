"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, Compass, Store, Percent, Newspaper, SquareParking } from "lucide-react";
import { useMall } from "@/hooks/useMall";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Головна", icon: Home },
  { href: "/navigation", label: "Навігація", icon: Compass },
  { href: "/stores", label: "Магазини", icon: Store },
  { href: "/promotions", label: "Акції", icon: Percent },
  { href: "/news", label: "Новини", icon: Newspaper },
  { href: "/parking", label: "Парковка", icon: SquareParking },
] as const;

export function BottomNav() {
  const pathname = usePathname();
  const { theme } = useMall();
  const isCircle = theme.iconStyle === "circle-filled";

  return (
    <nav
      className="absolute inset-x-0 bottom-0 z-40 border-t backdrop-blur-xl"
      style={{
        borderColor: "var(--border)",
        background: "color-mix(in srgb, var(--card) 88%, transparent)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <ul className="flex items-stretch justify-between px-1.5 pt-1.5">
        {NAV_ITEMS.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                className="relative flex flex-col items-center gap-1 px-1 py-1.5 select-none"
              >
                <span
                  className={cn(
                    "relative flex h-8 w-11 items-center justify-center transition-colors",
                    isCircle ? "rounded-full" : "rounded-[10px]"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="bottom-nav-active"
                      className={cn("absolute inset-0", isCircle ? "rounded-full" : "rounded-[10px]")}
                      style={{ background: "var(--chip-bg)" }}
                      transition={{ type: "spring", stiffness: 500, damping: 34 }}
                    />
                  )}
                  <Icon
                    size={20}
                    strokeWidth={active ? 2.4 : 2}
                    className="relative z-10 transition-colors"
                    style={{ color: active ? "var(--primary)" : "var(--muted-foreground)" }}
                  />
                </span>
                <span
                  className="relative z-10 text-[10.5px] font-medium leading-none transition-colors"
                  style={{ color: active ? "var(--primary)" : "var(--muted-foreground)" }}
                >
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
