import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { STORAGE_KEYS } from "@/app/lib/constants";
import { slugify, uid } from "@/app/lib/format";
import { defaultCategories, defaultProducts, defaultSettings } from "@/app/lib/seed";
import { loadJSON, saveJSON } from "@/app/lib/storage";
import type { Category, Product, ProductStatus, StoreSettings } from "@/app/types";

interface StoreContextValue {
  ready: boolean;
  products: Product[];
  categories: Category[];
  settings: StoreSettings;
  getProduct: (idOrSlug: string) => Product | undefined;
  getCategory: (idOrSlug: string) => Category | undefined;
  saveProduct: (product: Omit<Product, "id" | "slug" | "createdAt" | "updatedAt"> & { id?: string }) => Product;
  updateProductStatus: (id: string, status: ProductStatus) => void;
  deleteProduct: (id: string) => void;
  saveCategory: (category: Omit<Category, "id" | "slug" | "order"> & { id?: string; order?: number }) => Category;
  deleteCategory: (id: string) => void;
  updateSettings: (next: StoreSettings) => void;
  stats: {
    totalProducts: number;
    totalCategories: number;
    activeProducts: number;
    unavailableProducts: number;
    onSaleProducts: number;
  };
}

const StoreContext = createContext<StoreContextValue | null>(null);

function ensureSeeded() {
  const products = loadJSON<Product[] | null>(STORAGE_KEYS.products, null);
  const categories = loadJSON<Category[] | null>(STORAGE_KEYS.categories, null);
  const settings = loadJSON<StoreSettings | null>(STORAGE_KEYS.settings, null);

  if (!products) saveJSON(STORAGE_KEYS.products, defaultProducts);
  if (!categories) saveJSON(STORAGE_KEYS.categories, defaultCategories);
  if (!settings) saveJSON(STORAGE_KEYS.settings, defaultSettings);

  return {
    products: products ?? defaultProducts,
    categories: categories ?? defaultCategories,
    settings: settings ?? defaultSettings,
  };
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [settings, setSettings] = useState<StoreSettings>(defaultSettings);

  useEffect(() => {
    const seeded = ensureSeeded();
    setProducts(seeded.products);
    setCategories(seeded.categories);
    setSettings(seeded.settings);
    setReady(true);
  }, []);

  const persistProducts = useCallback((next: Product[]) => {
    setProducts(next);
    saveJSON(STORAGE_KEYS.products, next);
  }, []);

  const persistCategories = useCallback((next: Category[]) => {
    setCategories(next);
    saveJSON(STORAGE_KEYS.categories, next);
  }, []);

  const getProduct = useCallback(
    (idOrSlug: string) => products.find((p) => p.id === idOrSlug || p.slug === idOrSlug),
    [products],
  );

  const getCategory = useCallback(
    (idOrSlug: string) => categories.find((c) => c.id === idOrSlug || c.slug === idOrSlug),
    [categories],
  );

  const saveProduct = useCallback(
    (input: Omit<Product, "id" | "slug" | "createdAt" | "updatedAt"> & { id?: string }) => {
      const now = new Date().toISOString();
      const existing = input.id ? products.find((p) => p.id === input.id) : undefined;
      const product: Product = {
        ...input,
        id: existing?.id ?? uid("prod"),
        slug: slugify(input.name) || uid("produto"),
        createdAt: existing?.createdAt ?? now,
        updatedAt: now,
        onSale: Boolean(input.promoPrice && input.promoPrice < input.originalPrice),
      };

      const next = existing
        ? products.map((p) => (p.id === existing.id ? product : p))
        : [product, ...products];
      persistProducts(next);
      return product;
    },
    [products, persistProducts],
  );

  const updateProductStatus = useCallback(
    (id: string, status: ProductStatus) => {
      const next = products.map((product) =>
        product.id === id
          ? { ...product, status, updatedAt: new Date().toISOString() }
          : product,
      );
      persistProducts(next);
    },
    [products, persistProducts],
  );

  const deleteProduct = useCallback(
    (id: string) => {
      persistProducts(products.filter((p) => p.id !== id));
    },
    [products, persistProducts],
  );

  const saveCategory = useCallback(
    (input: Omit<Category, "id" | "slug" | "order"> & { id?: string; order?: number }) => {
      const existing = input.id ? categories.find((c) => c.id === input.id) : undefined;
      const category: Category = {
        ...input,
        id: existing?.id ?? uid("cat"),
        slug: slugify(input.name) || uid("categoria"),
        order: input.order ?? existing?.order ?? categories.length + 1,
      };
      const next = existing
        ? categories.map((c) => (c.id === existing.id ? category : c))
        : [...categories, category];
      persistCategories(next.sort((a, b) => a.order - b.order));
      return category;
    },
    [categories, persistCategories],
  );

  const deleteCategory = useCallback(
    (id: string) => {
      persistCategories(categories.filter((c) => c.id !== id));
    },
    [categories, persistCategories],
  );

  const updateSettings = useCallback((next: StoreSettings) => {
    setSettings(next);
    saveJSON(STORAGE_KEYS.settings, next);
  }, []);

  const stats = useMemo(
    () => ({
      totalProducts: products.length,
      totalCategories: categories.length,
      activeProducts: products.filter((p) => p.status !== "unavailable").length,
      unavailableProducts: products.filter((p) => p.status === "unavailable").length,
      onSaleProducts: products.filter((p) => p.onSale).length,
    }),
    [products, categories],
  );

  const value = useMemo(
    () => ({
      ready,
      products,
      categories,
      settings,
      getProduct,
      getCategory,
      saveProduct,
      updateProductStatus,
      deleteProduct,
      saveCategory,
      deleteCategory,
      updateSettings,
      stats,
    }),
    [
      ready,
      products,
      categories,
      settings,
      getProduct,
      getCategory,
      saveProduct,
      updateProductStatus,
      deleteProduct,
      saveCategory,
      deleteCategory,
      updateSettings,
      stats,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
