"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const collections = [
  {
    title: "Urban Edge",
    description: "Bold streetwear for the modern explorer",
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&q=80",
    link: "/shop?collection=urban-edge",
    color: "from-blue-900/80",
  },
  {
    title: "Minimal Luxe",
    description: "Clean lines, premium fabrics, timeless appeal",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
    link: "/shop?collection=minimal-luxe",
    color: "from-gray-900/80",
  },
  {
    title: "Sport Fusion",
    description: "Where athletic meets aesthetic",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
    link: "/shop?collection=sport-fusion",
    color: "from-red-900/80",
  },
];

export function FeaturedCollections() {
  return (
    <section className="py-20 lg:py-32 bg-fabriqlo-gray-50 dark:bg-fabriqlo-black">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-fabriqlo-red text-sm font-semibold uppercase tracking-[0.2em]">
            Curated For You
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 text-fabriqlo-black dark:text-white">
            Featured Collections
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {collections.map((collection, i) => (
            <motion.div
              key={collection.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <Link href={collection.link} className="group block relative h-96 md:h-[500px] rounded-2xl overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url('${collection.image}')` }}
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${collection.color} to-transparent`} />
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                  <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                    {collection.title}
                  </h3>
                  <p className="text-gray-300 text-sm mb-4">{collection.description}</p>
                  <span className="inline-flex items-center text-white text-sm font-medium group-hover:gap-3 transition-all gap-2">
                    Explore <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
