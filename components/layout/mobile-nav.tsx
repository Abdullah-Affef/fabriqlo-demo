"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight, ChevronDown } from "lucide-react";
import { useUIStore } from "@/store/ui";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  { title: "Home", href: "/" },
  {
    title: "New Arrivals",
    href: "/shop?sort=newest",
    children: [
      { title: "Men's New In", href: "/categories/men" },
      { title: "Women's New In", href: "/categories/women" },
      { title: "Kids' New In", href: "/categories/kids" },
    ],
  },
  {
    title: "Men",
    href: "/categories/men",
    children: [
      { title: "All Men", href: "/categories/men" },
      { title: "Tops", href: "/shop?category=tops&gender=men" },
      { title: "Bottoms", href: "/shop?category=bottoms&gender=men" },
      { title: "Outerwear", href: "/shop?category=outerwear&gender=men" },
      { title: "Shoes", href: "/shop?category=shoes&gender=men" },
    ],
  },
  {
    title: "Women",
    href: "/categories/women",
    children: [
      { title: "All Women", href: "/categories/women" },
      { title: "Tops", href: "/shop?category=tops&gender=women" },
      { title: "Bottoms", href: "/shop?category=bottoms&gender=women" },
      { title: "Dresses", href: "/shop?category=dresses&gender=women" },
      { title: "Outerwear", href: "/shop?category=outerwear&gender=women" },
    ],
  },
  { title: "Kids", href: "/categories/kids" },
  { title: "Sale", href: "/shop?sale=true" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

export function MobileNav() {
  const { isMobileMenuOpen, closeMobileMenu } = useUIStore();
  const pathname = usePathname();
  const [expanded, setExpanded] = useState<string[]>([]);

  const toggleExpand = (title: string) => {
    setExpanded((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  return (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 lg:hidden"
            onClick={closeMobileMenu}
          />
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 left-0 bottom-0 w-80 bg-white dark:bg-gray-900 z-50 shadow-2xl lg:hidden overflow-y-auto"
          >
            <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
              <span className="text-xl font-bold">FABRIQLO</span>
              <button
                onClick={closeMobileMenu}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="p-4">
              {navItems.map((item) => {
                const isExpanded = expanded.includes(item.title);
                const isActive = pathname === item.href;
                return (
                  <div key={item.title}>
                    {item.children ? (
                      <button
                        onClick={() => toggleExpand(item.title)}
                        className={cn(
                          "w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                          isActive
                            ? "text-fabriqlo-red bg-red-50 dark:bg-red-900/20"
                            : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                        )}
                      >
                        {item.title}
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform",
                            isExpanded && "rotate-180"
                          )}
                        />
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={closeMobileMenu}
                        className={cn(
                          "block px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                          isActive
                            ? "text-fabriqlo-red bg-red-50 dark:bg-red-900/20"
                            : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                        )}
                      >
                        {item.title}
                      </Link>
                    )}
                    {item.children && (
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="ml-4 mt-1 space-y-1 border-l border-gray-200 dark:border-gray-800 pl-4">
                              {item.children.map((child) => (
                                <Link
                                  key={child.title}
                                  href={child.href}
                                  onClick={closeMobileMenu}
                                  className="block px-4 py-2.5 text-sm text-gray-600 dark:text-gray-400 hover:text-fabriqlo-red rounded-lg transition-colors"
                                >
                                  {child.title}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </div>
                );
              })}
            </nav>
            <div className="p-4 border-t border-gray-200 dark:border-gray-800">
              <Link
                href="/account"
                onClick={closeMobileMenu}
                className="block w-full px-4 py-3 text-center text-sm font-medium bg-fabriqlo-red text-white rounded-lg"
              >
                Sign In / Register
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
