"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Shield, Truck, RotateCcw, Award } from "lucide-react";

const features = [
  { icon: Shield, title: "Premium Quality", desc: "Handpicked materials & craftsmanship" },
  { icon: Truck, title: "Free Shipping", desc: "On orders over $100" },
  { icon: RotateCcw, title: "Easy Returns", desc: "30-day return policy" },
  { icon: Award, title: "Authentic", desc: "100% genuine products" },
];

export function BrandStory() {
  return (
    <section className="py-20 lg:py-32">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-fabriqlo-red text-sm font-semibold uppercase tracking-[0.2em]">
              Our Story
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 text-fabriqlo-black dark:text-white leading-tight">
              Fashion That Speaks
              <br />
              <span className="text-fabriqlo-red">Without Words</span>
            </h2>
            <p className="mt-6 text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
              Fabriqlo was born from a simple belief: clothing is more than fabric — it's identity.
              We craft premium streetwear that blends bold urban aesthetics with uncompromising quality,
              designed for those who express themselves through what they wear.
            </p>
            <p className="mt-4 text-gray-500 dark:text-gray-500 leading-relaxed">
              Every piece in our collection is thoughtfully designed, rigorously tested, and built to
              last. From the stitching to the fit, we obsess over every detail so you can focus on
              owning your look.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 mt-8 text-fabriqlo-red font-medium hover:gap-3 transition-all"
            >
              Read Our Story <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80"
                alt="Fabriqlo brand story"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-fabriqlo-red text-white p-6 rounded-2xl shadow-xl">
              <p className="text-3xl font-bold">2024</p>
              <p className="text-sm text-red-200">Founded</p>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6 rounded-2xl bg-fabriqlo-gray-50 dark:bg-gray-800/50"
            >
              <feature.icon className="h-8 w-8 text-fabriqlo-red mx-auto" />
              <h4 className="font-semibold mt-4 text-fabriqlo-black dark:text-white">{feature.title}</h4>
              <p className="text-sm text-gray-500 mt-1">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
