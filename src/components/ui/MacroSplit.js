import { formatNumber } from "@/lib/format";

// Energy per gram, so the bar shows where the calories came from rather than raw weight.
const MACROS = [
  { key: "protein", label: "Protein", kcal: 4, color: "bg-macro-protein" },
  { key: "carbs", label: "Carbs", kcal: 4, color: "bg-macro-carbs" },
  { key: "fat", label: "Fat", kcal: 9, color: "bg-macro-fat" },
];

export default function MacroSplit({ totals, className = "" }) {
  const parts = MACROS.map((m) => ({ ...m, grams: totals[m.key] ?? 0 }));
  const energy = parts.reduce((sum, p) => sum + p.grams * p.kcal, 0);

  return (
    <div className={className}>
      <div aria-hidden="true" className="flex h-3 gap-0.5 overflow-hidden rounded-full">
        {energy > 0 ? (
          parts
            .filter((p) => p.grams > 0)
            .map((p) => (
              <div
                key={p.key}
                className={p.color}
                style={{ width: `${((p.grams * p.kcal) / energy) * 100}%` }}
              />
            ))
        ) : (
          <div className="w-full bg-cream-dark" />
        )}
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-3">
        {parts.map((p) => (
          <div key={p.key}>
            <dt className="flex items-center gap-1.5 text-sm text-ink-muted">
              <span aria-hidden="true" className={`size-2.5 rounded-full ${p.color}`} />
              {p.label}
            </dt>
            <dd className="mt-0.5 text-xl font-semibold">
              {formatNumber(p.grams)}
              <span className="ml-0.5 text-sm font-normal text-ink-muted">g</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
