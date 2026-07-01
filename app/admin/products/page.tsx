"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Search, Edit, MoreHorizontal, Eye, Trash2, Copy, Archive } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const initialProducts = [
  { id: "1", name: "Classic Hoodie", category: "Men", price: 89.99, stock: 45, status: "ACTIVE" },
  { id: "2", name: "Slim Fit Jeans", category: "Men", price: 79.99, stock: 32, status: "ACTIVE" },
  { id: "3", name: "Summer Dress", category: "Women", price: 69.99, stock: 0, status: "DRAFT" },
  { id: "4", name: "Leather Sneakers", category: "Shoes", price: 129.99, stock: 18, status: "ACTIVE" },
  { id: "5", name: "Denim Jacket", category: "Women", price: 149.99, stock: 7, status: "ACTIVE" },
];

export default function AdminProductsPage() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const statusVariant = (s: string): "default" | "success" | "secondary" | "warning" => {
    if (s === "ACTIVE") return "success";
    if (s === "DRAFT") return "secondary";
    return "warning";
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Products</h1>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="h-4 w-4 mr-1" /> Add Product
        </Button>
      </div>

      <div className="mb-6">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
                <th className="text-left p-4 font-semibold">Product</th>
                <th className="text-left p-4 font-semibold">Category</th>
                <th className="text-left p-4 font-semibold">Price</th>
                <th className="text-left p-4 font-semibold">Stock</th>
                <th className="text-left p-4 font-semibold">Status</th>
                <th className="text-right p-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <td className="p-4 font-medium">{p.name}</td>
                  <td className="p-4 text-gray-500">{p.category}</td>
                  <td className="p-4">${p.price.toFixed(2)}</td>
                  <td className="p-4">
                    <span className={p.stock === 0 ? "text-red-500" : p.stock < 10 ? "text-amber-500" : ""}>
                      {p.stock}
                    </span>
                  </td>
                  <td className="p-4">
                    <Badge variant={statusVariant(p.status)}>{p.status}</Badge>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"><Eye className="h-4 w-4" /></button>
                      <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"><Edit className="h-4 w-4" /></button>
                      <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"><Copy className="h-4 w-4" /></button>
                      <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-red-500"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title="Add Product" size="lg">
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Product Name</Label>
              <Input placeholder="Enter product name" />
            </div>
            <div className="space-y-2">
              <Label>Price</Label>
              <Input type="number" placeholder="0.00" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Description</Label>
            <textarea className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-fabriqlo-red resize-none" rows={3} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Category</Label>
              <select className="w-full h-10 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-3 text-sm outline-none focus:ring-2 focus:ring-fabriqlo-red">
                <option>Men</option>
                <option>Women</option>
                <option>Kids</option>
                <option>Shoes</option>
                <option>Accessories</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label>Discount (%)</Label>
              <Input type="number" placeholder="0" />
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <Button className="flex-1" onClick={() => { toast.success("Product created"); setShowForm(false); }}>Save Product</Button>
            <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </div>
      </Modal>
    </motion.div>
  );
}
