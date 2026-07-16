export const STORAGE_KEYS = {
  products: "elite_store_products",
  categories: "elite_store_categories",
  settings: "elite_store_settings",
  cart: "elite_store_cart",
  auth: "elite_store_auth",
} as const;

export const ADMIN_CREDENTIALS = {
  username: "elite",
  password: "elite2026",
} as const;

export const STATUS_LABELS = {
  available: "Disponível",
  on_order: "Sob Encomenda",
  unavailable: "Indisponível",
} as const;

export const CATEGORY_ICONS = [
  "Smartphone",
  "Watch",
  "Headphones",
  "Laptop",
  "Gamepad2",
  "Camera",
  "Package",
  "Monitor",
  "Sparkles",
  "Shirt",
  "Home",
  "Speaker",
] as const;
