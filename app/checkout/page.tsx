"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CreditCard, Lock, ChevronDown, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getSubtotal, clearCart } = useCartStore();
  const [step, setStep] = useState<"shipping" | "payment" | "confirmation">("shipping");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    street: "",
    street2: "",
    city: "",
    state: "",
    zipCode: "",
    country: "US",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
    sameAsBilling: true,
  });

  const subtotal = getSubtotal();
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === "shipping") {
      setStep("payment");
      return;
    }
    if (step === "payment") {
      setLoading(true);
      await new Promise((r) => setTimeout(r, 1500));
      clearCart();
      setStep("confirmation");
      setLoading(false);
      toast.success("Order placed successfully!");
    }
  };

  if (items.length === 0 && step !== "confirmation") {
    return (
      <div className="max-w-3xl mx-auto px-4 py-32 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <Link href="/shop"><Button className="mt-4">Shop Now</Button></Link>
      </div>
    );
  }

  if (step === "confirmation") {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <div className="w-20 h-20 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto">
            <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold mt-6">Order Confirmed!</h1>
          <p className="text-gray-500 mt-2">Thank you for your purchase. You&apos;ll receive a confirmation email shortly.</p>
          <p className="text-sm text-gray-400 mt-2">Order #: FAB-{Date.now().toString(36).toUpperCase()}</p>
          <div className="flex gap-4 justify-center mt-8">
            <Link href="/account/orders"><Button variant="outline">View Orders</Button></Link>
            <Link href="/shop"><Button>Continue Shopping</Button></Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        <div className="lg:col-span-3">
          <div className="flex items-center gap-2 mb-8">
            <Link href="/cart" className="text-gray-400 hover:text-gray-600">
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <h1 className="text-2xl font-bold">Checkout</h1>
          </div>

          <div className="flex items-center gap-4 mb-8">
            {["shipping", "payment"].map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step === s ? "bg-fabriqlo-red text-white" : "bg-gray-200 dark:bg-gray-800 text-gray-500"}`}>
                  {i + 1}
                </div>
                <span className={`text-sm font-medium capitalize ${step === s ? "text-fabriqlo-black dark:text-white" : "text-gray-400"}`}>
                  {s === "shipping" ? "Shipping" : "Payment"}
                </span>
                {i === 0 && <ChevronDown className="h-4 w-4 text-gray-400 -rotate-90" />}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {step === "shipping" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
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
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone</Label>
                    <Input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Street Address</Label>
                  <Input value={form.street} onChange={(e) => setForm({ ...form, street: e.target.value })} required />
                </div>
                <div className="space-y-2">
                  <Label>Apartment, suite, etc. (optional)</Label>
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
                    <Label>ZIP Code</Label>
                    <Input value={form.zipCode} onChange={(e) => setForm({ ...form, zipCode: e.target.value })} required />
                  </div>
                </div>
                <Button type="submit" className="w-full h-12">
                  Continue to Payment
                </Button>
              </motion.div>
            )}

            {step === "payment" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800">
                  <p className="text-sm text-gray-500 mb-1">Shipping to</p>
                  <p className="font-medium">{form.firstName} {form.lastName}</p>
                  <p className="text-sm text-gray-500">{form.street}, {form.city}, {form.state} {form.zipCode}</p>
                </div>

                <div className="space-y-2">
                  <Label>Card Number</Label>
                  <div className="relative">
                    <Input
                      placeholder="4242 4242 4242 4242"
                      value={form.cardNumber}
                      onChange={(e) => setForm({ ...form, cardNumber: e.target.value })}
                      maxLength={19}
                      required
                      className="pl-10"
                    />
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Cardholder Name</Label>
                  <Input value={form.cardName} onChange={(e) => setForm({ ...form, cardName: e.target.value })} required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Expiry Date</Label>
                    <Input placeholder="MM/YY" value={form.expiry} onChange={(e) => setForm({ ...form, expiry: e.target.value })} maxLength={5} required />
                  </div>
                  <div className="space-y-2">
                    <Label>CVV</Label>
                    <Input placeholder="123" type="password" value={form.cvv} onChange={(e) => setForm({ ...form, cvv: e.target.value })} maxLength={4} required />
                  </div>
                </div>
                <p className="text-xs text-gray-400 flex items-center gap-1">
                  <Lock className="h-3 w-3" /> Your payment info is secure. This is a mock payment.
                </p>
                <Button type="submit" className="w-full h-12" disabled={loading}>
                  {loading ? (
                    "Processing..."
                  ) : (
                    <>Pay {formatPrice(total)}</>
                  )}
                </Button>
              </motion.div>
            )}
          </form>
        </div>

        <div className="lg:col-span-2">
          <div className="sticky top-24 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
            <h3 className="font-semibold mb-4">Order Summary</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-200 dark:bg-gray-700">
                    {item.image && <Image src={item.image} alt={item.name} fill className="object-cover" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium line-clamp-1">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.color} / {item.size} x{item.quantity}</p>
                    <p className="text-sm font-semibold">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-800 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Shipping</span>
                <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Tax</span>
                <span>{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-200 dark:border-gray-800">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
