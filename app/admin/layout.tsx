"use client";

import { useSession } from "next-auth/react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  Tags,
  ShoppingCart,
  Users,
  Tag,
  Star,
  Warehouse,
  Settings,
  ChevronLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Categories", href: "/admin/categories", icon: Tags },
  { label: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Discounts", href: "/admin/discounts", icon: Tag },
  { label: "Reviews", href: "/admin/reviews", icon: Star },
  { label: "Inventory", href: "/admin/inventory", icon: Warehouse },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const isAdmin = (session?.user as any)?.role === "ADMIN";

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin w-8 h-8 border-2 border-fabriqlo-red border-t-transparent rounded-full" />
      </div>
    );
  }

  if (status === "unauthenticated" || !isAdmin) {
    router.push("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="flex">
        <aside className="hidden lg:flex w-64 flex-col fixed left-0 top-0 bottom-0 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 z-30">
          <div className="p-6 border-b border-gray-200 dark:border-gray-800">
            <Link href="/admin" className="text-xl font-bold tracking-tight">
              FABRIQLO
            </Link>
            <p className="text-xs text-gray-500 mt-1">Admin Panel</p>
          </div>
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors",
                    isActive
                      ? "bg-fabriqlo-red text-white"
                      : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="p-4 border-t border-gray-200 dark:border-gray-800">
            <Link href="/" className="flex items-center gap-2 text-sm text-gray-500 hover:text-fabriqlo-red transition-colors">
              <ChevronLeft className="h-4 w-4" /> Back to Store
            </Link>
          </div>
        </aside>
        <div className="flex-1 lg:pl-64">
          <main className="p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
