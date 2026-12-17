import { describe, expect, it } from "vitest";
import { safeRedirectPath } from "@/lib/safe-redirect";

describe("safeRedirectPath", () => {
  it("keeps same-origin paths, including query strings", () => {
    expect(safeRedirectPath("/recipes/abc")).toBe("/recipes/abc");
    expect(safeRedirectPath("/recipes?q=soup")).toBe("/recipes?q=soup");
  });

  // Naming the parser's placeholder host must not smuggle a protocol-relative URL through.
  it.each([["//same.invalid/x"], ["/\\same.invalid/x"], ["/\t/same.invalid/x"]])(
    "returns only the path for %j",
    (value) => {
      expect(safeRedirectPath(value)).toBe("/x");
    },
  );

  it.each([
    ["https://evil.com"],
    ["//evil.com"], // protocol-relative: browsers treat it as another host
    ["/\\evil.com"], // some browsers normalise the backslash to a slash
    ["/\t/evil.com"], // URL parsers drop tabs and newlines, leaving "//evil.com"
    ["/\n/evil.com"],
    ["/\r\\evil.com"],
    ["/.//evil.com"], // same origin now, but its path is "//evil.com"
    ["//["], // not a parseable URL: must not throw
    ["javascript:alert(1)"],
    [""],
    [null],
  ])("falls back for %j", (value) => {
    expect(safeRedirectPath(value)).toBe("/dashboard");
  });
});
