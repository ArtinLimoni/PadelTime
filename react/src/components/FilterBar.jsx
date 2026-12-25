import { FILTERS, SORT_OPTIONS } from "../data/courts";

// Shiriti i filtrave. Props: filter, sort, count dhe funksionet onFilter / onSort.
export default function FilterBar({ filter, sort, count, onFilter, onSort }) {
  return (
    <div className="flex flex-col gap-4 border-b border-border py-6 sm:flex-row sm:items-center sm:justify-between">
      <div role="group" aria-label="Filtro sipas llojit" className="flex flex-wrap">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => onFilter(f)}
            className={`-ml-px min-h-11 border px-5 text-xs font-semibold uppercase tracking-widest transition first:ml-0 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              filter === f ? "border-secondary bg-secondary text-secondary-foreground" : "border-border bg-background hover:border-primary hover:text-primary"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-5">
        <span className="text-sm text-muted-foreground" aria-live="polite">
          <strong className="font-bold text-foreground tabular-nums">{count}</strong> fusha
        </span>
        <label className="sr-only" htmlFor="court-sort">Rendit</label>
        <select
          id="court-sort"
          value={sort}
          onChange={(e) => onSort(e.target.value)}
          className="min-h-11 border border-input bg-background px-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-primary"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
