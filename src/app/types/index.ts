export type ProductStatus = "available" | "on_order" | "unavailable";

export interface ProductImage {
  id: string;
  url: string;
  isPrimary: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  brand: string;
  sku: string;
  description: string;
  originalPrice: number;
  promoPrice: number | null;
  installment: string;
  status: ProductStatus;
  images: ProductImage[];
  featured: boolean;
  bestSeller: boolean;
  onSale: boolean;
  rating: number;
  reviewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
  image: string | null;
  order: number;
}

export interface StoreSettings {
  storeName: string;
  logo: string | null;
  whatsapp: string;
  instagram: string;
  facebook: string;
  address: string;
  businessHours: string;
  tagline: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface AuthSession {
  username: string;
  loggedInAt: string;
}
