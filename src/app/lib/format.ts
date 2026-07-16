export function formatCurrency(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function uid(prefix = "id"): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
}

export function getEffectivePrice(originalPrice: number, promoPrice: number | null): number {
  if (promoPrice != null && promoPrice > 0 && promoPrice < originalPrice) {
    return promoPrice;
  }
  return originalPrice;
}

export function getSavings(originalPrice: number, promoPrice: number | null): number {
  const effective = getEffectivePrice(originalPrice, promoPrice);
  return Math.max(0, originalPrice - effective);
}
