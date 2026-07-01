"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Globe, MessageCircle, Camera, Play, BriefcaseBusiness } from "lucide-react";

const footerLinks = {
  shop: {
    title: "Shop",
    links: [
      { label: "Men", href: "/categories/men" },
      { label: "Women", href: "/categories/women" },
      { label: "Kids", href: "/categories/kids" },
      { label: "Shoes", href: "/shop?category=shoes" },
      { label: "Accessories", href: "/shop?category=accessories" },
      { label: "Sale", href: "/shop?sale=true" },
    ],
  },
  help: {
    title: "Help",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "Shipping & Returns", href: "/contact" },
      { label: "Size Guide", href: "/contact" },
      { label: "FAQ", href: "/contact" },
      { label: "Track Order", href: "/account/orders" },
    ],
  },
  about: {
    title: "About",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Sustainability", href: "/about" },
      { label: "Careers", href: "/about" },
      { label: "Press", href: "/about" },
    ],
  },
};

export function Footer() {
  return (
    <footer className="bg-fabriqlo-black text-white">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <Link href="/" className="text-2xl font-bold tracking-tight">
              FABRIQLO
            </Link>
            <p className="mt-4 text-gray-400 text-sm max-w-sm leading-relaxed">
              Premium fashion for the modern individual. Discover curated collections
              that blend timeless style with contemporary design.
            </p>
            <div className="flex gap-3 mt-6">
              {[Globe, MessageCircle, Camera, Play, BriefcaseBusiness].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-fabriqlo-red transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </div>
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Fabriqlo. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
