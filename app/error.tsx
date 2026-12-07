"use client";
import { useEffect } from "react";
import { ErrorPage } from "@/components/site/error-page";
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return <div className="page-shell"><ErrorPage kind="500"/><button className="error-reset" onClick={reset}>try again</button></div>;
}
