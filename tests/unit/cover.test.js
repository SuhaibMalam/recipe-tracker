import { describe, expect, it } from "vitest";
import { coverFor, shapeFor } from "@/lib/cover";

const recipe = (title, ...names) => ({
  title,
  recipeIngredients: names.map((name) => ({ ingredient: { name } })),
});

describe("shapeFor", () => {
  it.each([
    ["egg noodles", "noodles"],
    ["olive oil", "jar"],
    ["kalamata olives", "olive"],
    ["Chickpeas", "chickpeas"],
    ["spring onion", "leaf"],
    ["red onion", "onion"],
    ["eggs", "egg"],
  ])("draws %s as %s", (name, shape) => {
    expect(shapeFor(name)).toBe(shape);
  });

  it("doesn't mistake an aubergine for an egg, or steak for tea", () => {
    expect(shapeFor("eggplant")).toBeNull();
    expect(shapeFor("steak")).toBeNull();
  });
});

describe("coverFor", () => {
  it("leads with the title, then uses ingredients in order, without repeats", () => {
    const { shapes } = coverFor(recipe("Lentil soup", "red lentils", "onion", "garlic", "lemon"));
    expect(shapes).toEqual(["pulses", "onion", "garlic"]);
  });

  it("uses everything the title names, so similar recipes look different", () => {
    const curry = coverFor(recipe("Chickpea & spinach curry", "chickpeas", "onion", "garlic"));
    expect(curry.shapes).toEqual(["chickpeas", "leaf", "onion"]);
  });

  it("falls back to a bowl when nothing is recognised", () => {
    expect(coverFor(recipe("Mystery", "xanthan gum")).shapes).toEqual(["bowl"]);
    expect(coverFor({ title: "No ingredients loaded" }).shapes).toEqual(["bowl"]);
  });

  it("gives every lead shape a field colour", () => {
    for (const title of ["egg", "feta", "carrot", "berries", "courgette", "coffee", "???"]) {
      expect(coverFor({ title }).field).toBeTruthy();
    }
  });
});
