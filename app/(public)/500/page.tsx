import { ErrorPage } from "@/components/site/error-page";
import { getForcedState } from "@/lib/forced-state";
export default async function Page500({ searchParams }: { searchParams: Promise<{ state?: string }> }) {
  const state = await getForcedState(searchParams);
  return <ErrorPage kind={state === "script-failed" ? "script-failed" : "500"} />;
}
