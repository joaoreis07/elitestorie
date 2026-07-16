import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { STORAGE_KEYS } from "@/app/lib/constants";
import { getEffectivePrice } from "@/app/lib/format";
import { loadJSON, saveJSON } from "@/app/lib/storage";
import { resolveCartProducts } from "@/app/lib/whatsapp";
import type { CartItem, Product } from "@/app/types";
import { useStore } from "./StoreContext";

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (productId: string, quantity?: number) => void;
  removeItem: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  resolvedItems: Array<{ product: Product; quantity: number }>;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const { products } = useStore();
  const [items, setItems] = useState<CartItem[]>(() =>
    loadJSON<CartItem[]>(STORAGE_KEYS.cart, []),
  );
  const [isOpen, setIsOpen] = useState(false);

  const persist = useCallback((next: CartItem[]) => {
    setItems(next);
    saveJSON(STORAGE_KEYS.cart, next);
  }, []);

  const addItem = useCallback(
    (productId: string, quantity = 1) => {
      const existing = items.find((item) => item.productId === productId);
      const next = existing
        ? items.map((item) =>
            item.productId === productId
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          )
        : [...items, { productId, quantity }];
      persist(next);
      setIsOpen(true);
    },
    [items, persist],
  );

  const removeItem = useCallback(
    (productId: string) => {
      persist(items.filter((item) => item.productId !== productId));
    },
    [items, persist],
  );

  const setQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (quantity <= 0) {
        persist(items.filter((item) => item.productId !== productId));
        return;
      }
      persist(
        items.map((item) =>
          item.productId === productId ? { ...item, quantity } : item,
        ),
      );
    },
    [items, persist],
  );

  const clearCart = useCallback(() => persist([]), [persist]);

  const resolvedItems = useMemo(
    () => resolveCartProducts(items, products),
    [items, products],
  );

  const itemCount = useMemo(
    () => resolvedItems.reduce((sum, item) => sum + item.quantity, 0),
    [resolvedItems],
  );

  const subtotal = useMemo(
    () =>
      resolvedItems.reduce(
        (sum, { product, quantity }) =>
          sum + getEffectivePrice(product.originalPrice, product.promoPrice) * quantity,
        0,
      ),
    [resolvedItems],
  );

  const value = useMemo(
    () => ({
      items,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      toggleCart: () => setIsOpen((v) => !v),
      addItem,
      removeItem,
      setQuantity,
      clearCart,
      itemCount,
      subtotal,
      resolvedItems,
    }),
    [
      items,
      isOpen,
      addItem,
      removeItem,
      setQuantity,
      clearCart,
      itemCount,
      subtotal,
      resolvedItems,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
