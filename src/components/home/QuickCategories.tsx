import Link from "next/link";
import type { Category } from "@/types";
import { IconChip } from "@/components/ui-mall/IconChip";
import { getCategoryIcon } from "@/lib/category-icons";

export function QuickCategories({ categories }: { categories: Category[] }) {
  return (
    <div className="mt-5">
      <div className="mall-scroll flex gap-3 overflow-x-auto px-5 pb-1">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/stores?category=${category.id}`}
            className="flex w-[68px] shrink-0 flex-col items-center gap-1.5"
          >
            <IconChip icon={getCategoryIcon(category.icon)} size="lg" />
            <span
              className="text-center text-[11.5px] font-medium leading-tight"
              style={{ color: "var(--foreground)" }}
            >
              {category.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
