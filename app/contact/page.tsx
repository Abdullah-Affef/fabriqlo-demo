"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const faqs = [
  { q: "What is your return policy?", a: "We offer a 30-day return policy for unworn items in original packaging. Free returns on exchanges." },
  { q: "How long does shipping take?", a: "Standard shipping takes 5-7 business days. Express shipping takes 2-3 business days." },
  { q: "Do you ship internationally?", a: "Yes! We ship to over 50 countries worldwide. International delivery takes 7-14 business days." },
  { q: "How do I find my size?", a: "Check our size guide on each product page for detailed measurements and fit information." },
  { q: "Can I cancel my order?", a: "Orders can be cancelled within 1 hour of placement. Contact us immediately for assistance." },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setSent(true);
      toast.success("Message sent! We'll get back to you soon.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <span className="text-fabriqlo-red text-sm font-semibold uppercase tracking-[0.2em]">Get in Touch</span>
        <h1 className="text-4xl lg:text-5xl font-bold mt-4">Contact Us</h1>
        <p className="text-gray-500 mt-4 max-w-md mx-auto">
          Have a question, feedback, or just want to say hi? We&apos;d love to hear from you.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          {sent ? (
            <div className="p-8 rounded-2xl bg-green-50 dark:bg-green-900/20 text-center">
              <Send className="h-12 w-12 text-green-500 mx-auto" />
              <h3 className="text-xl font-bold mt-4">Message Sent!</h3>
              <p className="text-gray-500 mt-2">Thank you for reaching out. We&apos;ll respond within 24 hours.</p>
              <Button variant="outline" className="mt-4" onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }}>
                Send Another Message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Subject</Label>
                <Input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Message</Label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-fabriqlo-red resize-none"
                />
              </div>
              <Button type="submit" className="w-full h-12">
                <Send className="mr-2 h-4 w-4" /> Send Message
              </Button>
            </form>
          )}

          <div className="mt-12 space-y-4">
            {[
              { icon: MapPin, label: "Visit Us", value: "123 Fashion Avenue, New York, NY 10001" },
              { icon: Phone, label: "Call Us", value: "+1 (555) 123-4567" },
              { icon: Mail, label: "Email Us", value: "hello@fabriqlo.com" },
              { icon: Clock, label: "Hours", value: "Mon-Fri: 9AM - 6PM EST" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 text-sm">
                <item.icon className="h-5 w-5 text-fabriqlo-red flex-shrink-0" />
                <div>
                  <p className="font-medium">{item.label}</p>
                  <p className="text-gray-500">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="rounded-2xl overflow-hidden h-64 lg:h-full min-h-[300px] bg-gray-200 dark:bg-gray-800 flex items-center justify-center">
            <div className="text-center text-gray-400">
              <MapPin className="h-12 w-12 mx-auto" />
              <p className="mt-2 text-sm">Map placeholder</p>
              <p className="text-xs">123 Fashion Avenue, New York</p>
            </div>
          </div>

          <div className="mt-12">
            <h3 className="text-xl font-bold mb-6">Frequently Asked Questions</h3>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details key={faq.q} className="group">
                  <summary className="cursor-pointer font-medium text-sm py-3 flex items-center justify-between border-b border-gray-200 dark:border-gray-800">
                    {faq.q}
                    <span className="text-fabriqlo-red group-open:rotate-45 transition-transform text-lg leading-none">+</span>
                  </summary>
                  <p className="text-sm text-gray-500 py-3">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
