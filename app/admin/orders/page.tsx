"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const initialOrders = [
  { id: "#FAB-A1B2C", customer: "Alex Martinez", date: "2024-01-15", items: 3, total: 245.00, status: "DELIVERED" },
  { id: "#FAB-D3E4F", customer: "Sarah Chen", date: "2024-01-14", items: 1, total: 129.00, status: "PROCESSING" },
  { id: "#FAB-G5H6I", customer: "James Wilson", date: "2024-01-13", items: 2, total: 89.00, status: "SHIPPED" },
  { id: "#FAB-J7K8L", customer: "Emily Rodriguez", date: "2024-01-12", items: 4, total: 312.00, status: "PENDING" },
  { id: "#FAB-M9N0O", customer: "David Kim", date: "2024-01-11", items: 2, total: 178.00, status: "CANCELLED" },
];

const statusColors: Record<string, "success" | "warning" | "default" | "danger"> = {
  DELIVERED: "success",
  PROCESSING: "warning",
  SHIPPED: "default",
  PENDING: "warning",
  CANCELLED: "danger",
};

export default function AdminOrdersPage() {
  const [search, setSearch] = useState("");
  const filtered = initialOrders.filter((o) =>
    o.customer.toLowerCase().includes(search.toLowerCase()) || o.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="text-2xl font-bold mb-6">Orders</h1>
      <div className="mb-6">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input placeholder="Search orders..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
      </div>
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
                <th className="text-left p-4 font-semibold">Order</th>
                <th className="text-left p-4 font-semibold">Customer</th>
                <th className="text-left p-4 font-semibold">Date</th>
                <th className="text-left p-4 font-semibold">Items</th>
                <th className="text-left p-4 font-semibold">Total</th>
                <th className="text-left p-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr key={order.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <td className="p-4 font-medium">{order.id}</td>
                  <td className="p-4">{order.customer}</td>
                  <td className="p-4 text-gray-500">{order.date}</td>
                  <td className="p-4">{order.items}</td>
                  <td className="p-4 font-semibold">${order.total.toFixed(2)}</td>
                  <td className="p-4">
                    <Badge variant={statusColors[order.status] || "default"}>{order.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
