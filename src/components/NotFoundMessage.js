import Link from "next/link";
import { Shape } from "@/components/recipes/shapes";
import { buttonClasses } from "@/components/ui/Button";

export default function NotFoundMessage({ as: Tag = "div" }) {
  return (
    <Tag className="focus-ink flex min-h-[calc(100vh-4rem)] flex-1 flex-col items-center justify-center bg-yolk px-6 py-24 text-center">
      <Shape name="bowl" className="size-40" />
      <h1 className="mt-6 text-5xl font-semibold">Not in the recipe box</h1>
      <p className="mt-4 max-w-sm text-lg">
        This page doesn&apos;t exist, or it belongs to someone else&apos;s kitchen.
      </p>
      <Link href="/dashboard" className={buttonClasses("ink", "mt-6")}>
        Back to your overview
      </Link>
    </Tag>
  );
}
