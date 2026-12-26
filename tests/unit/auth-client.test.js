import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.resetModules();
});

// Preview deployments have no NEXT_PUBLIC_APP_URL. Sign-out used to go to
// http://localhost:3000 there, so it silently failed and the user stayed signed in.
it("sends auth requests to the site the page is on", async () => {
  for (const name of ["NEXT_PUBLIC_APP_URL", "BETTER_AUTH_URL", "NEXT_PUBLIC_BETTER_AUTH_URL"]) {
    vi.stubEnv(name, "");
  }
  vi.stubGlobal("window", { location: { origin: "https://preview.example" } });
  const fetch = vi.fn(async () => Response.json({ success: true }));
  vi.stubGlobal("fetch", fetch);

  const { signOut } = await import("@/lib/auth-client");
  await signOut();

  expect(String(fetch.mock.calls[0][0])).toBe("https://preview.example/api/auth/sign-out");
});

describe("when the server can't answer", () => {
  it("returns a dropped connection as an error instead of throwing", async () => {
    vi.stubGlobal("window", { location: { origin: "https://app.example" } });
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));

    const { signOut, serverErrorMessage } = await import("@/lib/auth-client");
    const { error } = await signOut();

    expect(error).toMatchObject({ code: "UNREACHABLE", status: 503 });
    expect(serverErrorMessage(error)).toMatch(/check your connection/i);
  });

  it("doesn't blame the connection when the server itself failed", async () => {
    const { serverErrorMessage } = await import("@/lib/auth-client");

    expect(serverErrorMessage({ status: 500 })).toMatch(/our side/i);
    expect(serverErrorMessage({ status: 401 })).toBeNull();
  });
});
