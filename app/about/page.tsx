"use client";

import { motion } from "framer-motion";
import { Shield, Leaf, Heart, Award } from "lucide-react";

const timeline = [
  { year: "2020", title: "Founded", description: "Fabriqlo was born in New York City with a vision to redefine streetwear." },
  { year: "2021", title: "First Collection", description: "Launched our debut collection, selling out within 48 hours." },
  { year: "2022", title: "Global Reach", description: "Expanded to 20+ countries with international shipping." },
  { year: "2023", title: "Sustainability", description: "Committed to 100% sustainable packaging and ethical sourcing." },
  { year: "2024", title: "Community", description: "Reached 50K+ customers and built a thriving community." },
];

const values = [
  { icon: Award, title: "Quality First", desc: "Every piece is crafted with premium materials and meticulous attention to detail." },
  { icon: Leaf, title: "Sustainability", desc: "Committed to eco-friendly practices and sustainable fashion." },
  { icon: Heart, title: "Community", desc: "Building a community that celebrates individuality and self-expression." },
  { icon: Shield, title: "Integrity", desc: "Transparent practices, fair pricing, and honest craftsmanship." },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[50vh] lg:h-[60vh] flex items-center justify-center bg-fabriqlo-black">
        <div className="absolute inset-0 opacity-40 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&q=80')" }} />
        <div className="relative z-10 text-center px-4">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl font-bold text-white">
            Our Story
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-4 text-lg text-gray-300 max-w-lg mx-auto">
            Fashion is more than clothing — it&apos;s identity, confidence, and expression.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-2xl font-bold text-fabriqlo-black dark:text-white">Our Mission</h2>
              <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                To empower individuals to express their unique identity through premium, thoughtfully designed fashion
                that blends urban edge with timeless sophistication.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-2xl font-bold text-fabriqlo-black dark:text-white">Our Vision</h2>
              <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                To become the definitive destination for modern streetwear — where quality meets consciousness,
                and style meets substance.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-fabriqlo-gray-50 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="text-fabriqlo-red text-sm font-semibold uppercase tracking-[0.2em]">What We Stand For</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">Our Values</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center p-6">
                <v.icon className="h-10 w-10 text-fabriqlo-red mx-auto" />
                <h3 className="font-semibold mt-4 text-lg">{v.title}</h3>
                <p className="text-sm text-gray-500 mt-2">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 lg:py-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="text-fabriqlo-red text-sm font-semibold uppercase tracking-[0.2em]">Our Journey</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">Timeline</h2>
          </motion.div>
          <div className="space-y-8">
            {timeline.map((item, i) => (
              <motion.div key={item.year} initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-20 text-right">
                  <span className="text-fabriqlo-red font-bold text-lg">{item.year}</span>
                </div>
                <div className="w-px h-16 bg-fabriqlo-red relative">
                  <div className="absolute top-1 -left-1.5 w-3 h-3 rounded-full bg-fabriqlo-red" />
                </div>
                <div className="flex-1 pb-8">
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-gray-500 text-sm mt-1">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Promise */}
      <section className="py-20 bg-fabriqlo-black text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Shield className="h-16 w-16 mx-auto text-fabriqlo-red" />
            <h2 className="text-3xl md:text-4xl font-bold mt-6">Our Quality Promise</h2>
            <p className="text-gray-400 mt-4 text-lg leading-relaxed">
              Every Fabriqlo piece is backed by our commitment to premium quality. From material selection to final
              stitching, we ensure each garment meets the highest standards of craftsmanship and durability.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
