import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getRegistryEntry, pageRegistry } from "@/lib/page-registry";
import { PreviewChrome } from "@/components/studio/preview-chrome";

export const metadata: Metadata = { robots: { index: false, follow: false } };
export default async function PagePreview({ params }: { params: Promise<{ id: string }> }) {
  const [{ id }, user] = await Promise.all([params, getCurrentUser()]);
  if (!user || user.role !== "owner") notFound();
  const entry = getRegistryEntry(id); if (!entry) notFound();
  const index = pageRegistry.findIndex(item => item.id === id);
  return <PreviewChrome entry={entry} index={index} total={pageRegistry.length} previous={pageRegistry[(index - 1 + pageRegistry.length) % pageRegistry.length].id} next={pageRegistry[(index + 1) % pageRegistry.length].id}/>;
}
