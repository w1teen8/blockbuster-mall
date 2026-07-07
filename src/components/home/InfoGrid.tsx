"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Clock, MapPin, Phone, Wifi, SquareParking, Copy } from "lucide-react";
import { useMall } from "@/hooks/useMall";
import { IconChip } from "@/components/ui-mall/IconChip";
import { AddressMapDialog } from "@/components/shared/AddressMapDialog";

function InfoCard({
  icon,
  label,
  value,
  onClick,
  href,
}: {
  icon: React.ReactNode;
  label: React.ReactNode;
  value: string;
  onClick?: () => void;
  href?: string;
}) {
  const content = (
    <>
      {icon}
      <span className="mt-2 text-[11px]" style={{ color: "var(--muted-foreground)" }}>
        {label}
      </span>
      <span className="text-[13px] font-semibold leading-tight" style={{ color: "var(--foreground)" }}>
        {value}
      </span>
    </>
  );

  const className =
    "flex flex-col items-start rounded-[calc(var(--radius-card)-8px)] p-3.5 text-left";
  const style = { background: "var(--card)", border: "1px solid var(--border)" };

  if (href) {
    return (
      <Link href={href} className={className} style={style}>
        {content}
      </Link>
    );
  }
  return (
    <button onClick={onClick} className={className} style={style}>
      {content}
    </button>
  );
}

export function InfoGrid() {
  const { info } = useMall();
  const [mapOpen, setMapOpen] = useState(false);
  const hours = info.hours.everyday ?? `${info.hours.weekdays} / ${info.hours.weekends}`;

  const copyWifi = () => {
    navigator.clipboard?.writeText(info.wifiPassword).catch(() => {});
    toast.success(`Пароль Wi-Fi «${info.wifiSsid}» скопійовано`, {
      description: info.wifiPassword,
    });
  };

  return (
    <div className="mt-5 grid grid-cols-2 gap-2.5 px-5">
      <InfoCard icon={<IconChip icon={Clock} size="sm" />} label="Графік роботи" value={hours} />
      <InfoCard icon={<IconChip icon={MapPin} size="sm" />} label="Адреса" value={info.address.split(",")[0]} onClick={() => setMapOpen(true)} />
      <InfoCard
        icon={<IconChip icon={Phone} size="sm" />}
        label="Контакти"
        value={info.contact.phoneGeneral}
        href={`tel:${info.contact.phoneGeneral}`}
      />
      <InfoCard
        icon={<IconChip icon={Wifi} size="sm" />}
        label={
          <span className="flex items-center gap-1">
            Безкоштовний Wi-Fi <Copy size={10} />
          </span>
        }
        value={info.wifiSsid}
        onClick={copyWifi}
      />
      <InfoCard
        icon={<IconChip icon={SquareParking} size="sm" />}
        label="Паркінг"
        value={`${info.parkingCapacity.toLocaleString("uk-UA")} місць`}
        href="/parking"
      />
      <AddressMapDialog open={mapOpen} onOpenChange={setMapOpen} />
    </div>
  );
}
