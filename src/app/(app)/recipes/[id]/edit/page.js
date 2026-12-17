import { notFound } from "next/navigation";
import { requireUser } from "@/lib/session";
import { getRecipe } from "@/lib/recipes";
import { coverFor } from "@/lib/cover";
import Page from "@/components/Page";
import RecipeCover from "@/components/recipes/RecipeCover";
import RecipeForm from "@/components/recipes/RecipeForm";

export const metadata = { title: "Edit recipe" };

export default async function EditRecipePage({ params }) {
  const [user, { id }] = await Promise.all([requireUser(), params]);
  const recipe = await getRecipe(user.id, id);
  if (!recipe) notFound();

  return (
    <Page
      field={coverFor(recipe).field}
      art={
        <RecipeCover
          recipe={recipe}
          className="hidden md:absolute md:inset-y-0 md:right-0 md:-z-10 md:block md:w-1/2 md:overflow-visible md:[&_svg]:overflow-visible"
        />
      }
      back={{ href: `/recipes/${recipe.id}`, label: recipe.title }}
      title="Edit recipe"
    >
      <RecipeForm recipe={recipe} />
    </Page>
  );
}
