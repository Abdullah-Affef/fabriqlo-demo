"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Trash2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWishlistStore } from "@/store/wishlist";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";

export default function WishlistPage() {
  const { items, removeItem } = useWishlistStore();
  const { addItem } = useCartStore();

  const moveToCart = (item: typeof items[0]) => {
    addItem({
      id: crypto.randomUUID(),
      productId: item.productId,
      variantId: null,
      name: item.name,
      price: item.price,
      image: item.image,
      color: "",
      size: "",
      quantity: 1,
      maxQuantity: 10,
      slug: item.slug,
    });
    toast.success("Added to cart!");
  };

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-32 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Heart className="h-20 w-20 mx-auto text-gray-300 dark:text-gray-600" />
          <h1 className="text-2xl font-bold mt-6">Your Wishlist is Empty</h1>
          <p className="text-gray-500 mt-2">Save items you love to your wishlist.</p>
          <Link href="/shop">
            <Button className="mt-8">
              <ArrowLeft className="mr-2 h-4 w-4" /> Explore Products
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold">My Wishlist ({items.length})</h1>
        <Link href="/shop">
          <Button variant="outline" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" /> Continue Shopping
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((item) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="group rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden"
          >
            <Link href={`/shop/${item.slug}`} className="relative aspect-[3/4] block bg-gray-100 dark:bg-gray-800">
              {item.image && (
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              )}
              <button
                onClick={(e) => { e.preventDefault(); removeItem(item.productId); }}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 className="h-4 w-4 text-red-500" />
              </button>
            </Link>
            <div className="p-4">
              <Link href={`/shop/${item.slug}`} className="font-medium text-sm line-clamp-1 hover:text-fabriqlo-red transition-colors">
                {item.name}
              </Link>
              <p className="text-sm font-semibold mt-1">{formatPrice(item.price)}</p>
              <Button size="sm" className="w-full mt-3" onClick={() => moveToCart(item)}>
                <ShoppingBag className="mr-2 h-4 w-4" /> Move to Cart
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
