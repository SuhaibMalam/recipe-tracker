import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { demoEnabled } from "@/lib/demo";
import { AUTHOR, REPO_URL, SITE_NAME } from "@/lib/site";
import { buttonClasses } from "@/components/ui/Button";
import DaySum from "@/components/landing/DaySum";
import dashboardShot from "../../public/screenshots/dashboard.png";
import recipeShot from "../../public/screenshots/recipe.png";
import logShot from "../../public/screenshots/log.png";
import weekShot from "../../public/screenshots/week.png";

const steps = [
  {
    title: "Write it down once",
    body: "Ingredients, method and nutrition per serving — the recipes you actually make, not a feed of ones you won't.",
    image: recipeShot,
    alt: "A recipe page with a cover drawn from its ingredients, nutrition per serving, the ingredient list and numbered method steps.",
  },
  {
    title: "Log it when you eat it",
    body: "Pick the recipe and how many servings. Had something else? Add it by hand. Every day adds itself up.",
    image: logShot,
    alt: "The food log, grouped by day with calorie and macro totals for each day.",
  },
  {
    title: "See the week",
    body: "Today against your goal, the last seven days side by side, and the recipes you keep coming back to.",
    image: weekShot,
    alt: "Today's calories and macros beside a bar chart of the last seven days, with a line marking the daily goal.",
  },
];

function Screenshot({ src, alt, priority = false }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-paper shadow-warm-lg">
      <Image
        src={src}
        alt={alt}
        priority={priority}
        placeholder="blur"
        className="w-full"
        sizes="(min-width: 1024px) 1104px, 100vw"
      />
    </div>
  );
}

export default async function Home() {
  if (await getSession()) redirect("/dashboard");
  const showDemo = demoEnabled();

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <div className="bg-yolk">
          <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
            <span className="font-serif text-xl font-semibold tracking-tight">{SITE_NAME}</span>
            <Link href="/login" className={buttonClasses("outline")}>
              Sign in
            </Link>
          </header>

          <section className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 lg:pt-14 lg:pb-20">
            <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
              <h1 className="text-5xl leading-[1.02] font-semibold text-balance sm:text-6xl lg:text-7xl">
                Every recipe you cook, and exactly what it adds up to.
              </h1>
              <div>
                <p className="text-lg">
                  Save the dishes you actually make, log them in a tap, and see your week&apos;s
                  calories and macros.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {showDemo && (
                    <form method="post" action="/api/demo">
                      <button type="submit" className={buttonClasses("ink", "px-5 py-3")}>
                        Try the demo
                      </button>
                    </form>
                  )}
                  <Link
                    href="/register"
                    className={buttonClasses(showDemo ? "outline" : "ink", "px-5 py-3")}
                  >
                    Create an account
                  </Link>
                </div>
                {showDemo && (
                  <p className="mt-3 text-sm">
                    The demo is a shared account with two weeks of meals already logged. No sign-up.
                  </p>
                )}
              </div>
            </div>
            <div className="mt-12 lg:mt-16">
              <DaySum />
            </div>
          </section>
        </div>

        <section
          aria-labelledby="overview-heading"
          className="mx-auto max-w-6xl px-4 pt-20 sm:px-6"
        >
          <h2 id="overview-heading" className="mb-8 max-w-2xl text-4xl font-semibold text-balance">
            Open it and you know where today stands.
          </h2>
          <Screenshot
            src={dashboardShot}
            priority
            alt="The overview: today's calories against a 2,100 kcal goal, protein, carbs and fat, a seven-day calorie chart and the most-logged recipes."
          />
        </section>

        <section aria-labelledby="how-heading" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <h2 id="how-heading" className="text-4xl font-semibold">
            How it works
          </h2>
          <ol className="mt-10 flex flex-col gap-16">
            {steps.map((step, i) => (
              <li key={step.title} className="grid items-start gap-8 lg:grid-cols-[18rem_1fr]">
                <div className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="font-serif text-4xl leading-none text-terracotta"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold">{step.title}</h3>
                    <p className="mt-2 text-ink-muted">{step.body}</p>
                  </div>
                </div>
                <Screenshot src={step.image} alt={step.alt} />
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="bg-ink text-cream">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-8 text-sm text-cream/85 sm:px-6">
          <p>
            Built by{" "}
            <a
              href={AUTHOR.url}
              className="font-medium text-cream underline-offset-4 hover:underline"
            >
              {AUTHOR.name}
            </a>{" "}
            with Next.js, PostgreSQL, Prisma and Better Auth.
          </p>
          <div className="flex gap-5">
            <Link
              href="/privacy"
              className="font-medium text-cream underline-offset-4 hover:underline"
            >
              Privacy
            </Link>
            <a
              href={REPO_URL}
              className="font-medium text-cream underline-offset-4 hover:underline"
            >
              Source on GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
