"use client";

import { Toaster } from "sonner";

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      richColors
      closeButton
      duration={3500}
      offset={{ top: 72, right: 16 }}
      mobileOffset={{ top: 72, left: 16, right: 16 }}
      toastOptions={{
        style: {
          fontSize: "14px",
          fontWeight: 500,
          borderRadius: "12px",
          padding: "14px 16px",
          boxShadow:
            "0 10px 25px -5px rgba(15, 23, 42, 0.12), 0 4px 10px -6px rgba(15, 23, 42, 0.08)",
        },
      }}
    />
  );
}
