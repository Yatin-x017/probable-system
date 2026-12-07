"use client";

import { LiquidAccordion, type LiquidAccordionItem } from "@/components/site/liquid-accordion";

export function FaqAccordion({
  questions,
  items,
  defaultOpen = 0,
}: {
  questions?: string[];
  items?: LiquidAccordionItem[];
  defaultOpen?: number | null;
}) {
  const resolvedItems: LiquidAccordionItem[] =
    items ??
    (questions ?? []).map((question, idx) => ({
      id: `faq-${idx}`,
      question,
      answer: "[answer]",
    }));

  return (
    <div className="faq-shell">
      <LiquidAccordion items={resolvedItems} defaultOpen={defaultOpen} tone="light" headingLevel={3} />
    </div>
  );
}
