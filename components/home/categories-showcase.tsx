"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const categories = [
  { name: "Men", image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&q=80", link: "/categories/men" },
  { name: "Women", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80", link: "/categories/women" },
  { name: "Kids", image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=600&q=80", link: "/categories/kids" },
  { name: "Shoes", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80", link: "/shop?category=shoes" },
  { name: "Accessories", image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&q=80", link: "/shop?category=accessories" },
  { name: "Sale", image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600&q=80", link: "/shop?sale=true" },
];

export function CategoriesShowcase() {
  return (
    <section className="py-20 lg:py-32">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-fabriqlo-red text-sm font-semibold uppercase tracking-[0.2em]">
            Categories
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 text-fabriqlo-black dark:text-white">
            Shop by Category
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                href={cat.link}
                className="group block relative aspect-[3/4] rounded-2xl overflow-hidden"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-bold text-lg">{cat.name}</h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
