import Link from "next/link";
import { ChevronRight, Eye } from "lucide-react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  href?: string;
  actionLabel?: string;
}

export function SectionHeader({ title, subtitle, href, actionLabel = "Усі" }: SectionHeaderProps) {
  return (
    <div className="flex items-end justify-between px-5">
      <div>
        <h2 className="font-display flex items-center gap-2 text-xl leading-none" style={{ color: "var(--foreground)" }}>
          <Eye size={16} style={{ color: "var(--primary)" }} strokeWidth={2.5} />
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1.5 text-[13px]" style={{ color: "var(--muted-foreground)" }}>
            {subtitle}
          </p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className="flex items-center gap-0.5 text-[13px] font-medium"
          style={{ color: "var(--primary)" }}
        >
          {actionLabel}
          <ChevronRight size={15} />
        </Link>
      )}
    </div>
  );
}
