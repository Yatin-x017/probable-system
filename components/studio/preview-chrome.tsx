"use client";
import { useState } from "react";
import type { RegistryEntry } from "@/lib/page-registry";

export function PreviewChrome({ entry, index, total, previous, next }: { entry: RegistryEntry; index: number; total: number; previous: string; next: string }) {
  const [viewport, setViewport] = useState<"desktop"|"mobile">(entry.viewport === "mobile" ? "mobile" : "desktop");
  return <main className="preview-page"><header className="preview-toolbar" aria-label="Preview controls"><a className="preview-control" href="/studio/admin#pages-and-states">← admin</a><a className="preview-control" href={`/preview/${previous}`}>← previous</a><strong>{entry.label}, {index + 1} of {total}</strong><a className="preview-control" href={`/preview/${next}`}>next →</a><div className="preview-switch" aria-label="Preview viewport"><button aria-pressed={viewport === "desktop"} onClick={() => setViewport("desktop")}>desktop</button><button aria-pressed={viewport === "mobile"} onClick={() => setViewport("mobile")}>mobile</button></div></header><div className="preview-frame-wrap"><iframe title={`${entry.label} ${viewport} preview`} src={entry.route} className="preview-frame" style={{ width: viewport === "desktop" ? 1440 : 390, height: "calc(100vh - 110px)" }}/></div></main>;
}
