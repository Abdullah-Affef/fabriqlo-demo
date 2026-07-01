"use client";

import { Toaster as SonnerToaster } from "sonner";

export function Toaster() {
  return (
    <SonnerToaster
      position="top-right"
      toastOptions={{
        style: {
          background: "white",
          color: "#111",
          border: "1px solid #e5e7eb",
        },
        className: "dark:bg-gray-900 dark:text-gray-100 dark:border-gray-800",
      }}
    />
  );
}
