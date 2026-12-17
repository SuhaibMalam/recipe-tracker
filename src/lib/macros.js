// Energy per gram, so a split shows where the calories came from rather than raw weight.
const KCAL_PER_GRAM = { protein: 4, carbs: 4, fat: 9 };

// Labels round, and fibre and alcohol count differently, so a small gap is normal.
const TOLERANCE = 0.1;

// Each macro's share of the calories, plus any calories logged without macros.
export function macroSplit({ calories, ...totals }) {
  const parts = Object.entries(KCAL_PER_GRAM).map(([key, kcal]) => {
    const grams = totals[key] ?? 0;
    return { key, grams, energy: grams * kcal };
  });
  const energy = parts.reduce((sum, p) => sum + p.energy, 0);
  const gap = calories - energy;
  const unrecorded = gap > calories * TOLERANCE ? Math.round(gap) : 0;
  const whole = energy + unrecorded || 1;

  return { parts: parts.map((p) => ({ ...p, share: p.energy / whole })), unrecorded };
}
