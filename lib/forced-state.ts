export type ForcedState = "default" | "expired" | "failed" | "errors" | "sending" | "declined" | "timeout" | "processing" | "empty" | "loading" | "no-permission" | "wrong-password" | "session-expired" | "duplicate" | "delayed" | string;
export async function getForcedState(searchParams: Promise<{ state?: string }> | { state?: string }): Promise<ForcedState> {
  const params = await searchParams;
  return params.state ?? "default";
}
