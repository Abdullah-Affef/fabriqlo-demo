"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, User, Heart, Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart";
import { useUIStore } from "@/store/ui";
import { cn } from "@/lib/utils";

const navItems = [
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
      { title: "Tops", href: "/shop?category=tops&gender=men" },
      { title: "Bottoms", href: "/shop?category=bottoms&gender=men" },
      { title: "Outerwear", href: "/shop?category=outerwear&gender=men" },
      { title: "Shoes", href: "/shop?category=shoes&gender=men" },
      { title: "Accessories", href: "/shop?category=accessories&gender=men" },
    ],
  },
  {
    title: "Women",
    href: "/categories/women",
    children: [
      { title: "Tops", href: "/shop?category=tops&gender=women" },
      { title: "Bottoms", href: "/shop?category=bottoms&gender=women" },
      { title: "Dresses", href: "/shop?category=dresses&gender=women" },
      { title: "Outerwear", href: "/shop?category=outerwear&gender=women" },
      { title: "Shoes", href: "/shop?category=shoes&gender=women" },
    ],
  },
  {
    title: "Kids",
    href: "/categories/kids",
  },
  {
    title: "Sale",
    href: "/shop?sale=true",
  },
];

export function Navbar() {
  const pathname = usePathname();
  const { openSearch, toggleMobileMenu } = useUIStore();
  const { items, openCart } = useCartStore();
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const cartCount = items.reduce((acc, i) => acc + i.quantity, 0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setActiveMega(null);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm dark:bg-gray-900/95"
          : "bg-transparent"
      )}
    >
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <button
            className="lg:hidden p-2 -ml-2"
            onClick={toggleMobileMenu}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>

          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl lg:text-3xl font-bold tracking-tight text-fabriqlo-black dark:text-white">
              FABRIQLO
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.title}
                className="relative"
                onMouseEnter={() => setActiveMega(item.title)}
                onMouseLeave={() => setActiveMega(null)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "px-4 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-1",
                    pathname === item.href
                      ? "text-fabriqlo-red"
                      : "text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
                  )}
                >
                  {item.title}
                  {item.children && <ChevronDown className="h-3 w-3" />}
                </Link>
                {item.children && (
                  <AnimatePresence>
                    {activeMega === item.title && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-1 w-56 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200 dark:border-gray-800 p-2"
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.title}
                            href={child.href}
                            className="block px-4 py-2.5 text-sm text-gray-700 hover:text-fabriqlo-red hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800 rounded-lg transition-colors"
                          >
                            {child.title}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={openSearch}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </button>
            <Link
              href="/account/wishlist"
              className="hidden sm:flex p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="h-5 w-5" />
            </Link>
            <Link
              href="/account"
              className="hidden sm:flex p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Account"
            >
              <User className="h-5 w-5" />
            </Link>
            <button
              onClick={openCart}
              className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-fabriqlo-red text-white text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
