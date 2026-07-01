"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] lg:min-h-screen flex items-center overflow-hidden bg-fabriqlo-black">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-fabriqlo-black via-fabriqlo-black/70 to-transparent z-10" />
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1920&q=80')",
            filter: "brightness(0.7)",
          }}
        />
      </div>

      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-fabriqlo-red/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-20 right-20 w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px]" />

      <div className="relative z-20 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block text-fabriqlo-red text-sm font-semibold uppercase tracking-[0.2em] mb-6">
              New Season Collection
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-white leading-[0.9] tracking-tight"
          >
            DEFINE YOUR
            <br />
            <span className="text-fabriqlo-red">STYLE</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-6 text-lg sm:text-xl text-gray-300 max-w-lg leading-relaxed"
          >
            Premium streetwear crafted for those who dare to stand out. Explore our latest
            collection of bold, timeless fashion.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <Link href="/shop">
              <Button
                size="xl"
                className="bg-fabriqlo-red hover:bg-red-700 text-white text-base min-w-[180px]"
              >
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/categories/men">
              <Button
                size="xl"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 text-base min-w-[180px]"
              >
                Explore Collections
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-16 flex items-center gap-12"
          >
            {[
              { value: "500+", label: "Products" },
              { value: "50K+", label: "Customers" },
              { value: "4.9", label: "Rating" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-gray-400">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
