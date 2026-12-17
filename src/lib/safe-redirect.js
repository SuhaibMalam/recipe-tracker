const BASE = "http://same.invalid";

// Only same-origin paths. The URL parser decides, because browsers rewrite what a
// string check sees: "/\evil.com" and "/<tab>/evil.com" both lead to another host.
export function safeRedirectPath(value, fallback = "/dashboard") {
  if (typeof value !== "string" || !value.startsWith("/")) return fallback;
  if (!URL.canParse(value, BASE)) return fallback;
  const { origin, pathname, search, hash } = new URL(value, BASE);
  // "/.//evil.com" stays on this origin but normalises to the path "//evil.com".
  if (origin !== BASE || pathname.startsWith("//")) return fallback;
  // Built from the parsed parts, so the browser can never read it as another host.
  return pathname + search + hash;
}
