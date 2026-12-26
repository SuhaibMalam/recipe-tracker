import { coverFor } from "@/lib/cover";
import { SHAPES } from "@/components/recipes/shapes";

export const FIELDS = {
  yolk: "bg-yolk",
  sky: "bg-sky",
  sage: "bg-sage",
  blush: "bg-blush",
};

// Where each drawing sits on a 320×180 cover, by how many there are: [x, y, size, rotation].
const PLACES = {
  1: [[98, 28, 124, -6]],
  2: [
    [34, 22, 136, -10],
    [178, 56, 112, 12],
  ],
  3: [
    [-14, 30, 146, -12],
    [126, -16, 112, 14],
    [202, 70, 122, -8],
  ],
};

// Decorative: the recipe's name is always next to it, so it's hidden from screen readers.
// Pass field to override the colour, e.g. when the page behind it is the same one.
export default function RecipeCover({ recipe, field, className = "" }) {
  const cover = coverFor(recipe);

  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden ${FIELDS[field ?? cover.field]} ${className}`}
    >
      <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" className="size-full">
        {cover.shapes.map((shape, i) => {
          const [x, y, size, turn] = PLACES[cover.shapes.length][i];
          return (
            <g
              key={shape}
              transform={`translate(${x} ${y}) scale(${size / 100}) rotate(${turn} 50 50)`}
            >
              {SHAPES[shape]}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
