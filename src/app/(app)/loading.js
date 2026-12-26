export default function Loading() {
  return (
    <div aria-busy="true" aria-live="polite" className="animate-pulse">
      <span className="sr-only">Loading…</span>
      <div className="h-72 bg-cream-dark" />
      <div className="relative mx-auto -mt-16 grid max-w-6xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="card h-56" />
        ))}
      </div>
    </div>
  );
}
