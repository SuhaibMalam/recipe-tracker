import Link from "next/link";
import { requireUser } from "@/lib/session";
import { dailyTotals, listLogs } from "@/lib/logs";
import { getUserToday } from "@/lib/timezone";
import { addDays, dateToDay, formatDay } from "@/lib/day";
import { formatNumber } from "@/lib/format";
import Page from "@/components/Page";
import RecipeCover from "@/components/recipes/RecipeCover";
import MacroSplit from "@/components/ui/MacroSplit";
import EmptyState from "@/components/ui/EmptyState";
import ManualLogForm from "@/components/log/ManualLogForm";
import DeleteLogButton from "@/components/log/DeleteLogButton";

export const metadata = { title: "Food log" };

const HISTORY_DAYS = 14;

function MacroLine({ totals, className = "" }) {
  return (
    <span className={`tabular-nums ${className}`}>
      {formatNumber(totals.protein)}g protein, {formatNumber(totals.carbs)}g carbs,{" "}
      {formatNumber(totals.fat)}g fat
    </span>
  );
}

export default async function LogPage() {
  const user = await requireUser();
  const today = await getUserToday();
  const range = { from: addDays(today, -(HISTORY_DAYS - 1)), to: today };
  // Day totals come from the same SQL aggregate the dashboard uses, so both pages always agree.
  const [logs, totals] = await Promise.all([listLogs(user.id, range), dailyTotals(user.id, range)]);

  const byDay = Map.groupBy(logs, (log) => dateToDay(log.day));
  const totalsByDay = new Map(totals.map((t) => [dateToDay(t.day), t]));

  return (
    <Page
      field="sky"
      shapes={[
        ["berry", "-top-8 -right-12 size-36 lg:-top-12 lg:right-16 lg:size-72"],
        ["cup", "hidden lg:block lg:right-96 lg:-bottom-14 lg:size-60"],
      ]}
      title="Food log"
      summary="The last two weeks of what you've eaten."
    >
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="flex w-full min-w-0 flex-col gap-6">
          {byDay.size === 0 ? (
            <EmptyState title="Nothing logged yet">
              Open one of your{" "}
              <Link
                href="/recipes"
                className="font-medium text-terracotta-deep underline underline-offset-2"
              >
                recipes
              </Link>{" "}
              and hit &ldquo;Log it&rdquo;, or add something with the form.
            </EmptyState>
          ) : (
            [...byDay].map(([day, entries]) => {
              const totals = totalsByDay.get(day);
              return (
                <section key={day} aria-labelledby={`day-${day}`} className="card overflow-hidden">
                  <header className="flex flex-wrap items-baseline justify-between gap-2 px-5 pt-4 pb-1">
                    <h2 id={`day-${day}`} className="text-2xl font-semibold">
                      {formatDay(day, today)}
                    </h2>
                    <p className="font-serif text-2xl font-semibold">
                      {formatNumber(totals.calories)}
                      <span className="ml-1 font-sans text-sm font-normal text-ink-muted">
                        kcal
                      </span>
                    </p>
                  </header>
                  <MacroSplit totals={totals} className="border-b border-line px-5 py-4" />
                  <ul className="divide-y divide-line">
                    {entries.map((log) => (
                      <li key={log.id} className="group flex items-center gap-3 px-5 py-3">
                        {/* Faded while DeleteLogButton is offering Undo. */}
                        <RecipeCover
                          recipe={{ title: log.name, ...log.recipe }}
                          className="aspect-video w-14 shrink-0 sm:w-20 rounded-lg group-has-[[data-removing]]:opacity-50"
                        />
                        <div className="min-w-0 flex-1 group-has-[[data-removing]]:opacity-50">
                          <p className="truncate font-medium group-has-[[data-removing]]:line-through">
                            {log.recipeId ? (
                              <Link
                                href={`/recipes/${log.recipeId}`}
                                className="hover:text-terracotta-dark hover:underline"
                              >
                                {log.name}
                              </Link>
                            ) : (
                              log.name
                            )}
                            {log.servings !== 1 && (
                              <span className="ml-1.5 text-sm font-normal text-ink-muted">
                                × {formatNumber(log.servings)}
                              </span>
                            )}
                          </p>
                          <MacroLine totals={log} className="text-xs text-ink-muted" />
                        </div>
                        <p className="shrink-0 text-sm font-semibold tabular-nums group-has-[[data-removing]]:opacity-50">
                          {formatNumber(log.calories)} kcal
                        </p>
                        <DeleteLogButton id={log.id} name={log.name} />
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })
          )}
        </div>

        <aside className="lg:sticky lg:top-24">
          <ManualLogForm today={today} />
        </aside>
      </div>
    </Page>
  );
}
