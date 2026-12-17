import Page from "@/components/Page";
import RecipeForm from "@/components/recipes/RecipeForm";

export const metadata = { title: "New recipe" };

export default function NewRecipePage() {
  return (
    <Page
      field="sage"
      shapes={[
        ["egg", "-top-8 -right-12 size-36 rotate-12 lg:-top-12 lg:right-16 lg:size-72"],
        ["onion", "hidden -rotate-12 lg:block lg:right-96 lg:-bottom-16 lg:size-56"],
      ]}
      back={{ href: "/recipes", label: "Recipes" }}
      title="New recipe"
    >
      <RecipeForm />
    </Page>
  );
}
