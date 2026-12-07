"use client";

import { useState } from "react";
import { LiquidCheckout } from "@/components/convert/liquid-checkout";
import { openCheckout } from "@/lib/payments";

export function CheckoutView({
  refId,
  initialProcessing = false,
  initialDuplicate = false,
}: {
  refId: string;
  initialProcessing?: boolean;
  initialDuplicate?: boolean;
}) {
  const [duplicateNotice, setDuplicateNotice] = useState(initialDuplicate);

  return (
    <div style={{ marginTop: "24px" }}>
      {duplicateNotice && (
        <div className="unsynced-banner" role="alert" style={{ maxWidth: "760px", margin: "0 auto 20px" }}>
          <span>payment is already in progress — extra click ignored so you are never charged twice.</span>
        </div>
      )}
      <LiquidCheckout
        amount={25000}
        currency="INR"
        locale="en-IN"
        merchant="yats"
        initialProcessing={initialProcessing}
        note="Design preview · production opens Razorpay hosted checkout"
        onPay={async () => {
          setDuplicateNotice(false);
          const href = await openCheckout({ ref: refId, amount: 25000, label: "website deposit" });
          window.setTimeout(() => {
            window.location.assign(href);
          }, 900);
        }}
      />
    </div>
  );
}
