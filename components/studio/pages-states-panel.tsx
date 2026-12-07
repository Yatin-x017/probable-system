"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { PageGroup, RegistryEntry } from "@/lib/page-registry";
import { pageGroups } from "@/lib/page-registry";

export function PagesStatesPanel({ entries }: { entries: RegistryEntry[] }) {
  const [group, setGroup] = useState<PageGroup | "all">("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(
    () =>
      entries.filter(
        (entry) =>
          (group === "all" || entry.group === group) &&
          `${entry.label} ${entry.route}`.toLowerCase().includes(query.toLowerCase())
      ),
    [entries, group, query]
  );

  const pageCount = entries.filter((e) => e.kind === "page").length;
  const stateCount = entries.filter((e) => e.kind === "state").length;

  return (
    <section id="pages-and-states" className="glass-card admin-panel registry-panel">
      <header className="registry-heading">
        <h2>pages and states</h2>
        <span>{pageCount} pages · {stateCount} states</span>
      </header>

      <div className="registry-groups" role="group" aria-label="filter by group">
        {pageGroups.map((item) => (
          <button
            key={item}
            type="button"
            className={group === item ? "registry-group selected" : "registry-group"}
            aria-pressed={group === item}
            onClick={() => setGroup(item as PageGroup | "all")}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="registry-accordion">
        {pageGroups.map((item) => (
          <section key={item}>
            <button
              type="button"
              aria-expanded={group === item}
              onClick={() => setGroup(group === item ? "all" : (item as PageGroup | "all"))}
            >
              <span>{item}</span>
              <span>{item === "all" ? entries.length : entries.filter((e) => e.group === item).length}</span>
            </button>
            {group === item && <p>showing {item} pages and states below.</p>}
          </section>
        ))}
      </div>

      <label className="registry-search">
        search pages and routes
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="search by label or route"
        />
      </label>

      <p className="registry-count" aria-live="polite">
        {visible.length} results
      </p>

      <div className="registry-list">
        {visible.map((entry) => (
          <article className="registry-row" key={entry.id}>
            <div className="registry-copy">
              <strong>{entry.label.toLowerCase()}</strong>
              <small>
                {entry.route}
                {entry.state ? ` · state=${entry.state}` : ""}
              </small>
            </div>
            <span className={`registry-status ${entry.status}`}>{entry.status}</span>
            <div className="registry-actions">
              {(entry.kind === "page" || entry.status === "built") && (
                <Link className="registry-button" href={entry.route}>
                  open
                </Link>
              )}
              <Link className="registry-button secondary" href={`/preview/${entry.id}`} target="_blank" rel="noreferrer">
                preview
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
