"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export function CookieNote({ forceOpen = false }: { forceOpen?: boolean }) {
  const [visible, setVisible] = useState(forceOpen);

  useEffect(() => {
    if (forceOpen) {
      setVisible(true);
      return;
    }
    const hasChoice = document.cookie.split("; ").some((c) => c.startsWith("yats-cookie-consent="));
    if (!hasChoice) {
      setVisible(true);
    }
  }, [forceOpen]);

  function choose(value: "accepted" | "declined") {
    document.cookie = `yats-cookie-consent=${value}; path=/; max-age=31536000; SameSite=Lax`;
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside className="cookie-note glass" role="region" aria-label="cookie preferences">
      <div className="cookie-copy">
        <strong>plain words on cookies</strong>
        <p>
          Essential session cookies keep forms working. Optional analytics stay off unless you allow them.{" "}
          <Link href="/privacy">privacy</Link>
        </p>
      </div>
      <div className="cookie-actions">
        <button type="button" className="cookie-btn secondary" onClick={() => choose("declined")}>
          decline
        </button>
        <button type="button" className="cookie-btn primary" onClick={() => choose("accepted")}>
          accept
        </button>
      </div>
    </aside>
  );
}
