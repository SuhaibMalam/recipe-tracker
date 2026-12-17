import Link from "next/link";
import { REPO_URL, SITE_NAME } from "@/lib/site";

export const metadata = {
  title: "Privacy",
  description: `What ${SITE_NAME} stores about you, where it lives, and how to delete it.`,
};

const sections = [
  {
    title: "What is stored",
    items: [
      "Your name, email address and a hashed password. The password itself is never stored.",
      "The recipes you save, the food you log, and your daily calorie goal if you set one.",
      "For each sign-in, the IP address and browser it came from. IP addresses are also used to limit repeated sign-in attempts.",
    ],
  },
  {
    title: "Cookies",
    items: [
      "Sign-in cookies that keep you signed in.",
      "A timezone cookie, so “today” in your food log means your today.",
      "There are no advertising or analytics cookies.",
    ],
  },
  {
    title: "Who handles it",
    items: [
      "Vercel hosts the site and Neon hosts the database, in the United States.",
      "Gmail delivers password reset emails.",
      "Your data isn't sold or used for advertising.",
    ],
  },
  {
    title: "Deleting it",
    items: [
      "Settings → Delete account removes your account, sign-ins, recipes and food log straight away.",
      "Ingredient names such as “garlic” stay in a shared list that isn't linked to you.",
      "Copies may remain for a limited time in the hosting providers' backups and logs.",
    ],
  },
  {
    title: "The demo account",
    items: [
      "Everyone who tries the demo shares one account. Anything you type there is visible to other visitors, so don't enter personal details.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-10 sm:px-6">
      <Link href="/" className="font-serif text-xl font-semibold tracking-tight">
        {SITE_NAME}
      </Link>
      <h1 className="mt-12 text-4xl font-semibold">Privacy</h1>
      <p className="mt-3 text-ink-muted">Last updated 17 December 2026</p>

      {sections.map(({ title, items }) => (
        <section key={title} className="mt-10">
          <h2 className="text-2xl font-semibold">{title}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Questions</h2>
        <p className="mt-3">
          <a href={`${REPO_URL}/issues`} className="font-medium underline underline-offset-4">
            Open an issue on GitHub
          </a>
          . Issues are public, so leave out anything personal.
        </p>
      </section>
    </main>
  );
}
