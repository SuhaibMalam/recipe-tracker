import Link from "next/link";
import { getCalorieGoal } from "@/lib/profile";
import { requireUser } from "@/lib/session";
import { countRecipes, listRecipes } from "@/lib/recipes";
import { dailyTotals, mostLoggedRecipes } from "@/lib/logs";
import { getUserToday } from "@/lib/timezone";
import { addDays, dateToDay } from "@/lib/day";
import { formatNumber, plural } from "@/lib/format";
import { buttonClasses } from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import RecipeCover from "@/components/recipes/RecipeCover";
import TodaySummary from "@/components/dashboard/TodaySummary";
import CalorieChart from "@/components/dashboard/CalorieChart";

export const metadata = { title: "Overview" };

const ZERO = { calories: 0, protein: 0, carbs: 0, fat: 0 };

function RecipeShelf({ title, items, empty, meta }) {
  return (
    <section aria-label={title}>
      <h2 className="text-2xl font-semibold">{title}</h2>
      {items.length === 0 ? (
        <p className="mt-3 text-ink-muted">{empty}</p>
      ) : (
        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4">
          {items.map((r) => (
            <li key={r.id} className="min-w-0">
              <Link href={`/recipes/${r.id}`} className="group block">
                <RecipeCover recipe={r} className="aspect-video rounded-xl" />
                <span className="mt-3 block leading-snug font-medium wrap-break-word hyphens-auto group-hover:text-terracotta-dark group-hover:underline">
                  {r.title}
                </span>
                <span className="text-sm text-ink-muted">{meta(r)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default async function DashboardPage() {
  const user = await requireUser();
  const today = await getUserToday();
  const from = addDays(today, -6);

  const [totals, recent, recipeCount, regulars, calorieGoal] = await Promise.all([
    dailyTotals(user.id, { from, to: today }),
    listRecipes(user.id, { take: 4 }),
    countRecipes(user.id),
    mostLoggedRecipes(user.id, { from: addDays(today, -29), take: 4 }),
    getCalorieGoal(user.id),
  ]);

  const byDay = new Map(totals.map((t) => [dateToDay(t.day), t]));
  const days = Array.from({ length: 7 }, (_, i) => {
    const day = addDays(from, i);
    return { day, calories: byDay.get(day)?.calories ?? 0 };
  });
  const firstName = user.name.split(" ")[0];

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-semibold sm:text-5xl">Hi, {firstName}.</h1>
          <p className="mt-2 text-ink-muted">Here&apos;s what&apos;s cooking.</p>
        </div>
        <div className="flex gap-2">
          <Link href="/log" className={buttonClasses("secondary")}>
            Log food
          </Link>
          <Link href="/recipes/new" className={buttonClasses("primary")}>
            New recipe
          </Link>
        </div>
      </div>

      {recipeCount === 0 && totals.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            title="Your recipe box is empty"
            action={
              <Link href="/recipes/new" className={buttonClasses("primary")}>
                Add your first recipe
              </Link>
            }
          >
            Add a recipe you make often. Once it&apos;s in, you can log it in one tap and watch your
            week add up.
          </EmptyState>
        </div>
      ) : (
        <div className="mt-8 grid gap-12">
          <div className="grid gap-6 lg:grid-cols-[22rem_1fr]">
            <TodaySummary
              totals={byDay.get(today) ?? ZERO}
              hasLogs={byDay.has(today)}
              goal={calorieGoal}
            />
            <CalorieChart days={days} goal={calorieGoal} today={today} />
          </div>
          <RecipeShelf
            title="Your regulars"
            items={regulars}
            empty="Recipes you log most over the past month will show up here."
            meta={(r) => `Logged ${plural(r.timesLogged, "time")}`}
          />
          <RecipeShelf
            title="Recently added"
            items={recent}
            empty="Nothing yet."
            meta={(r) => (r.calories !== null ? `${formatNumber(r.calories)} kcal` : "")}
          />
        </div>
      )}
    </>
  );
}
