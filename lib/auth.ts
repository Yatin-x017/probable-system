import { cookies } from "next/headers";

export type StudioUser = { id: string; role: "owner" | "collaborator" | "viewer" };
export async function getCurrentUser(): Promise<StudioUser | null> {
  // TODO(backend): replace the development owner with the authenticated session user.
  if (process.env.NODE_ENV !== "production") return { id: "[owner id]", role: "owner" };
  const session = (await cookies()).get("yats-studio-session")?.value;
  return session === "owner" ? { id: "[owner id]", role: "owner" } : null;
}
