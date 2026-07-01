"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Package, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { formatPrice, formatDate } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import type { OrderData } from "@/types";

const statusColors: Record<string, "default" | "secondary" | "warning" | "success" | "danger"> = {
  PENDING: "warning",
  CONFIRMED: "default",
  PROCESSING: "default",
  SHIPPED: "default",
  DELIVERED: "success",
  CANCELLED: "danger",
  REFUNDED: "secondary",
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<OrderData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/account/orders")
      .then((r) => r.json())
      .then((data) => {
        setOrders(data.orders || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-32 rounded-xl" />
        ))}
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-16">
        <Package className="h-16 w-16 mx-auto text-gray-300 dark:text-gray-600" />
        <h2 className="text-xl font-bold mt-4">No Orders Yet</h2>
        <p className="text-gray-500 mt-1">Start shopping to see your orders here.</p>
        <Link href="/shop" className="text-fabriqlo-red font-medium mt-4 inline-block hover:underline">
          Browse Products
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h2 className="text-2xl font-bold mb-6">My Orders</h2>
      <div className="space-y-4">
        {orders.map((order) => (
          <Link
            key={order.id}
            href={`/account/orders/${order.id}`}
            className="block p-6 rounded-2xl border border-gray-200 dark:border-gray-800 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-semibold">{order.orderNumber}</p>
                <p className="text-sm text-gray-500 mt-1">{formatDate(new Date(order.createdAt))}</p>
                <p className="text-sm text-gray-500 mt-1">{order.items.length} item(s)</p>
              </div>
              <div className="text-right">
                <Badge variant={statusColors[order.status] || "default"}>
                  {order.status}
                </Badge>
                <p className="font-semibold mt-2">{formatPrice(order.total)}</p>
              </div>
            </div>
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
              <div className="flex gap-2">
                {order.items.slice(0, 4).map((item) => (
                  <div
                    key={item.id}
                    className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-xs font-medium"
                  >
                    {item.name.slice(0, 2)}
                  </div>
                ))}
                {order.items.length > 4 && (
                  <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-xs text-gray-500">
                    +{order.items.length - 4}
                  </div>
                )}
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </div>
          </Link>
        ))}
      </div>
    </motion.div>
  );
}
