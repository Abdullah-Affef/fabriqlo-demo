"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWishlistStore } from "@/store/wishlist";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";

export default function AccountWishlistPage() {
  const { items, removeItem } = useWishlistStore();
  const { addItem } = useCartStore();

  const moveToCart = (item: (typeof items)[0]) => {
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
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-16">
        <Heart className="h-16 w-16 mx-auto text-gray-300 dark:text-gray-600" />
        <h2 className="text-xl font-bold mt-4">Wishlist is Empty</h2>
        <p className="text-gray-500 mt-1">Save your favorite items here.</p>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h2 className="text-2xl font-bold mb-6">My Wishlist ({items.length})</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {items.map((item) => (
          <div key={item.id} className="flex gap-4 p-4 rounded-2xl border border-gray-200 dark:border-gray-800">
            <Link href={`/shop/${item.slug}`} className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-gray-800">
              {item.image && <Image src={item.image} alt={item.name} fill className="object-cover" />}
            </Link>
            <div className="flex-1 min-w-0">
              <Link href={`/shop/${item.slug}`} className="font-medium text-sm line-clamp-1 hover:text-fabriqlo-red">
                {item.name}
              </Link>
              <p className="text-sm font-semibold mt-1">{formatPrice(item.price)}</p>
              <div className="flex gap-2 mt-2">
                <Button size="sm" className="flex-1" onClick={() => moveToCart(item)}>
                  <ShoppingBag className="h-3 w-3 mr-1" /> Add to Cart
                </Button>
                <button onClick={() => removeItem(item.productId)} className="p-2 text-gray-400 hover:text-red-500">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
