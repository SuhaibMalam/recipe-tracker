import Link from "next/link";
import { formatNumber } from "@/lib/format";
import MacroSplit from "@/components/ui/MacroSplit";
import GoalForm from "@/components/dashboard/GoalForm";

export default function TodaySummary({ totals, hasLogs, goal }) {
  const { calories } = totals;
  const over = goal ? calories - goal : 0;
  const fill = goal ? Math.min(calories / goal, 1) : 0;

  return (
    <section aria-labelledby="today-heading" className="card flex flex-col p-5 sm:p-6">
      <h2 id="today-heading" className="text-lg font-semibold">
        Today
      </h2>

      <p className="mt-3 flex items-baseline gap-2">
        <span className="font-serif text-6xl font-semibold tracking-tight">
          {formatNumber(calories)}
        </span>
        <span className="text-ink-muted">kcal</span>
      </p>

      {goal ? (
        <div className="mt-4">
          <div
            role="meter"
            aria-label="Calories against daily goal"
            aria-valuemin={0}
            aria-valuemax={goal}
            aria-valuenow={calories}
            className="h-2 overflow-hidden rounded-full bg-terracotta/15"
          >
            <div
              className={`h-full rounded-full ${over > 0 ? "bg-mustard-deep" : "bg-terracotta-deep"}`}
              style={{ width: `${fill * 100}%` }}
            />
          </div>
          <p className="mt-2 text-sm text-ink-muted">
            {over > 0
              ? `${formatNumber(over)} kcal over your goal`
              : `${formatNumber(goal - calories)} kcal left of ${formatNumber(goal)}`}
          </p>
        </div>
      ) : null}

      <div className="mt-6 border-t border-line pt-5">
        {hasLogs ? (
          <>
            <h3 className="mb-3 font-sans text-sm font-medium">Where the calories came from</h3>
            <MacroSplit totals={totals} />
          </>
        ) : (
          <p className="text-ink-muted">
            Nothing logged yet today.{" "}
            <Link
              href="/recipes"
              className="font-medium text-terracotta-deep underline underline-offset-4"
            >
              Pick a recipe
            </Link>{" "}
            to start the count.
          </p>
        )}
      </div>

      <div className="mt-auto pt-5">
        <GoalForm goal={goal} />
      </div>
    </section>
  );
}
