"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { DollarSign, Package, ShoppingCart, Users, TrendingUp, TrendingDown } from "lucide-react";

const statsCards = [
  { label: "Total Revenue", value: "$48,250", change: "+12.5%", icon: DollarSign, up: true },
  { label: "Total Orders", value: "1,342", change: "+8.2%", icon: ShoppingCart, up: true },
  { label: "Total Products", value: "486", change: "+3.1%", icon: Package, up: true },
  { label: "Total Users", value: "2,847", change: "+15.3%", icon: Users, up: true },
];

const recentOrders = [
  { id: "#FAB-A1B2C", customer: "Alex Martinez", status: "Delivered", total: "$245.00", date: "2 hours ago" },
  { id: "#FAB-D3E4F", customer: "Sarah Chen", status: "Processing", total: "$129.00", date: "5 hours ago" },
  { id: "#FAB-G5H6I", customer: "James Wilson", status: "Shipped", total: "$89.00", date: "1 day ago" },
  { id: "#FAB-J7K8L", customer: "Emily R.", status: "Pending", total: "$312.00", date: "2 days ago" },
  { id: "#FAB-M9N0O", customer: "David Kim", status: "Delivered", total: "$178.00", date: "2 days ago" },
];

export default function AdminDashboard() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="text-2xl lg:text-3xl font-bold mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsCards.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-fabriqlo-red/10 dark:bg-fabriqlo-red/20 flex items-center justify-center">
                <stat.icon className="h-6 w-6 text-fabriqlo-red" />
              </div>
              <span className={`flex items-center gap-1 text-xs font-medium ${stat.up ? "text-green-600" : "text-red-600"}`}>
                {stat.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold mt-4">{stat.value}</p>
            <p className="text-sm text-gray-500">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
          <h2 className="font-semibold text-lg mb-4">Recent Orders</h2>
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-800 last:border-0">
                <div>
                  <p className="text-sm font-medium">{order.customer}</p>
                  <p className="text-xs text-gray-500">{order.id} • {order.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{order.total}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    order.status === "Delivered" ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300" :
                    order.status === "Processing" ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300" :
                    order.status === "Shipped" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300" :
                    "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
          <h2 className="font-semibold text-lg mb-4">Recent Users</h2>
          <div className="space-y-3">
            {[
              { name: "Alex Martinez", email: "alex@example.com", date: "Just now" },
              { name: "Sarah Chen", email: "sarah@example.com", date: "1 hour ago" },
              { name: "James Wilson", email: "james@example.com", date: "3 hours ago" },
              { name: "Emily Rodriguez", email: "emily@example.com", date: "1 day ago" },
              { name: "David Kim", email: "david@example.com", date: "2 days ago" },
            ].map((user) => (
              <div key={user.email} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-800 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-fabriqlo-red/10 flex items-center justify-center text-xs font-medium text-fabriqlo-red">
                    {user.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-400">{user.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
