import { BACKEND_URL, getToken, request } from "./http";

// Affiliate links look like https://site/?ref=CODE. The code is kept in
// localStorage until the visitor logs in, then attached to their account.
const REF_KEY = "marteller-ref";
const VISITOR_KEY = "marteller-visitor";
const CLICK_SENT_KEY = "marteller-ref-click-sent";

function visitorId(): string {
  let id = localStorage.getItem(VISITOR_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(VISITOR_KEY, id);
  }
  return id;
}

// Call on page load: remembers ?ref=CODE and records one click per session.
export function captureRef() {
  const code = new URLSearchParams(window.location.search).get("ref")?.trim();
  if (!code) return;
  localStorage.setItem(REF_KEY, code);
  if (sessionStorage.getItem(CLICK_SENT_KEY) === code) return;
  sessionStorage.setItem(CLICK_SENT_KEY, code);
  fetch(`${BACKEND_URL}/affiliates/click`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code, visitorId: visitorId() }),
  }).catch(() => {});
}

// Call once a session token exists: ties the logged-in user to the affiliate
// whose link they used (first touch wins, enforced by the backend).
export function flushRef() {
  const code = localStorage.getItem(REF_KEY);
  if (!code || !getToken()) return;
  request("/affiliates/attribute", { method: "POST", body: JSON.stringify({ code }) })
    .catch(() => {})
    .finally(() => localStorage.removeItem(REF_KEY));
}
