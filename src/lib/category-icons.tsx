import {
  Shirt,
  Footprints,
  Sparkles,
  Gem,
  Sofa,
  Baby,
  Smartphone,
  UtensilsCrossed,
  Ticket,
  Briefcase,
  ShoppingBasket,
  Cpu,
  Gamepad2,
  Tag,
  type LucideIcon,
} from "lucide-react";

export const CATEGORY_ICONS: Record<string, LucideIcon> = {
  Shirt,
  Footprints,
  Sparkles,
  Gem,
  Sofa,
  Baby,
  Smartphone,
  UtensilsCrossed,
  Ticket,
  Briefcase,
  ShoppingBasket,
  Cpu,
  Gamepad2,
};

export function getCategoryIcon(name: string): LucideIcon {
  return CATEGORY_ICONS[name] ?? Tag;
}
