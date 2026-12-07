"use client";
import { useState } from "react";
import { openCheckout } from "@/lib/payments";
export function PayButton({ refId }: {refId:string}) { const [busy,setBusy]=useState(false); async function pay(){setBusy(true); const href=await openCheckout({ref:refId,amount:25000,label:"website deposit"}); window.location.assign(href);} return <button className="button button-primary" onClick={pay} disabled={busy}>{busy?"opening checkout…":"pay ₹ 25,000"}</button>; }
