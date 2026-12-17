import Link from "next/link";
import { formatNumber, plural } from "@/lib/format";
import RecipeCover from "@/components/recipes/RecipeCover";

export default function RecipeCard({ recipe }) {
  const hasMacros = recipe.calories !== null;

  return (
    <li>
      <Link
        href={`/recipes/${recipe.id}`}
        className="card group flex h-full flex-col overflow-hidden transition-[border-color,box-shadow] hover:border-terracotta/50 hover:shadow-warm-lg"
      >
        <RecipeCover recipe={recipe} className="aspect-[16/9]" />
        <div className="flex flex-1 flex-col p-5">
          <h2 className="text-xl font-semibold leading-snug wrap-break-word hyphens-auto text-ink group-hover:text-terracotta-dark">
            {recipe.title}
          </h2>
          {recipe.description && (
            <p className="mt-1.5 line-clamp-2 text-sm text-ink-muted">{recipe.description}</p>
          )}
          <p className="mt-auto pt-4 text-sm text-ink-muted">
            Serves {recipe.servings}, {plural(recipe._count.recipeIngredients, "ingredient")}
          </p>
          {hasMacros && (
            <p className="mt-2 flex flex-wrap gap-x-3 text-sm text-ink">
              <span className="font-semibold text-terracotta-deep">{recipe.calories} kcal</span>
              {recipe.protein !== null && <span>{formatNumber(recipe.protein)}g protein</span>}
            </p>
          )}
        </div>
      </Link>
    </li>
  );
}
