import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { demoEnabled } from "@/lib/demo";
import { AUTHOR, REPO_URL, SITE_NAME } from "@/lib/site";
import { buttonClasses } from "@/components/ui/Button";
import DaySum from "@/components/landing/DaySum";
import { Shape } from "@/components/recipes/shapes";
import dashboardShot from "../../public/screenshots/dashboard.png";
import recipeShot from "../../public/screenshots/recipe.png";
import logShot from "../../public/screenshots/log.png";
import weekShot from "../../public/screenshots/week.png";

const steps = [
  {
    title: "Write it down once",
    body: "Ingredients, method and nutrition per serving — the recipes you actually make, not a feed of ones you won't.",
    field: "bg-blush",
    shapes: [
      ["lemon", "-top-14 -right-14 size-44 lg:-top-24 lg:-right-20 lg:size-80"],
      ["leaf", "hidden -rotate-12 lg:block lg:-bottom-24 lg:-left-10 lg:size-72"],
    ],
    image: recipeShot,
    alt: "A recipe page with a cover drawn from its ingredients, nutrition per serving, the ingredient list and numbered method steps.",
  },
  {
    title: "Log it when you eat it",
    body: "Pick the recipe and how many servings. Had something else? Add it by hand. Every day adds itself up.",
    field: "bg-sky",
    shapes: [
      ["berry", "-top-10 -right-12 size-40 lg:-top-16 lg:right-[34%] lg:size-64"],
      ["cup", "hidden lg:block lg:right-16 lg:-bottom-16 lg:size-64"],
    ],
    image: logShot,
    alt: "The food log, grouped by day with calorie and macro totals for each day.",
  },
  {
    title: "See the week",
    body: "Today against your goal, the last seven days side by side, and the recipes you keep coming back to.",
    field: "bg-yolk",
    shapes: [
      ["tomato", "-top-14 -right-14 size-44 rotate-12 lg:-top-24 lg:-right-20 lg:size-80"],
      ["onion", "hidden -rotate-12 lg:block lg:-bottom-28 lg:left-[26%] lg:size-64"],
    ],
    image: weekShot,
    alt: "Today's calories and macros beside a bar chart of the last seven days, with a line marking the daily goal.",
  },
];

function Screenshot({ src, alt, sizes }) {
  return (
    <div className="overflow-hidden rounded-xl bg-paper shadow-warm-lg">
      <Image src={src} alt={alt} placeholder="blur" className="w-full" sizes={sizes} />
    </div>
  );
}

// A full-width block of colour with ingredients cropped by its edges.
function Band({ field, shapes, children }) {
  return (
    <div className={`relative isolate overflow-hidden ${field}`}>
      {shapes.map(([name, position]) => (
        <Shape key={name} name={name} className={`absolute -z-10 ${position}`} />
      ))}
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">{children}</div>
    </div>
  );
}

function DemoButton({ variant }) {
  return (
    <form method="post" action="/api/demo">
      <button type="submit" className={buttonClasses(variant, "px-5 py-3")}>
        Try the demo
      </button>
    </form>
  );
}

export default async function Home() {
  if (await getSession()) redirect("/dashboard");
  const showDemo = demoEnabled();

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <div className="focus-ink bg-yolk">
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
                  {showDemo && <DemoButton variant="ink" />}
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

        <section aria-labelledby="overview-heading">
          <Band
            field="bg-sage"
            shapes={[
              ["carrot", "-top-12 -right-10 size-40 rotate-12 lg:-top-12 lg:right-10 lg:size-72"],
              ["egg", "hidden lg:block lg:top-1/2 lg:-left-28 lg:size-72"],
            ]}
          >
            <h2
              id="overview-heading"
              className="mb-10 max-w-2xl pr-20 text-4xl leading-[1.05] font-semibold text-balance sm:text-5xl lg:mb-14 lg:pr-0 lg:text-6xl"
            >
              Open it and you know where today stands.
            </h2>
            <Screenshot
              src={dashboardShot}
              sizes="(min-width: 1152px) 1104px, 100vw"
              alt="The overview: today's calories against a 2,100 kcal goal, protein, carbs and fat, a seven-day calorie chart and the most-logged recipes."
            />
          </Band>
        </section>

        <section aria-labelledby="how-heading">
          <h2 id="how-heading" className="sr-only">
            How it works
          </h2>
          <ol>
            {steps.map((step, i) => (
              <li key={step.title}>
                <Band field={step.field} shapes={step.shapes}>
                  <div
                    className={`grid items-center gap-10 lg:gap-16 ${i % 2 ? "lg:grid-cols-[1.7fr_1fr]" : "lg:grid-cols-[1fr_1.7fr]"}`}
                  >
                    <div className={i % 2 ? "lg:order-last" : ""}>
                      <span aria-hidden="true" className="font-serif text-6xl leading-none">
                        {i + 1}
                      </span>
                      <h3 className="mt-4 text-4xl leading-[1.05] font-semibold text-balance lg:text-5xl">
                        {step.title}
                      </h3>
                      <p className="mt-5 max-w-md text-lg">{step.body}</p>
                    </div>
                    <Screenshot
                      src={step.image}
                      alt={step.alt}
                      sizes="(min-width: 1024px) 660px, 100vw"
                    />
                  </div>
                </Band>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="start-heading" className="text-cream">
          <Band
            field="focus-cream bg-ink"
            shapes={[
              [
                "grain",
                "-right-8 -bottom-10 size-32 rotate-12 lg:right-16 lg:-bottom-16 lg:size-96",
              ],
            ]}
          >
            <h2
              id="start-heading"
              className="max-w-2xl text-5xl leading-[1.02] font-semibold text-balance text-cream lg:text-7xl"
            >
              Start with whatever you had for breakfast.
            </h2>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              {showDemo && <DemoButton variant="secondary" />}
              <Link
                href="/register"
                className={
                  showDemo
                    ? "font-medium underline underline-offset-4 hover:no-underline"
                    : buttonClasses("secondary", "px-5 py-3")
                }
              >
                Create an account
              </Link>
            </div>
          </Band>
        </section>
      </main>

      <footer className="border-t border-cream/20 focus-cream bg-ink text-cream">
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
