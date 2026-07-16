import type { CartItem, Product, StoreSettings } from "@/app/types";
import { formatCurrency, getEffectivePrice } from "./format";

export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, "");
  const normalized = digits.startsWith("55") ? digits : `55${digits}`;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export function buildOrderMessage(
  items: Array<{ product: Product; quantity: number }>,
  settings: StoreSettings,
): string {
  const lines = items.map(({ product, quantity }) => {
    const price = getEffectivePrice(product.originalPrice, product.promoPrice);
    return `• ${product.name}\nQuantidade: ${quantity}\nPreço: ${formatCurrency(price)}`;
  });

  const total = items.reduce((sum, { product, quantity }) => {
    return sum + getEffectivePrice(product.originalPrice, product.promoPrice) * quantity;
  }, 0);

  return [
    "Olá!",
    "",
    "Gostaria de solicitar orçamento dos seguintes produtos:",
    "",
    ...lines.flatMap((line, index) => (index === 0 ? [line] : ["", line])),
    "",
    `Total:`,
    formatCurrency(total),
    "",
    "Obrigado.",
    "",
    `— Pedido via ${settings.storeName}`,
  ].join("\n");
}

export function buildProductMessage(product: Product, quantity: number, settings: StoreSettings): string {
  return buildOrderMessage([{ product, quantity }], settings);
}

export function resolveCartProducts(
  cart: CartItem[],
  products: Product[],
): Array<{ product: Product; quantity: number }> {
  return cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return { product, quantity: item.quantity };
    })
    .filter((item): item is { product: Product; quantity: number } => item != null);
}
