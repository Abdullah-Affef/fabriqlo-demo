"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, Plus, Trash2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Modal } from "@/components/ui/modal";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface Address {
  id: string;
  label: string | null;
  firstName: string;
  lastName: string;
  street: string;
  street2: string | null;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string | null;
  isDefault: boolean;
}

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    label: "",
    firstName: "",
    lastName: "",
    street: "",
    street2: "",
    city: "",
    state: "",
    zipCode: "",
    country: "US",
    phone: "",
    isDefault: false,
  });

  useEffect(() => {
    fetch("/api/account/addresses")
      .then((r) => r.json())
      .then((data) => {
        setAddresses(data.addresses || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const resetForm = () => {
    setForm({ label: "", firstName: "", lastName: "", street: "", street2: "", city: "", state: "", zipCode: "", country: "US", phone: "", isDefault: false });
    setEditingId(null);
  };

  const handleSave = async () => {
    try {
      const res = await fetch(`/api/account/addresses${editingId ? `/${editingId}` : ""}`, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        const data = await res.json();
        if (editingId) {
          setAddresses(addresses.map((a) => (a.id === editingId ? data.address : a)));
        } else {
          setAddresses([...addresses, data.address]);
        }
        toast.success(editingId ? "Address updated" : "Address added");
        setShowForm(false);
        resetForm();
      } else {
        toast.error("Failed to save address");
      }
    } catch {
      toast.error("Something went wrong");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/account/addresses/${id}`, { method: "DELETE" });
      if (res.ok) {
        setAddresses(addresses.filter((a) => a.id !== id));
        toast.success("Address deleted");
      }
    } catch {
      toast.error("Failed to delete address");
    }
  };

  if (loading) {
    return <div className="animate-pulse space-y-4">{[...Array(2)].map((_, i) => <div key={i} className="h-32 bg-gray-200 dark:bg-gray-800 rounded-2xl" />)}</div>;
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Addresses</h2>
        <Button size="sm" onClick={() => { resetForm(); setShowForm(true); }}>
          <Plus className="h-4 w-4 mr-1" /> Add Address
        </Button>
      </div>

      {addresses.length === 0 ? (
        <div className="text-center py-16">
          <MapPin className="h-16 w-16 mx-auto text-gray-300 dark:text-gray-600" />
          <h3 className="text-xl font-bold mt-4">No Addresses</h3>
          <p className="text-gray-500 mt-1">Add a shipping address to your account.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {addresses.map((addr) => (
            <div key={addr.id} className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{addr.firstName} {addr.lastName}</span>
                    {addr.isDefault && <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />}
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{addr.street}{addr.street2 ? `, ${addr.street2}` : ""}</p>
                  <p className="text-sm text-gray-500">{addr.city}, {addr.state} {addr.zipCode}</p>
                  {addr.phone && <p className="text-sm text-gray-500">{addr.phone}</p>}
                  {addr.label && <span className="inline-block mt-2 text-xs bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full">{addr.label}</span>}
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" onClick={() => { setForm({ label: addr.label || "", firstName: addr.firstName, lastName: addr.lastName, street: addr.street, street2: addr.street2 || "", city: addr.city, state: addr.state, zipCode: addr.zipCode, country: addr.country, phone: addr.phone || "", isDefault: addr.isDefault }); setEditingId(addr.id); setShowForm(true); }}>
                    Edit
                  </Button>
                  <button onClick={() => handleDelete(addr.id)} className="p-2 text-gray-400 hover:text-red-500">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={showForm} onClose={() => { setShowForm(false); resetForm(); }} title={editingId ? "Edit Address" : "Add Address"}>
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <Label>Label (optional)</Label>
            <Input placeholder="Home, Work, etc." value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>First Name</Label>
              <Input value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label>Last Name</Label>
              <Input value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} required />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Street</Label>
            <Input value={form.street} onChange={(e) => setForm({ ...form, street: e.target.value })} required />
          </div>
          <div className="space-y-2">
            <Label>Apartment, etc. (optional)</Label>
            <Input value={form.street2} onChange={(e) => setForm({ ...form, street2: e.target.value })} />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>City</Label>
              <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label>State</Label>
              <Input value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label>ZIP</Label>
              <Input value={form.zipCode} onChange={(e) => setForm({ ...form, zipCode: e.target.value })} required />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Phone (optional)</Label>
            <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.isDefault} onChange={(e) => setForm({ ...form, isDefault: e.target.checked })} className="rounded" />
            Set as default address
          </label>
          <Button className="w-full" onClick={handleSave}>{editingId ? "Update" : "Save"} Address</Button>
        </div>
      </Modal>
    </motion.div>
  );
}
