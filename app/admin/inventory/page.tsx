"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const inventory = [
  { id: "1", product: "Classic Hoodie", sku: "CH-BLK-M", variant: "Black / M", stock: 45, lowStock: 10 },
  { id: "2", product: "Classic Hoodie", sku: "CH-BLK-L", variant: "Black / L", stock: 32, lowStock: 10 },
  { id: "3", product: "Slim Fit Jeans", sku: "SFJ-BLU-32", variant: "Blue / 32", stock: 8, lowStock: 10 },
  { id: "4", product: "Summer Dress", sku: "SD-RED-S", variant: "Red / S", stock: 0, lowStock: 10 },
  { id: "5", product: "Leather Sneakers", sku: "LS-WHT-42", variant: "White / 42", stock: 18, lowStock: 10 },
];

export default function AdminInventoryPage() {
  const [search, setSearch] = useState("");
  const filtered = inventory.filter((i) =>
    i.product.toLowerCase().includes(search.toLowerCase()) || i.sku.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="text-2xl font-bold mb-6">Inventory</h1>
      <div className="mb-6">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input placeholder="Search inventory..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
                <th className="text-left p-4 font-semibold">Product</th>
                <th className="text-left p-4 font-semibold">SKU</th>
                <th className="text-left p-4 font-semibold">Variant</th>
                <th className="text-left p-4 font-semibold">Stock</th>
                <th className="text-left p-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <td className="p-4 font-medium">{item.product}</td>
                  <td className="p-4 font-mono text-xs text-gray-500">{item.sku}</td>
                  <td className="p-4 text-gray-500">{item.variant}</td>
                  <td className="p-4">
                    <span className={item.stock === 0 ? "text-red-500 font-semibold" : item.stock <= item.lowStock ? "text-amber-500 font-semibold" : ""}>
                      {item.stock}
                    </span>
                  </td>
                  <td className="p-4">
                    <Badge variant={item.stock === 0 ? "danger" : item.stock <= item.lowStock ? "warning" : "success"}>
                      {item.stock === 0 ? "Out of Stock" : item.stock <= item.lowStock ? "Low Stock" : "In Stock"}
                    </Badge>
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
