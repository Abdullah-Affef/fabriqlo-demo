"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ProductGrid } from "@/components/product/product-grid";
import type { ProductCardData } from "@/types";

interface ProductsSectionProps {
  title: string;
  subtitle: string;
  filter?: Record<string, any>;
  limit?: number;
}

export function ProductsSection({ title, subtitle, filter, limit = 8 }: ProductsSectionProps) {
  const [products, setProducts] = useState<ProductCardData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams();
    if (filter) {
      Object.entries(filter).forEach(([key, value]) => params.set(key, String(value)));
    }
    params.set("limit", String(limit));

    fetch(`/api/products?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [JSON.stringify(filter), limit]);

  return (
    <section className="py-20 lg:py-32">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <span className="text-fabriqlo-red text-sm font-semibold uppercase tracking-[0.2em]">
              {subtitle}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-fabriqlo-black dark:text-white">
              {title}
            </h2>
          </div>
          <a
            href="/shop"
            className="hidden sm:inline-flex items-center text-sm font-medium text-fabriqlo-red hover:underline"
          >
            View All
          </a>
        </motion.div>
        <ProductGrid products={products} isLoading={loading} />
      </div>
    </section>
  );
}
