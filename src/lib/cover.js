// Recipes have no photos, so each one gets a cover drawn from its own ingredients.
// This file only decides what goes on the cover; RecipeCover draws it.

// First match wins, so specific names ("egg noodles", "olive oil") sit above the
// general ones they contain ("egg", "olive").
const MATCHERS = [
  ["noodles", /noodle|pasta|spaghetti|linguine|ramen/],
  ["jar", /\b(oil|milk|cream|yogh?urt|stock|broth|sauce|paste|honey|butter|vinegar|passata)\b/],
  ["cup", /coffee|flat white|latte|espresso|\btea\b/],
  ["chickpeas", /chickpea|chana|hummus/],
  ["pulses", /lentil|\bbeans?\b|\bpeas?\b|dal\b|daal/],
  ["grain", /\boats?\b|\brice\b|wheat|flour|quinoa|barley|couscous|granola|bread/],
  ["chicken", /chicken|turkey|\bduck\b/],
  ["egg", /\beggs?\b/],
  ["cheese", /cheese|feta|paneer|parmesan|mozzarella|halloumi/],
  ["tomato", /tomato/],
  ["leaf", /spinach|kale|lettuce|basil|coriander|parsley|mint|herb|spring onion|rocket/],
  ["lemon", /lemon|lime|orange/],
  ["garlic", /garlic/],
  ["onion", /onion|shallot|leek/],
  ["chilli", /chill?i|pepper|paprika|capsicum/],
  ["carrot", /carrot|parsnip/],
  ["potato", /potato/],
  ["berry", /berr(y|ies)|cherr(y|ies)|grape/],
  ["olive", /olive/],
  ["cucumber", /cucumber|courgette|zucchini/],
];

// The field behind the drawing, chosen to contrast with whichever ingredient leads.
const FIELD = {
  noodles: "sage",
  jar: "sage",
  cup: "sky",
  pulses: "yolk",
  chickpeas: "sage",
  grain: "sky",
  chicken: "sage",
  egg: "sky",
  cheese: "sage",
  tomato: "yolk",
  leaf: "blush",
  lemon: "sky",
  garlic: "sage",
  onion: "yolk",
  chilli: "sky",
  carrot: "sky",
  potato: "sage",
  berry: "blush",
  olive: "blush",
  cucumber: "blush",
  bowl: "yolk",
};

const MAX_SHAPES = 3;

const shapesIn = (text) =>
  MATCHERS.filter(([, pattern]) => pattern.test(text.toLowerCase())).map(([shape]) => shape);

export const shapeFor = (ingredient) => shapesIn(ingredient)[0] ?? null;

// Same recipe in, same cover out: nothing is random or stored.
export function coverFor({ title, recipeIngredients = [] }) {
  // A title can name several ("Chickpea & spinach curry"); an ingredient is only ever one thing.
  const fromIngredients = recipeIngredients.map((ri) => shapeFor(ri.ingredient.name));
  const found = [...shapesIn(title), ...fromIngredients].filter(Boolean);
  const shapes = [...new Set(found)].slice(0, MAX_SHAPES);
  if (shapes.length === 0) shapes.push("bowl");
  return { shapes, field: FIELD[shapes[0]] };
}
