import { formatNumber } from "@/lib/format";
import { macroSplit } from "@/lib/macros";

const STYLES = {
  protein: { label: "Protein", color: "bg-macro-protein" },
  carbs: { label: "Carbs", color: "bg-macro-carbs" },
  fat: { label: "Fat", color: "bg-macro-fat" },
};

export default function MacroSplit({ totals, className = "" }) {
  const { parts, unrecorded } = macroSplit(totals);

  return (
    <div className={className}>
      <div
        aria-hidden="true"
        className="flex h-3 gap-0.5 overflow-hidden rounded-full bg-cream-dark"
      >
        {parts
          .filter((p) => p.share > 0)
          .map((p) => (
            <div
              key={p.key}
              className={STYLES[p.key].color}
              style={{ width: `${p.share * 100}%` }}
            />
          ))}
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-3">
        {parts.map((p) => (
          <div key={p.key}>
            <dt className="flex items-center gap-1.5 text-sm text-ink-muted">
              <span aria-hidden="true" className={`size-2.5 rounded-full ${STYLES[p.key].color}`} />
              {STYLES[p.key].label}
            </dt>
            <dd className="mt-0.5 text-xl font-semibold">
              {formatNumber(p.grams)}
              <span className="ml-0.5 text-sm font-normal text-ink-muted">g</span>
            </dd>
          </div>
        ))}
      </dl>
      {unrecorded >= 5 && (
        <p className="mt-3 text-sm text-ink-muted">
          About {formatNumber(Math.round(unrecorded / 10) * 10)} kcal logged without macros.
        </p>
      )}
    </div>
  );
}
