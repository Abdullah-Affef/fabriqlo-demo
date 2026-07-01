"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const categories = [
  { name: "Men", slug: "men", image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&q=80", count: "200+" },
  { name: "Women", slug: "women", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80", count: "250+" },
  { name: "Kids", slug: "kids", image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=800&q=80", count: "100+" },
  { name: "Shoes", slug: "shoes", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80", count: "150+" },
  { name: "Accessories", slug: "accessories", image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800&q=80", count: "80+" },
  { name: "New Arrivals", slug: "new-arrivals", image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80", count: "60+" },
];

export default function CategoriesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <span className="text-fabriqlo-red text-sm font-semibold uppercase tracking-[0.2em]">Browse</span>
        <h1 className="text-4xl lg:text-5xl font-bold mt-4">All Categories</h1>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Link
              href={`/categories/${cat.slug}`}
              className="group block relative h-80 rounded-2xl overflow-hidden"
            >
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white">{cat.name}</h3>
                <p className="text-sm text-gray-300 mt-1">{cat.count} products</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
