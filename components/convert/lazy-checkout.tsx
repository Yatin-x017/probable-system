"use client";

import dynamic from "next/dynamic";

export const LazyLiquidCheckout = dynamic(
  () => import("@/components/convert/checkout-view").then((mod) => mod.CheckoutView),
  {
    ssr: false,
    loading: () => (
      <div className="checkout-stage">
        <div className="glass-card loading-card" style={{ height: "214px" }} />
        <div className="glass-card loading-card" style={{ height: "380px" }} />
      </div>
    ),
  }
);
