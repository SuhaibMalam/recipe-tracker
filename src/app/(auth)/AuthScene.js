"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_NAME } from "@/lib/site";
import { SHAPES } from "@/components/recipes/shapes";

// Ingredients cropped by the edges of the page, behind the form card.
const SCENES = {
  kitchen: [
    ["tomato", "-top-16 -right-14 size-52 rotate-12 lg:-top-28 lg:-right-24 lg:size-96"],
    ["leaf", "hidden -rotate-12 lg:block lg:-bottom-20 lg:left-[30%] lg:size-72"],
    ["lemon", "-bottom-16 -left-14 size-44 lg:-bottom-28 lg:-left-20 lg:size-96"],
    ["garlic", "hidden rotate-12 lg:block lg:-right-16 lg:-bottom-16 lg:size-72"],
  ],
  joining: [
    ["carrot", "-top-12 -right-10 size-44 rotate-12 lg:-top-20 lg:-right-16 lg:size-80"],
    ["onion", "-bottom-16 -left-14 size-44 -rotate-12 lg:-bottom-28 lg:-left-20 lg:size-80"],
    ["egg", "hidden rotate-12 lg:block lg:-right-20 lg:-bottom-20 lg:size-72"],
  ],
};

const steps = [
  ["grain", "Save a recipe you cook often"],
  ["cup", "Log it whenever you eat it"],
  ["tomato", "See what your week adds up to"],
];

function Shape({ name, className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className={className}>
      {SHAPES[name]}
    </svg>
  );
}

export default function AuthScene({ showDemo, children }) {
  const pathname = usePathname();
  const joining = pathname === "/register";

  return (
    <div
      className={`relative isolate flex min-h-screen flex-col overflow-hidden ${joining ? "bg-sage" : "bg-yolk"}`}
    >
      {SCENES[joining ? "joining" : "kitchen"].map(([name, position]) => (
        <Shape key={name} name={name} className={`absolute -z-10 ${position}`} />
      ))}

      <header className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6">
        <Link href="/" className="font-serif text-xl font-semibold tracking-tight">
          {SITE_NAME}
        </Link>
      </header>

      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-16 px-4 pt-6 pb-24 sm:px-6 lg:grid-cols-[1fr_28rem]">
        <div className="hidden lg:block">
          {joining ? (
            <>
              <p className="max-w-lg font-serif text-5xl leading-[1.08] font-semibold text-balance">
                Three things, and the sums are done for you.
              </p>
              <ol className="mt-10 space-y-6">
                {steps.map(([shape, text]) => (
                  <li key={shape} className="flex items-center gap-5 text-lg font-medium">
                    <Shape name={shape} className="size-14 shrink-0" />
                    {text}
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <p className="max-w-lg font-serif text-7xl leading-[1.02] font-semibold text-balance">
              So, what did you eat?
            </p>
          )}
        </div>

        <main className="mx-auto w-full max-w-md">
          <div className="rounded-2xl bg-paper p-6 shadow-warm-lg sm:p-10">{children}</div>
          {showDemo && pathname === "/login" && (
            <form
              method="post"
              action="/api/demo"
              className="mt-4 flex items-center justify-between gap-4 rounded-2xl bg-ink px-6 py-4 text-cream sm:px-10"
            >
              <p className="text-sm">Just looking around?</p>
              <button
                type="submit"
                className="rounded-lg bg-cream px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-cream-dark focus-visible:outline-cream"
              >
                Try the demo
              </button>
            </form>
          )}
        </main>
      </div>
    </div>
  );
}
