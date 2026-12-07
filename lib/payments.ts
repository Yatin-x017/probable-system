export type CheckoutDetails = { ref: string; amount: number; label: string };
export async function createOrder(details: CheckoutDetails) { console.info("TODO(backend): create Razorpay order", details); return { id: `mock_${details.ref}`, amount: details.amount }; }
export async function openCheckout(details: CheckoutDetails) { await createOrder(details); console.info("TODO(backend): open hosted checkout", details); return `/thanks?ref=${encodeURIComponent(details.ref)}`; }
