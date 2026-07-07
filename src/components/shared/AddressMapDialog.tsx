"use client";

import dynamic from "next/dynamic";
import { ExternalLink } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useMall } from "@/hooks/useMall";

const MallLocationMap = dynamic(() => import("@/components/shared/MallLocationMap").then((m) => m.MallLocationMap), {
  ssr: false,
  loading: () => <div className="mall-skeleton h-56 w-full rounded-[var(--radius-card)]" />,
});

export function AddressMapDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { info } = useMall();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[360px] rounded-[var(--radius-card)]" style={{ background: "var(--card)" }}>
        <DialogTitle style={{ color: "var(--foreground)" }}>{info.name}</DialogTitle>
        <DialogDescription>{info.address}</DialogDescription>
        <MallLocationMap />
        <a
          href={`https://www.openstreetmap.org/?mlat=${info.coords.lat}&mlon=${info.coords.lng}#map=16/${info.coords.lat}/${info.coords.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-[var(--radius-button)] py-3 text-sm font-semibold"
          style={{ background: "var(--chip-bg)", color: "var(--primary)" }}
        >
          Відкрити на карті <ExternalLink size={15} />
        </a>
      </DialogContent>
    </Dialog>
  );
}
