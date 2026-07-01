"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { useWishlistStore } from "@/store/wishlist";
import { useCartStore } from "@/store/cart";
import type { ProductCardData } from "@/types";

interface ProductCardProps {
  product: ProductCardData;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { isInWishlist, addItem, removeItem } = useWishlistStore();
  const { addItem: addToCart } = useCartStore();
  const wishlisted = isInWishlist(product.id);

  const discountedPrice = product.basePrice * (1 - product.discount / 100);
  const avgRating =
    product.reviews.length > 0
      ? product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length
      : 0;
  const mainImage = product.images[0]?.url || "/images/placeholder.svg";
  const hoverImage = product.images[1]?.url || mainImage;
  const colors = [...new Set(product.variants.map((v) => v.colorHex).filter(Boolean))];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/shop/${product.slug}`} className="block">
        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 mb-3">
          <Image
            src={isHovered && hoverImage !== mainImage ? hoverImage : mainImage}
            alt={product.images[0]?.alt || product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {product.discount > 0 && (
            <div className="absolute top-3 left-3 bg-fabriqlo-red text-white text-xs font-bold px-2.5 py-1 rounded-full">
              -{product.discount}%
            </div>
          )}
          <button
            onClick={(e) => {
              e.preventDefault();
              wishlisted ? removeItem(product.id) : addItem({
                id: product.id,
                productId: product.id,
                name: product.name,
                price: product.basePrice,
                image: mainImage,
                slug: product.slug,
              });
            }}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 dark:bg-gray-900/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-white dark:hover:bg-gray-900"
          >
            <Heart
              className={cn("h-4 w-4", wishlisted && "fill-fabriqlo-red text-fabriqlo-red")}
            />
          </button>
          <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.preventDefault();
                addToCart({
                  id: crypto.randomUUID(),
                  productId: product.id,
                  variantId: null,
                  name: product.name,
                  price: discountedPrice,
                  image: mainImage,
                  color: "",
                  size: "",
                  quantity: 1,
                  maxQuantity: 10,
                  slug: product.slug,
                });
              }}
              className="w-full py-2.5 bg-fabriqlo-black/80 dark:bg-white/80 text-white dark:text-fabriqlo-black text-sm font-medium rounded-lg backdrop-blur-sm hover:bg-fabriqlo-black dark:hover:bg-white transition-colors flex items-center justify-center gap-2"
            >
              <ShoppingBag className="h-4 w-4" />
              Quick Add
            </button>
          </div>
        </div>
        <div className="space-y-1 px-1">
          <p className="text-xs text-gray-500 uppercase tracking-wider">{product.category.name}</p>
          <h3 className="font-medium text-sm leading-tight text-gray-900 dark:text-gray-100 line-clamp-1">
            {product.name}
          </h3>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm">{formatPrice(discountedPrice)}</span>
            {product.discount > 0 && (
              <span className="text-xs text-gray-400 line-through">
                {formatPrice(product.basePrice)}
              </span>
            )}
          </div>
          {avgRating > 0 && (
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              <span className="text-xs text-gray-500">{avgRating.toFixed(1)}</span>
            </div>
          )}
          {colors.length > 0 && (
            <div className="flex gap-1.5 pt-1">
              {colors.slice(0, 4).map((color, i) => (
                <span
                  key={i}
                  className="w-3.5 h-3.5 rounded-full border border-gray-300 dark:border-gray-600"
                  style={{ backgroundColor: color || undefined }}
                />
              ))}
              {colors.length > 4 && (
                <span className="text-xs text-gray-400">+{colors.length - 4}</span>
              )}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
