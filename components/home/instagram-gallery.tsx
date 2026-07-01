"use client";

import { motion } from "framer-motion";
import { Camera } from "lucide-react";

const images = [
  "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&q=80",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&q=80",
  "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&q=80",
  "https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=400&q=80",
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=80",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80",
];

export function InstagramGallery() {
  return (
    <section className="py-20 lg:py-32">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-12"
        >
          <div>
            <span className="text-fabriqlo-red text-sm font-semibold uppercase tracking-[0.2em]">
              @Fabriqlo
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-fabriqlo-black dark:text-white">
              Follow Us on Instagram
            </h2>
          </div>
          <a
            href="#"
            className="hidden sm:flex items-center gap-2 text-fabriqlo-red font-medium hover:gap-3 transition-all"
          >
            <Camera className="h-5 w-5" /> Follow Us
          </a>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {images.map((src, i) => (
            <motion.a
              key={i}
              href="#"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.03 }}
              className="relative aspect-square rounded-xl overflow-hidden group"
            >
              <img
                src={src}
                alt={`Instagram ${i + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-fabriqlo-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Camera className="h-8 w-8 text-white" />
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-fabriqlo-red font-medium"
          >
            <Camera className="h-5 w-5" /> Follow Us @Fabriqlo
          </a>
        </div>
      </div>
    </section>
  );
}
