import { menuItems } from "@/data/menu";
import type { AddonLine } from "@/lib/types";

export function addonLinesFromDraft(addons: Record<string, number>): AddonLine[] {
  return Object.entries(addons).flatMap(([id, qty]) => {
    if (qty <= 0) return [];
    const item = menuItems.find((menuItem) => menuItem.id === id);
    if (!item || !item.available) return [];
    return [{ id: item.id, name: item.name, price: item.price, qty }];
  });
}

export function addonCount(addons: Record<string, number>): number {
  return Object.values(addons).reduce((sum, qty) => sum + Math.max(0, qty), 0);
}

export function addonSubtotal(addons: Record<string, number>): number {
  return addonLinesFromDraft(addons).reduce((sum, line) => sum + line.price * line.qty, 0);
}
