import type { Role, ProductStatus, OrderStatus } from "@prisma/client";

export interface SessionUser {
  id: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role: Role;
}

export interface NavItem {
  title: string;
  href: string;
  children?: NavItem[];
}

export interface ProductCardData {
  id: string;
  name: string;
  slug: string;
  basePrice: number;
  discount: number;
  category: { name: string; slug: string };
  images: { url: string; alt: string | null }[];
  variants: { color: string; colorHex: string | null; stock: number }[];
  reviews: { rating: number }[];
  status: ProductStatus;
}

export interface CartItemData {
  id: string;
  productId: string;
  variantId: string | null;
  quantity: number;
  product: {
    id: string;
    name: string;
    slug: string;
    basePrice: number;
    discount: number;
    images: { url: string }[];
  };
  variant: {
    color: string;
    colorHex: string | null;
    size: string;
    stock: number;
    sku: string;
  } | null;
}

export interface OrderData {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  total: number;
  subtotal: number;
  shippingCost: number;
  tax: number;
  discount: number;
  createdAt: Date;
  items: {
    id: string;
    name: string;
    price: number;
    quantity: number;
    image: string | null;
    sku: string | null;
  }[];
}
