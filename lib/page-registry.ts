export type PageGroup = "public" | "convert" | "client" | "studio" | "system";
export type RegistryEntry = {
  id: string;
  label: string;
  group: PageGroup;
  route: string;
  state?: string;
  kind: "page" | "state";
  status: "built" | "stub";
  viewport: "desktop" | "mobile" | "both";
  note?: string;
};

const pages: string[][] = [
  ["home", "home", "public", "/", "built"],
  ["work", "work", "public", "/work", "built"],
  ["work-detail", "work detail", "public", "/work/dr-telecommunication", "built"],
  ["services", "services", "public", "/services", "built"],
  ["care-plans", "care plans", "public", "/care-plans", "built"],
  ["about", "about", "public", "/about", "built"],
  ["hobbies", "hobbies", "public", "/hobbies", "built"],
  ["contact", "contact", "public", "/contact", "built"],
  ["privacy", "privacy", "public", "/privacy", "built"],
  ["terms", "terms", "public", "/terms", "built"],
  ["start", "start", "convert", "/start", "built"],
  ["start-sent", "start, sent", "convert", "/start/sent", "built"],
  ["start-failed", "start, send failed", "convert", "/start?state=failed", "built"],
  ["quote", "quote review", "convert", "/quote/demo", "built"],
  ["quote-expired", "quote expired", "convert", "/quote/demo?state=expired", "built"],
  ["checkout", "checkout summary", "convert", "/checkout/demo", "built"],
  ["checkout-declined", "card declined", "convert", "/checkout/demo?state=declined", "built"],
  ["checkout-timeout", "payment timed out", "convert", "/checkout/demo?state=timeout", "built"],
  ["thanks", "thanks, paid", "convert", "/thanks", "built"],
  ["client-login", "client login", "client", "/client/login", "built"],
  ["client-login-sent", "client link sent", "client", "/client/login/sent", "built"],
  ["client-progress", "client progress", "client", "/client/project-001", "built"],
  ["client-deliverables", "client deliverables", "client", "/client/project-001/deliverables", "built"],
  ["studio-login", "studio login", "studio", "/studio/login", "built"],
  ["studio-login-error", "studio login, wrong password", "studio", "/studio/login?state=wrong-password", "built"],
  ["crm", "crm", "studio", "/studio", "built"],
  ["ams", "ams", "studio", "/studio/ams", "built"],
  ["admin", "admin", "studio", "/studio/admin", "built"],
  ["cms", "cms", "studio", "/studio/cms", "built"],
  ["cold-mail", "cold mail", "studio", "/studio/cold-mail", "built"],
  ["revenue", "revenue tracker", "studio", "/studio/revenue", "built"],
  ["follow-ups", "follow-ups", "studio", "/studio/follow-ups", "built"],
  ["goals", "goals", "studio", "/studio/goals", "built"],
  ["crm-mobile", "crm mobile", "studio", "/studio", "built", "mobile"],
  ["ams-mobile", "ams mobile", "studio", "/studio/ams", "built", "mobile"],
  ["admin-mobile", "admin mobile", "studio", "/studio/admin", "built", "mobile"],
  ["not-found", "not found", "system", "/404", "built"],
  ["server-error", "server error", "system", "/500", "built"],
  ["bad-gateway", "bad gateway", "system", "/502", "built"],
  ["maintenance", "maintenance", "system", "/503", "built"],
  ["offline", "offline", "system", "/offline", "built"],
  ["map-main", "main state map", "studio", "/studio", "built"],
  ["map-public", "public state map", "public", "/", "built"],
  ["map-convert", "convert state map", "convert", "/start", "built"],
  ["map-errors", "errors state map", "system", "/404", "built"],
  ["map-studio", "studio state map", "studio", "/studio", "built"],
];

function page([id, label, group, route, status, viewport]: string[]): RegistryEntry {
  return {
    id,
    label,
    group: group as PageGroup,
    route,
    kind: "page",
    status: status as RegistryEntry["status"],
    viewport: (viewport as RegistryEntry["viewport"] | undefined) ?? "both",
  };
}

const stateRows: Array<[string, string, PageGroup, string, string?, RegistryEntry["status"]?]> = [
  ["work-empty", "work, empty", "public", "/work?state=empty", "empty", "built"],
  ["work-loading", "work, loading", "public", "/work?state=loading", "loading", "built"],
  ["work-load-failed", "work, load failed", "public", "/work?state=failed", "failed", "built"],
  ["link-states", "link states", "public", "/privacy", "links", "built"],
  ["link-moved", "link, moved or dead", "public", "/404", "moved", "built"],
  ["cookie-note", "cookie note", "public", "/?state=cookie", "cookie", "built"],
  ["start-field-errors", "start, field errors", "convert", "/start?state=errors", "errors", "built"],
  ["start-sending", "start, sending", "convert", "/start?state=sending", "sending", "built"],
  ["quote-expired-state", "quote, expired", "convert", "/quote/demo?state=expired", "expired", "built"],
  ["checkout-empty", "checkout, empty", "convert", "/checkout/demo?state=empty", "empty", "built"],
  ["checkout-processing", "checkout, processing", "convert", "/checkout/demo?state=processing", "processing", "built"],
  ["3d-secure", "3-d secure", "convert", "/checkout/demo/secure", "secure", "built"],
  ["double-click-caught", "double click caught", "convert", "/checkout/demo?state=duplicate", "duplicate", "built"],
  ["receipt-delayed", "receipt delayed", "convert", "/receipt/demo?state=delayed", "delayed", "built"],
  ["error-400", "bad request", "system", "/400", "400", "built"],
  ["error-401", "sign in needed", "system", "/401", "401", "built"],
  ["error-403", "no access", "system", "/403", "403", "built"],
  ["error-408", "request timeout", "system", "/408", "408", "built"],
  ["error-410", "gone", "system", "/410", "410", "built"],
  ["error-429", "slow down", "system", "/429", "429", "built"],
  ["error-504", "gateway timeout", "system", "/504", "504", "built"],
  ["script-failed", "script failed", "system", "/500?state=script-failed", "script-failed", "built"],
  ["payment-service-down", "payment service down", "system", "/502?state=payment-service-down", "payment-service-down", "built"],
  ["old-browser", "old browser", "system", "/?state=old-browser", "old-browser", "built"],
  ["session-expired", "session expired", "studio", "/studio/login?state=session-expired", "session-expired", "built"],
  ["crm-empty", "crm, empty", "studio", "/studio?state=empty", "empty", "built"],
  ["crm-loading", "crm, loading", "studio", "/studio?state=loading", "loading", "built"],
  ["crm-load-failed", "crm, load failed", "studio", "/studio?state=failed", "failed", "built"],
  ["ams-no-clients", "ams, no clients", "studio", "/studio/ams?state=empty", "empty", "built"],
  ["ams-invoice-not-sent", "ams, invoice not sent", "studio", "/studio/ams?state=failed", "failed", "built"],
  ["admin-no-permission", "admin, no permission", "studio", "/studio/admin?state=no-permission", "no-permission", "built"],
  ["admin-quiet", "admin, quiet", "studio", "/studio/admin?state=empty", "empty", "built"],
  ["follow-ups-clear", "follow-ups, clear", "studio", "/studio/follow-ups?state=empty", "empty", "built"],
  ["save-failed-toast", "save failed toast", "studio", "/studio/admin?state=save-failed", "save-failed", "built"],
  ["unsynced-banner", "unsynced banner", "studio", "/studio/admin?state=unsynced", "unsynced", "built"],
];

export const pageRegistry: RegistryEntry[] = [
  ...pages.map((row) => page(row)),
  ...stateRows.map(([id, label, group, route, state, status]) => ({
    id,
    label,
    group,
    route,
    state,
    kind: "state" as const,
    status: status ?? "stub",
    viewport: "both" as const,
  })),
];

export const pageGroups = ["all", "public", "convert", "client", "studio", "system"] as const;
export function getRegistryEntry(id: string) {
  return pageRegistry.find((entry) => entry.id === id);
}
