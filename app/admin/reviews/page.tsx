"use client";

import { motion } from "framer-motion";
import { Star, Trash2 } from "lucide-react";

const reviews = [
  { id: "1", product: "Classic Hoodie", user: "Alex M.", rating: 5, comment: "Amazing quality! Perfect fit.", date: "2 days ago" },
  { id: "2", product: "Slim Fit Jeans", user: "Sarah C.", rating: 4, comment: "Great jeans, true to size.", date: "5 days ago" },
  { id: "3", product: "Summer Dress", user: "Emily R.", rating: 5, comment: "Love this dress! So comfortable.", date: "1 week ago" },
  { id: "4", product: "Leather Sneakers", user: "James W.", rating: 3, comment: "Nice shoes but runs small.", date: "2 weeks ago" },
];

export default function AdminReviewsPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="text-2xl font-bold mb-6">Reviews</h1>
      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium">{review.product}</span>
                  <span className="text-xs text-gray-400">by {review.user}</span>
                </div>
                <div className="flex gap-0.5 mt-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300 dark:text-gray-600"}`} />
                  ))}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{review.comment}</p>
                <p className="text-xs text-gray-400 mt-2">{review.date}</p>
              </div>
              <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
