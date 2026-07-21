"use client";

import { useState } from "react";
import { Eye } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useMall } from "@/hooks/useMall";
import { ProfileSheet } from "@/components/home/ProfileSheet";

export function HomeHeader() {
  const { info } = useMall();
  const [open, setOpen] = useState(false);

  return (
    <header className="flex items-center justify-between px-5 pt-4">
      <div className="leading-none">
        <p className="font-display flex items-center gap-1.5 text-2xl" style={{ color: "var(--foreground)" }}>
          {info.shortName}
          <Eye size={17} style={{ color: "var(--primary)" }} strokeWidth={2.5} />
        </p>
        <p className="mt-1 text-[12px]" style={{ color: "var(--muted-foreground)" }}>
          {info.tagline}
        </p>
      </div>
      <button onClick={() => setOpen(true)} aria-label="Профіль">
        <Avatar size="lg" style={{ boxShadow: "0 0 0 2px var(--primary)" }}>
          <AvatarFallback style={{ background: "var(--chip-bg)", color: "var(--primary)" }}>
            ГК
          </AvatarFallback>
        </Avatar>
      </button>
      <ProfileSheet open={open} onOpenChange={setOpen} />
    </header>
  );
}
