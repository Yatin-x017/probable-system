import { ErrorPage } from "@/components/site/error-page";
import { getForcedState } from "@/lib/forced-state";
export default async function Page502({ searchParams }: { searchParams: Promise<{ state?: string }> }) {
  const state = await getForcedState(searchParams);
  return <ErrorPage kind={state === "payment-service-down" ? "payment-service-down" : "502"} />;
}
