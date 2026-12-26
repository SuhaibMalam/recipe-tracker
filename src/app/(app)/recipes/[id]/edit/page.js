import { notFound } from "next/navigation";
import { requireUser } from "@/lib/session";
import { getRecipe } from "@/lib/recipes";
import { coverFor } from "@/lib/cover";
import Page, { ART_HALF } from "@/components/Page";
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
      art={<RecipeCover recipe={recipe} className={`hidden ${ART_HALF}`} />}
      back={{ href: `/recipes/${recipe.id}`, label: recipe.title }}
      title="Edit recipe"
    >
      <RecipeForm recipe={recipe} />
    </Page>
  );
}
