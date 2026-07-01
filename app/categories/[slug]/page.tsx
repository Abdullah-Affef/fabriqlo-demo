"use client";

import { use, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ProductGrid } from "@/components/product/product-grid";
import type { ProductCardData } from "@/types";

const categoryData: Record<string, { title: string; description: string; image: string; gender?: string }> = {
  men: { title: "Men", description: "Bold essentials for the modern man.", image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=1920&q=80" },
  women: { title: "Women", description: "Elegant meets edge. Curated for her.", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1920&q=80" },
  kids: { title: "Kids", description: "Playful styles for little ones.", image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=1920&q=80" },
  accessories: { title: "Accessories", description: "Complete your look with the perfect finishing touches.", image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=1920&q=80" },
  shoes: { title: "Shoes", description: "Step up your style game.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1920&q=80" },
  "new-arrivals": { title: "New Arrivals", description: "Fresh drops. Be the first to wear them.", image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1920&q=80" },
  sale: { title: "Sale", description: "Premium fashion at unbeatable prices.", image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&q=80" },
};

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [products, setProducts] = useState<ProductCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const catInfo = categoryData[slug] || { title: slug, description: "", image: "" };

  useEffect(() => {
    const params = new URLSearchParams();
    if (slug === "new-arrivals") params.set("sort", "newest");
    else if (slug === "sale") params.set("sale", "true");
    else params.set("category", slug);

    fetch(`/api/products?${params.toString()}&limit=20`)
      .then((r) => r.json())
      .then((data) => {
        setProducts(data.products || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slug]);

  return (
    <div>
      <section className="relative h-[40vh] lg:h-[50vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${catInfo.image}')` }} />
        <div className="absolute inset-0 bg-fabriqlo-black/50" />
        <div className="relative z-10 text-center px-4">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-bold text-white">
            {catInfo.title}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-4 text-lg text-gray-200 max-w-md mx-auto">
            {catInfo.description}
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-6">
            <nav className="flex items-center justify-center gap-2 text-sm text-gray-300">
              <Link href="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <span className="text-white">{catInfo.title}</span>
            </nav>
          </motion.div>
        </div>
      </section>

      <section className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <ProductGrid products={products} isLoading={loading} />
      </section>
    </div>
  );
}
