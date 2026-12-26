import { describe, expect, it } from "vitest";
import { readSeedConfig } from "../../scripts/demo-credentials.mjs";

const LIVE = "https://recipe-tracker.example";

describe("readSeedConfig", () => {
  it("uses the local defaults when nothing is set", () => {
    expect(readSeedConfig({})).toEqual({
      base: "http://localhost:3000",
      email: "demo@recipetracker.app",
      password: "try-the-demo-2026",
    });
  });

  // GitHub Actions passes a missing secret as "", not as unset.
  it("treats empty strings as unset", () => {
    expect(readSeedConfig({ SEED_BASE_URL: "", DEMO_EMAIL: "", DEMO_PASSWORD: "" })).toEqual(
      readSeedConfig({}),
    );
  });

  it("uses the given credentials for a remote site", () => {
    const env = { SEED_BASE_URL: LIVE, DEMO_EMAIL: "d@example.com", DEMO_PASSWORD: "long-secret" };
    expect(readSeedConfig(env)).toEqual({
      base: LIVE,
      email: "d@example.com",
      password: "long-secret",
    });
  });

  it.each([
    [{ DEMO_PASSWORD: "long-secret" }, "DEMO_EMAIL"],
    [{ DEMO_EMAIL: "d@example.com", DEMO_PASSWORD: "" }, "DEMO_PASSWORD"],
    [{}, "DEMO_EMAIL, DEMO_PASSWORD"],
  ])("refuses a remote site without credentials (%j)", (creds, missing) => {
    expect(() => readSeedConfig({ SEED_BASE_URL: LIVE, ...creds })).toThrow(
      `Missing ${missing} for ${LIVE}`,
    );
  });

  it("rejects a base URL that isn't a URL", () => {
    expect(() => readSeedConfig({ SEED_BASE_URL: "recipe-tracker.example" })).toThrow(
      "SEED_BASE_URL",
    );
  });
});
