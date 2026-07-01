"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const initialCategories = [
  { id: "1", name: "Men", products: 120 },
  { id: "2", name: "Women", products: 145 },
  { id: "3", name: "Kids", products: 56 },
  { id: "4", name: "Shoes", products: 89 },
  { id: "5", name: "Accessories", products: 76 },
];

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState(initialCategories);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [name, setName] = useState("");

  const handleSave = () => {
    if (editing) {
      setCategories(categories.map((c) => c.id === editing ? { ...c, name } : c));
      toast.success("Category updated");
    } else {
      setCategories([...categories, { id: String(Date.now()), name, products: 0 }]);
      toast.success("Category created");
    }
    setShowForm(false);
    setName("");
    setEditing(null);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Categories</h1>
        <Button onClick={() => { setEditing(null); setName(""); setShowForm(true); }}>
          <Plus className="h-4 w-4 mr-1" /> Add Category
        </Button>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
              <th className="text-left p-4 font-semibold">Name</th>
              <th className="text-left p-4 font-semibold">Products</th>
              <th className="text-right p-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <td className="p-4 font-medium">{cat.name}</td>
                <td className="p-4 text-gray-500">{cat.products}</td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button onClick={() => { setEditing(cat.id); setName(cat.name); setShowForm(true); }} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"><Edit className="h-4 w-4" /></button>
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-red-500"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title={editing ? "Edit Category" : "Add Category"}>
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <Label>Category Name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter category name" />
          </div>
          <Button className="w-full" onClick={handleSave}>{editing ? "Update" : "Create"} Category</Button>
        </div>
      </Modal>
    </motion.div>
  );
}
