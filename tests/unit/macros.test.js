import { describe, expect, it } from "vitest";
import { macroSplit } from "@/lib/macros";

const widths = (split) => split.parts.map((p) => Math.round(p.share * 100));

describe("macroSplit", () => {
  it("shares calories by energy, not weight", () => {
    const split = macroSplit({ calories: 170, protein: 10, carbs: 10, fat: 10 });
    expect(widths(split)).toEqual([24, 24, 53]);
    expect(split.unrecorded).toBe(0);
  });

  it("reports calories that no macro explains", () => {
    const split = macroSplit({ calories: 1000, protein: 0, carbs: 25, fat: 0 });
    expect(widths(split)).toEqual([0, 10, 0]);
    expect(split.unrecorded).toBe(900);
  });

  it("ignores the small gap that rounding on food labels leaves", () => {
    const split = macroSplit({ calories: 105, protein: 1.3, carbs: 24, fat: 0.4 });
    expect(split.unrecorded).toBe(0);
    expect(split.parts.reduce((sum, p) => sum + p.share, 0)).toBeCloseTo(1);
  });

  it("copes with macros that add up to more than the calories, and with nothing at all", () => {
    expect(widths(macroSplit({ calories: 10, protein: 0, carbs: 10, fat: 0 }))).toEqual([
      0, 100, 0,
    ]);
    expect(widths(macroSplit({ calories: 0, protein: 0, carbs: 0, fat: 0 }))).toEqual([0, 0, 0]);
  });
});
