import RecipeCover from "@/components/recipes/RecipeCover";
import { formatNumber } from "@/lib/format";

const meals = [
  {
    title: "Overnight oats",
    with: ["rolled oats", "blueberries", "milk"],
    calories: 385,
    field: "sky",
  },
  { title: "Tuesday lentil soup", with: ["onion", "lemon"], calories: 412, field: "sage" },
  { title: "Greek salad", with: ["tomatoes", "feta", "cucumber"], calories: 310, field: "blush" },
  { title: "Flat white", with: [], calories: 120, field: "sky" },
];
const total = meals.reduce((sum, meal) => sum + meal.calories, 0);

// The product in one line: meals add up to a day.
export default function DaySum() {
  return (
    <div className="grid gap-x-7 gap-y-5 lg:grid-cols-[4fr_1.15fr] lg:items-stretch">
      <ol aria-label="An example day" className="grid grid-cols-2 gap-x-7 gap-y-5 lg:grid-cols-4">
        {meals.map((meal, i) => (
          <li key={meal.title} className="relative">
            <RecipeCover
              recipe={{
                title: meal.title,
                recipeIngredients: meal.with.map((name) => ({ ingredient: { name } })),
              }}
              field={meal.field}
              className="aspect-video rounded-xl"
            />
            <p className="mt-3 leading-snug font-medium">{meal.title}</p>
            <p className="text-ink/75">{meal.calories} kcal</p>
            {i > 0 && (
              <span
                aria-hidden="true"
                className={`absolute top-[calc((100%-4.25rem)/2)] -left-7 w-7 -translate-y-1/2 text-center font-serif text-3xl ${
                  i === 2 ? "hidden lg:block" : ""
                }`}
              >
                +
              </span>
            )}
          </li>
        ))}
      </ol>
      <div className="relative flex flex-col justify-center rounded-xl bg-ink p-6 text-cream">
        <p className="font-serif text-5xl font-semibold lg:text-4xl xl:text-5xl">
          <span aria-hidden="true">= </span>
          {formatNumber(total)}
        </p>
        <p className="mt-2 text-cream/85">kcal so far today, with room for dinner.</p>
      </div>
    </div>
  );
}
