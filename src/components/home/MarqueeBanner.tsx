import { Eye } from "lucide-react";

export function MarqueeBanner({ items }: { items: string[] }) {
  const loop = [...items, ...items];

  return (
    <div className="mt-6 overflow-hidden py-2.5" style={{ background: "var(--warning)" }}>
      <div className="mall-marquee-track flex w-max items-center gap-8 whitespace-nowrap">
        {loop.map((item, i) => (
          <span key={i} className="font-display flex items-center gap-2 text-sm font-bold" style={{ color: "#141414" }}>
            <Eye size={14} strokeWidth={2.5} />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
