"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const initialCoupons = [
  { id: "1", code: "WELCOME10", discount: 10, type: "percentage", uses: 45, maxUses: 100, active: true },
  { id: "2", code: "SUMMER50", discount: 50, type: "percentage", uses: 23, maxUses: 50, active: true },
  { id: "3", code: "FREESHIP", discount: 100, type: "free_shipping", uses: 67, maxUses: 200, active: true },
  { id: "4", code: "FLASH20", discount: 20, type: "percentage", uses: 89, maxUses: 100, active: false },
];

export default function AdminDiscountsPage() {
  const [coupons, setCoupons] = useState(initialCoupons);
  const [showForm, setShowForm] = useState(false);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Discounts & Coupons</h1>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="h-4 w-4 mr-1" /> Add Coupon
        </Button>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
              <th className="text-left p-4 font-semibold">Code</th>
              <th className="text-left p-4 font-semibold">Discount</th>
              <th className="text-left p-4 font-semibold">Type</th>
              <th className="text-left p-4 font-semibold">Used</th>
              <th className="text-left p-4 font-semibold">Status</th>
              <th className="text-right p-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {coupons.map((c) => (
              <tr key={c.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <td className="p-4 font-mono font-medium">{c.code}</td>
                <td className="p-4">{c.type === "free_shipping" ? "Free Shipping" : `${c.discount}%`}</td>
                <td className="p-4 capitalize text-gray-500">{c.type.replace("_", " ")}</td>
                <td className="p-4">{c.uses}/{c.maxUses}</td>
                <td className="p-4">
                  <Badge variant={c.active ? "success" : "secondary"}>{c.active ? "Active" : "Inactive"}</Badge>
                </td>
                <td className="p-4 text-right">
                  <div className="flex justify-end gap-1">
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"><Edit className="h-4 w-4" /></button>
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-red-500"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title="Add Coupon">
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <Label>Coupon Code</Label>
            <Input placeholder="e.g. SAVE20" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Discount Value</Label>
              <Input type="number" placeholder="10" />
            </div>
            <div className="space-y-2">
              <Label>Type</Label>
              <select className="w-full h-10 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-3 text-sm outline-none">
                <option>Percentage</option>
                <option>Fixed Amount</option>
                <option>Free Shipping</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Max Uses</Label>
              <Input type="number" placeholder="100" />
            </div>
            <div className="space-y-2">
              <Label>Min Order Value</Label>
              <Input type="number" placeholder="0" />
            </div>
          </div>
          <Button className="w-full" onClick={() => { toast.success("Coupon created"); setShowForm(false); }}>Create Coupon</Button>
        </div>
      </Modal>
    </motion.div>
  );
}
