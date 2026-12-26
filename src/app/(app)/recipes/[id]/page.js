import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/session";
import { getRecipe } from "@/lib/recipes";
import { formatAmount, formatNumber } from "@/lib/format";
import { buttonClasses } from "@/components/ui/Button";
import RecipeCover from "@/components/recipes/RecipeCover";
import DeleteRecipeButton from "@/components/recipes/DeleteRecipeButton";
import LogRecipeForm from "@/components/log/LogRecipeForm";
import { getUserToday } from "@/lib/timezone";

async function loadRecipe(params) {
  const [user, { id }] = await Promise.all([requireUser(), params]);
  return getRecipe(user.id, id);
}

export async function generateMetadata({ params }) {
  const recipe = await loadRecipe(params);
  return { title: recipe?.title ?? "Recipe not found" };
}

export default async function RecipePage({ params }) {
  const [recipe, today] = await Promise.all([loadRecipe(params), getUserToday()]);
  if (!recipe) notFound();

  const steps = recipe.steps
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  const nutrition = [
    ["Calories", recipe.calories, "kcal"],
    ["Protein", recipe.protein, "g"],
    ["Carbs", recipe.carbs, "g"],
    ["Fat", recipe.fat, "g"],
  ];
  const hasNutrition = nutrition.some(([, value]) => value !== null);

  return (
    <article>
      <Link href="/recipes" className="text-sm text-ink-muted hover:text-ink">
        ← Recipes
      </Link>

      <header className="card mt-4 grid overflow-hidden md:grid-cols-2">
        <RecipeCover recipe={recipe} className="aspect-[16/9] md:order-last md:aspect-auto" />
        <div className="flex min-w-0 flex-col p-6 sm:p-8 md:min-h-80">
          <h1 className="text-4xl leading-[1.1] font-semibold wrap-break-word hyphens-auto sm:text-5xl md:text-4xl lg:text-5xl">
            {recipe.title}
          </h1>
          {recipe.description && (
            <p className="mt-4 text-lg text-ink-muted">{recipe.description}</p>
          )}
          <div className="mt-auto flex flex-wrap items-center gap-2 pt-8">
            <Link href={`/recipes/${recipe.id}/edit`} className={buttonClasses("secondary")}>
              Edit
            </Link>
            <DeleteRecipeButton id={recipe.id} />
          </div>
        </div>
      </header>

      <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-y border-line py-5">
        <div className="flex flex-col-reverse">
          <dt className="text-sm text-ink-muted">Serves</dt>
          <dd className="font-serif text-3xl font-semibold">{recipe.servings}</dd>
        </div>
        {hasNutrition &&
          nutrition.map(([label, value, unit]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-sm text-ink-muted">{label} per serving</dt>
              <dd className="font-serif text-3xl font-semibold">
                {value === null ? "—" : formatNumber(value)}
                {value !== null && <span className="ml-0.5 text-base text-ink-muted">{unit}</span>}
              </dd>
            </div>
          ))}
      </dl>

      <div className="mt-10 grid gap-10 md:grid-cols-[20rem_1fr]">
        <div>
          <section aria-labelledby="ingredients-heading" className="card h-fit p-6">
            <h2 id="ingredients-heading" className="text-2xl font-semibold">
              Ingredients
            </h2>
            <ul className="mt-4 divide-y divide-line">
              {recipe.recipeIngredients.map((ri) => (
                <li key={ri.id} className="flex gap-3 py-2.5">
                  <span className="w-20 shrink-0 font-medium tabular-nums">
                    {formatAmount(ri.quantity, ri.unit)}
                  </span>
                  <span className="inline-block first-letter:uppercase">{ri.ingredient.name}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section aria-labelledby="method-heading">
          <h2 id="method-heading" className="text-2xl font-semibold">
            Method
          </h2>
          <ol className="mt-5 max-w-prose space-y-6">
            {steps.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="w-6 shrink-0 font-serif text-2xl leading-none text-terracotta"
                >
                  {i + 1}
                </span>
                <p className="text-lg leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 max-w-md">
            {recipe.calories !== null ? (
              <LogRecipeForm recipeId={recipe.id} today={today} />
            ) : (
              <p className="card p-5 text-sm text-ink-muted">
                Add calories to this recipe to log it.{" "}
                <Link
                  href={`/recipes/${recipe.id}/edit`}
                  className="font-medium text-terracotta-deep underline underline-offset-2"
                >
                  Edit nutrition
                </Link>
              </p>
            )}
          </div>
        </section>
      </div>
    </article>
  );
}
