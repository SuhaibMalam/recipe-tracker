// Where to seed and as whom. Empty values count as unset: GitHub Actions passes
// a missing secret as "". The default password is only for a local dev server.
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

export function readSeedConfig(env) {
  const base = env.SEED_BASE_URL || "http://localhost:3000";
  let host;
  try {
    host = new URL(base).hostname;
  } catch {
    throw new Error(`SEED_BASE_URL must be a full URL such as https://example.com, got "${base}".`);
  }

  if (!LOCAL_HOSTS.has(host)) {
    const missing = ["DEMO_EMAIL", "DEMO_PASSWORD"].filter((name) => !env[name]);
    if (missing.length) throw new Error(`Missing ${missing.join(", ")} for ${base}.`);
  }

  return {
    base,
    email: env.DEMO_EMAIL || "demo@recipetracker.app",
    password: env.DEMO_PASSWORD || "try-the-demo-2026",
  };
}
