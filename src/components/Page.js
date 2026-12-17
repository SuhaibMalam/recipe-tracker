import Link from "next/link";
import { FIELDS } from "@/components/recipes/RecipeCover";
import { Shape } from "@/components/recipes/shapes";

// A signed-in page: a full-width block of colour with the title on it, and content that
// overlaps its lower edge. `art` replaces the drawings, for pages that bring their own.
export default function Page({
  field,
  shapes = [],
  art,
  back,
  title,
  summary,
  actions,
  as: Tag = "div",
  children,
}) {
  return (
    <Tag>
      <header className={`focus-ink relative isolate overflow-hidden ${FIELDS[field]}`}>
        {art}
        {shapes.map(([name, position]) => (
          <Shape key={name} name={name} className={`absolute -z-10 ${position}`} />
        ))}
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-28 sm:px-6 lg:pt-14 lg:pb-32">
          <div className={art ? "md:w-1/2 md:pr-10" : "max-w-2xl pr-16 sm:pr-40 lg:pr-0"}>
            {back && (
              <Link
                href={back.href}
                className="mb-4 inline-block text-sm font-medium underline-offset-4 hover:underline"
              >
                ← {back.label}
              </Link>
            )}
            <h1 className="text-5xl leading-[1.02] font-semibold text-balance wrap-break-word hyphens-auto lg:text-6xl">
              {title}
            </h1>
            {summary && <p className={`mt-4 text-lg ${art ? "md:w-4/5" : ""}`}>{summary}</p>}
          </div>
          {actions && <div className="mt-7 flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
      </header>
      <div className="relative mx-auto -mt-16 max-w-6xl px-4 pb-16 sm:px-6">{children}</div>
    </Tag>
  );
}
