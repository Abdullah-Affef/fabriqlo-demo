"use client";

import { useState, useEffect, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Share2,
  ShoppingBag,
  Zap,
  Star,
  Minus,
  Plus,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Check,
  Ruler,
  Truck,
  RotateCcw,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/product/product-card";
import { formatPrice, cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { toast } from "sonner";
import type { ProductCardData } from "@/types";

interface Variant {
  id: string;
  color: string;
  colorHex: string | null;
  size: string;
  sku: string;
  stock: number;
  priceOverride: number | null;
}

interface ProductImage {
  id: string;
  url: string;
  alt: string | null;
  order: number;
  variantId: string | null;
}

interface Review {
  id: string;
  rating: number;
  title: string | null;
  comment: string | null;
  createdAt: string;
  user: { name: string | null; image: string | null };
}

interface ProductData {
  id: string;
  name: string;
  slug: string;
  description: string;
  brand: string | null;
  basePrice: number;
  discount: number;
  material: string | null;
  fit: string | null;
  careInstructions: string | null;
  tags: string[];
  category: { name: string; slug: string };
  images: ProductImage[];
  variants: Variant[];
  reviews: Review[];
}

const sizeChart = {
  mens: [
    { size: "XS", chest: "34-36", waist: "28-30", hip: "34-36" },
    { size: "S", chest: "36-38", waist: "30-32", hip: "36-38" },
    { size: "M", chest: "38-40", waist: "32-34", hip: "38-40" },
    { size: "L", chest: "40-42", waist: "34-36", hip: "40-42" },
    { size: "XL", chest: "42-44", waist: "36-38", hip: "42-44" },
    { size: "XXL", chest: "44-46", waist: "38-40", hip: "44-46" },
  ],
};

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { addItem, openCart } = useCartStore();
  const { isInWishlist, addItem: addWishlist, removeItem: removeWishlist } = useWishlistStore();

  const [product, setProduct] = useState<ProductData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [showLightbox, setShowLightbox] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState<ProductCardData[]>([]);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/products?search=${slug}&limit=1`);
        const data = await res.json();
        if (data.products?.[0]) {
          const fullRes = await fetch(`/api/products/${slug}`);
          const fullData = await fullRes.json();
          setProduct(fullData.product || fullData);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [slug]);

  useEffect(() => {
    if (product) {
      const colors = [...new Set(product.variants.map((v) => v.color))];
      if (colors.length > 0 && !selectedColor) setSelectedColor(colors[0]);
      if (!selectedSize) {
        const availSizes = product.variants
          .filter((v) => v.color === selectedColor && v.stock > 0)
          .map((v) => v.size);
        if (availSizes.length > 0) setSelectedSize(availSizes[0]);
      }
    }
  }, [product, selectedColor]);

  // Fetch related
  useEffect(() => {
    if (product) {
      fetch(`/api/products?category=${product.category.slug}&limit=4`)
        .then((r) => r.json())
        .then((data) => setRelatedProducts(data.products?.filter((p: any) => p.id !== product.id) || []))
        .catch(() => {});
    }
  }, [product]);

  if (loading) {
    return (
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-pulse grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="aspect-[3/4] bg-gray-200 dark:bg-gray-800 rounded-2xl" />
          <div className="space-y-4">
            <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-1/4" />
            <div className="h-8 bg-gray-200 dark:bg-gray-800 rounded w-3/4" />
            <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded w-1/3" />
            <div className="h-20 bg-gray-200 dark:bg-gray-800 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-32">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <Link href="/shop" className="text-fabriqlo-red mt-4 inline-block">Back to shop</Link>
      </div>
    );
  }

  const colors = [...new Map(product.variants.map((v) => [v.color, v])).values()];
  const colorImages = product.images.filter((img) => !img.variantId || product.variants.some((v) => v.id === img.variantId && v.color === selectedColor));
  const displayImages = colorImages.length > 0 ? colorImages : product.images;
  const currentVariant = product.variants.find((v) => v.color === selectedColor && v.size === selectedSize);
  const availableSizes = product.variants.filter((v) => v.color === selectedColor && v.stock > 0).map((v) => v.size);
  const maxQuantity = currentVariant?.stock || 0;
  const price = currentVariant?.priceOverride || product.basePrice;
  const discountedPrice = price * (1 - product.discount / 100);
  const avgRating = product.reviews.length > 0
    ? product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length
    : 0;
  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (!currentVariant || maxQuantity === 0) return;
    addItem({
      id: crypto.randomUUID(),
      productId: product.id,
      variantId: currentVariant.id,
      name: product.name,
      price: discountedPrice,
      image: displayImages[0]?.url || "",
      color: selectedColor,
      size: selectedSize,
      quantity,
      maxQuantity,
      slug: product.slug,
    });
    setAddedToCart(true);
    toast.success("Added to cart!");
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setTimeout(() => openCart(), 100);
  };

  return (
    <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:text-fabriqlo-red">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-fabriqlo-red">Shop</Link>
        <span>/</span>
        <Link href={`/categories/${product.category.slug}`} className="hover:text-fabriqlo-red">{product.category.name}</Link>
        <span>/</span>
        <span className="text-gray-900 dark:text-gray-100 truncate">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
        {/* Image Gallery */}
        <div className="space-y-4">
          <motion.div
            className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 cursor-crosshair group"
            onClick={() => setShowLightbox(true)}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={selectedImage}
                src={displayImages[selectedImage]?.url || "/images/placeholder.svg"}
                alt={product.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            {product.discount > 0 && (
              <Badge className="absolute top-4 left-4 text-sm px-3 py-1">-{product.discount}%</Badge>
            )}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
            <button
              onClick={(e) => { e.stopPropagation(); setSelectedImage((i) => Math.max(0, i - 1)); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setSelectedImage((i) => Math.min(displayImages.length - 1, i + 1)); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>

          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
            {displayImages.map((img, i) => (
              <button
                key={img.id}
                onClick={() => setSelectedImage(i)}
                className={cn(
                  "flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all",
                  selectedImage === i
                    ? "border-fabriqlo-red"
                    : "border-transparent hover:border-gray-300 dark:hover:border-gray-600"
                )}
              >
                <img src={img.url} alt={img.alt || ""} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div>
            <p className="text-sm text-fabriqlo-red font-medium uppercase tracking-wider">
              {product.brand || product.category.name}
            </p>
            <h1 className="text-2xl lg:text-4xl font-bold mt-1 text-fabriqlo-black dark:text-white">
              {product.name}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-4 w-4",
                    i < Math.round(avgRating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300 dark:text-gray-600"
                  )}
                />
              ))}
            </div>
            <span className="text-sm text-gray-500">
              ({product.reviews.length} reviews)
            </span>
            <span className="text-sm text-gray-400">|</span>
            <span className="text-sm text-gray-500">SKU: {currentVariant?.sku || "—"}</span>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-fabriqlo-black dark:text-white">
              {formatPrice(discountedPrice)}
            </span>
            {product.discount > 0 && (
              <span className="text-lg text-gray-400 line-through">{formatPrice(price)}</span>
            )}
          </div>

          {maxQuantity > 0 && maxQuantity <= 5 && (
            <p className="text-sm text-amber-600 font-medium">Only {maxQuantity} left in stock</p>
          )}

          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold">Color: <span className="font-normal text-gray-500">{selectedColor}</span></span>
              </div>
              <div className="flex flex-wrap gap-3">
                {colors.map((v) => {
                  const isOutOfStock = !product.variants.some((v2) => v2.color === v.color && v2.stock > 0);
                  return (
                    <button
                      key={v.color}
                      onClick={() => {
                        setSelectedColor(v.color);
                        setSelectedSize("");
                        const availSizes = product.variants.filter((v2) => v2.color === v.color && v2.stock > 0).map((v2) => v2.size);
                        if (availSizes.length > 0) setSelectedSize(availSizes[0]);
                      }}
                      disabled={isOutOfStock}
                      className={cn(
                        "relative w-10 h-10 rounded-full border-2 transition-all",
                        selectedColor === v.color ? "border-fabriqlo-red scale-110" : "border-gray-300 dark:border-gray-600",
                        isOutOfStock && "opacity-30 cursor-not-allowed"
                      )}
                      title={v.color}
                    >
                      <span
                        className="absolute inset-1 rounded-full"
                        style={{ backgroundColor: v.colorHex || "#ccc" }}
                      />
                      {selectedColor === v.color && (
                        <Check className="absolute inset-0 m-auto h-4 w-4 text-white drop-shadow-md" />
                      )}
                      {isOutOfStock && (
                        <span className="absolute inset-0 flex items-center justify-center">
                          <span className="w-full h-0.5 bg-gray-400 rotate-45 absolute" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold">Size: <span className="font-normal text-gray-500">{selectedSize || "Select"}</span></span>
                <button
                  onClick={() => setShowSizeGuide(true)}
                  className="text-sm text-fabriqlo-red hover:underline flex items-center gap-1"
                >
                  <Ruler className="h-3.5 w-3.5" /> Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {["XS", "S", "M", "L", "XL", "XXL"].map((size) => {
                  const isAvailable = availableSizes.includes(size);
                  return (
                    <button
                      key={size}
                      onClick={() => isAvailable && setSelectedSize(size)}
                      disabled={!isAvailable}
                      className={cn(
                        "min-w-[3.5rem] h-10 px-4 rounded-lg border text-sm font-medium transition-all",
                        selectedSize === size
                          ? "bg-fabriqlo-red text-white border-fabriqlo-red"
                          : isAvailable
                            ? "border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-fabriqlo-red"
                            : "border-gray-200 dark:border-gray-700 text-gray-300 dark:text-gray-600 line-through cursor-not-allowed"
                      )}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <span className="text-sm font-semibold block mb-3">Quantity</span>
              <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-xl w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors rounded-l-xl"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Math.min(parseInt(e.target.value) || 1, maxQuantity || 99)))}
                  className="w-16 text-center border-x border-gray-300 dark:border-gray-600 py-3 text-sm font-medium bg-transparent outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <button
                  onClick={() => setQuantity(Math.min(maxQuantity || 99, quantity + 1))}
                  className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors rounded-r-xl"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              size="lg"
              className="flex-1 h-14 text-base"
              disabled={maxQuantity === 0}
              onClick={handleAddToCart}
            >
              <ShoppingBag className="mr-2 h-5 w-5" />
              {maxQuantity === 0 ? "Out of Stock" : "Add to Cart"}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-14 text-base"
              disabled={maxQuantity === 0}
              onClick={handleBuyNow}
            >
              <Zap className="mr-2 h-5 w-5" />
              Buy Now
            </Button>
            <button
              onClick={() => wishlisted ? removeWishlist(product.id) : addWishlist({
                id: product.id,
                productId: product.id,
                name: product.name,
                price: discountedPrice,
                image: displayImages[0]?.url || "",
                slug: product.slug,
              })}
              className="h-14 w-14 flex items-center justify-center rounded-xl border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <Heart className={cn("h-5 w-5", wishlisted && "fill-fabriqlo-red text-fabriqlo-red")} />
            </button>
            <button className="h-14 w-14 flex items-center justify-center rounded-xl border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <Share2 className="h-5 w-5" />
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200 dark:border-gray-800">
            {[
              { icon: Truck, label: "Free shipping", desc: "On orders over $100" },
              { icon: RotateCcw, label: "Easy returns", desc: "30-day return policy" },
              { icon: Shield, label: "Secure checkout", desc: "SSL encrypted" },
            ].map((f) => (
              <div key={f.label} className="text-center">
                <f.icon className="h-5 w-5 mx-auto text-fabriqlo-red" />
                <p className="text-xs font-medium mt-1">{f.label}</p>
                <p className="text-xs text-gray-400">{f.desc}</p>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
            <details className="group" open>
              <summary className="flex items-center justify-between cursor-pointer font-semibold text-sm py-3">
                Description
                <ChevronDown className="h-4 w-4 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mt-2">
                {product.description}
              </p>
            </details>
            {(product.material || product.fit || product.careInstructions) && (
              <details className="group">
                <summary className="flex items-center justify-between cursor-pointer font-semibold text-sm py-3 border-t border-gray-200 dark:border-gray-800">
                  Specifications
                  <ChevronDown className="h-4 w-4 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="space-y-2 mt-2 text-sm">
                  {product.material && <p><span className="font-medium">Material:</span> {product.material}</p>}
                  {product.fit && <p><span className="font-medium">Fit:</span> {product.fit}</p>}
                  {product.careInstructions && <p><span className="font-medium">Care:</span> {product.careInstructions}</p>}
                </div>
              </details>
            )}
            <details className="group">
              <summary className="flex items-center justify-between cursor-pointer font-semibold text-sm py-3 border-t border-gray-200 dark:border-gray-800">
                Reviews ({product.reviews.length})
                <ChevronDown className="h-4 w-4 group-open:rotate-180 transition-transform" />
              </summary>
              <div className="space-y-4 mt-4">
                {product.reviews.length === 0 ? (
                  <p className="text-sm text-gray-500">No reviews yet.</p>
                ) : (
                  product.reviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-200 dark:border-gray-800 pb-4">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs font-medium">
                          {review.user.name?.[0] || "U"}
                        </div>
                        <span className="text-sm font-medium">{review.user.name || "Anonymous"}</span>
                        <div className="flex gap-0.5 ml-1">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      {review.title && <p className="text-sm font-medium">{review.title}</p>}
                      {review.comment && <p className="text-sm text-gray-500 mt-1">{review.comment}</p>}
                    </div>
                  ))
                )}
              </div>
            </details>
            <details className="group">
              <summary className="flex items-center justify-between cursor-pointer font-semibold text-sm py-3 border-t border-gray-200 dark:border-gray-800">
                Shipping & Returns
                <ChevronDown className="h-4 w-4 group-open:rotate-180 transition-transform" />
              </summary>
              <div className="text-sm text-gray-500 mt-2 space-y-2">
                <p>Free standard shipping on all orders over $100. Express shipping available for $12.99.</p>
                <p>30-day return policy for unworn items in original packaging. Free returns on exchanges.</p>
              </div>
            </details>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 lg:mt-32">
          <h2 className="text-2xl lg:text-3xl font-bold mb-8 text-fabriqlo-black dark:text-white">
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {relatedProducts.slice(0, 4).map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* Size Guide Modal */}
      <Modal isOpen={showSizeGuide} onClose={() => setShowSizeGuide(false)} title="Size Guide" size="lg">
        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-800">
                  <th className="text-left py-3 px-4 font-semibold">Size</th>
                  <th className="text-left py-3 px-4 font-semibold">Chest (in)</th>
                  <th className="text-left py-3 px-4 font-semibold">Waist (in)</th>
                  <th className="text-left py-3 px-4 font-semibold">Hip (in)</th>
                </tr>
              </thead>
              <tbody>
                {sizeChart.mens.map((row) => (
                  <tr key={row.size} className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-3 px-4 font-medium">{row.size}</td>
                    <td className="py-3 px-4 text-gray-500">{row.chest}</td>
                    <td className="py-3 px-4 text-gray-500">{row.waist}</td>
                    <td className="py-3 px-4 text-gray-500">{row.hip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-4">Measurements may vary by style. For the best fit, refer to our detailed size guide.</p>
        </div>
      </Modal>

      {/* Lightbox */}
      <Modal isOpen={showLightbox} onClose={() => setShowLightbox(false)} size="full">
        <div className="relative aspect-[3/4] max-h-[80vh]">
          <img
            src={displayImages[selectedImage]?.url || "/images/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-contain"
          />
          <button
            onClick={() => setSelectedImage((i) => Math.max(0, i - 1))}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/80 flex items-center justify-center"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={() => setSelectedImage((i) => Math.min(displayImages.length - 1, i + 1))}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/80 flex items-center justify-center"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      </Modal>

      {/* Mobile sticky cart */}
      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 p-4 lg:hidden z-30">
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <p className="font-semibold">{formatPrice(discountedPrice)}</p>
            <p className="text-xs text-gray-500">{maxQuantity > 0 ? "In Stock" : "Out of Stock"}</p>
          </div>
          <Button
            className="flex-1 h-12"
            disabled={maxQuantity === 0}
            onClick={handleAddToCart}
          >
            <ShoppingBag className="mr-2 h-4 w-4" /> Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
