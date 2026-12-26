import { Shape } from "@/components/recipes/shapes";

export default function EmptyState({ title, children, action }) {
  return (
    <section className="card flex flex-col items-center px-6 py-14 text-center">
      <Shape name="bowl" className="mb-5 size-32 rounded-full bg-yolk p-5" />
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="mt-2 max-w-sm text-ink-muted">{children}</p>
      {action && <div className="mt-6">{action}</div>}
    </section>
  );
}
