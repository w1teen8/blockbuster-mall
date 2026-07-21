"use client";

import { toast } from "sonner";
import { Heart, MapPin, Phone, AtSign, Globe, LogOut } from "lucide-react";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/drawer";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useMall } from "@/hooks/useMall";
import { useFavoritesStore } from "@/store/useFavoritesStore";
import { useParkingStore } from "@/store/useParkingStore";
import { useAuthStore, useCurrentUser } from "@/store/useAuthStore";
import { toE164 } from "@/lib/phone";
import Link from "next/link";

interface ProfileSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProfileSheet({ open, onOpenChange }: ProfileSheetProps) {
  const { mallId, info } = useMall();
  const favoritesCount = useFavoritesStore((s) => s.favoritesByMall[mallId]?.length ?? 0);
  const savedSpot = useParkingStore((s) => s.savedSpotByMall[mallId]);
  const user = useCurrentUser();
  const logout = useAuthStore((s) => s.logout);

  const initials = user
    ? user.name
        .split(" ")
        .map((part) => part.charAt(0).toUpperCase())
        .slice(0, 2)
        .join("")
    : "ГК";

  return (
    <Drawer open={open} onOpenChange={onOpenChange} showSwipeHandle>
      <DrawerContent className="mx-auto max-w-[430px] border-0" style={{ background: "var(--card)" }}>
        <DrawerHeader className="items-center text-center">
          <Avatar size="lg" className="mx-auto mb-2">
            <AvatarFallback style={{ background: "var(--chip-bg)", color: "var(--primary)" }}>
              {initials}
            </AvatarFallback>
          </Avatar>
          <DrawerTitle style={{ color: "var(--foreground)" }}>{user?.name ?? "Гість"}</DrawerTitle>
          <DrawerDescription>{user ? toE164(user.phone) : `Учасник програми лояльності ${info.shortName}`}</DrawerDescription>
        </DrawerHeader>

        <div className="grid grid-cols-2 gap-2.5 px-4 pb-2">
          <Link
            href="/stores?favorites=1"
            onClick={() => onOpenChange(false)}
            className="flex flex-col gap-1.5 rounded-[calc(var(--radius-card)-6px)] p-3"
            style={{ background: "var(--muted)" }}
          >
            <Heart size={18} style={{ color: "var(--accent)" }} />
            <span className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
              {favoritesCount} обраних
            </span>
          </Link>
          <Link
            href="/parking"
            onClick={() => onOpenChange(false)}
            className="flex flex-col gap-1.5 rounded-[calc(var(--radius-card)-6px)] p-3"
            style={{ background: "var(--muted)" }}
          >
            <MapPin size={18} style={{ color: "var(--primary)" }} />
            <span className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
              {savedSpot ? `Місце ${savedSpot.spot}` : "Немає авто"}
            </span>
          </Link>
        </div>

        <div className="px-4 pt-1 pb-2">
          <button
            onClick={() => {
              logout();
              onOpenChange(false);
              toast("Ви вийшли з акаунту");
            }}
            className="flex w-full items-center justify-center gap-2 rounded-[var(--radius-button)] py-3 text-sm font-semibold"
            style={{ background: "var(--muted)", color: "var(--destructive)" }}
          >
            <LogOut size={16} />
            Вийти з акаунту
          </button>
        </div>

        <div className="mt-1 flex items-center justify-center gap-5 px-4 pb-2">
          <a href={`tel:${info.contact.phoneGeneral}`} aria-label="Телефон">
            <Phone size={18} style={{ color: "var(--muted-foreground)" }} />
          </a>
          {info.contact.instagram && (
            <span aria-label="Instagram">
              <AtSign size={18} style={{ color: "var(--muted-foreground)" }} />
            </span>
          )}
          {info.contact.facebook && (
            <span aria-label="Facebook">
              <Globe size={18} style={{ color: "var(--muted-foreground)" }} />
            </span>
          )}
        </div>
        <p className="pb-4 text-center text-[11px]" style={{ color: "var(--muted-foreground)" }}>
          {info.name} · версія застосунку 1.0
        </p>
      </DrawerContent>
    </Drawer>
  );
}
