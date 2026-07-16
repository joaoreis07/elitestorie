import {
  Camera,
  Gamepad2,
  Headphones,
  Home,
  Laptop,
  Monitor,
  Package,
  Shirt,
  Smartphone,
  Sparkles,
  Speaker,
  Watch,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  Smartphone,
  Watch,
  Headphones,
  Laptop,
  Gamepad2,
  Camera,
  Package,
  Monitor,
  Sparkles,
  Shirt,
  Home,
  Speaker,
};

export function getCategoryIcon(name: string): LucideIcon {
  return map[name] ?? Package;
}
