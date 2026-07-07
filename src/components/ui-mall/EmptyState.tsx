import type { LucideIcon } from "lucide-react";
import { IconChip } from "@/components/ui-mall/IconChip";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 px-8 py-16 text-center">
      <IconChip icon={icon} size="lg" tone="muted" />
      <div className="space-y-1">
        <p className="font-medium" style={{ color: "var(--foreground)" }}>
          {title}
        </p>
        {description && (
          <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}
