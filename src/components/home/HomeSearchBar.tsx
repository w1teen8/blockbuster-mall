import Link from "next/link";
import { Search } from "lucide-react";

export function HomeSearchBar() {
  return (
    <Link
      href="/stores?focus=1"
      className="mx-5 mt-4 flex items-center gap-2.5 rounded-[var(--radius-button)] px-4 py-3"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      <Search size={18} style={{ color: "var(--muted-foreground)" }} />
      <span className="text-sm" style={{ color: "var(--muted-foreground)" }}>
        Пошук магазинів, брендів, ресторанів…
      </span>
    </Link>
  );
}
