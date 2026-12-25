import { useMemo, useState } from "react";
import FilterBar from "../components/FilterBar";
import CourtCard from "../components/CourtCard";
import { courts, FILTERS } from "../data/courts";

export default function CourtsPage() {
  // State: filtri aktiv dhe mënyra e renditjes
  const [filter, setFilter] = useState(FILTERS[0]);
  const [sort, setSort] = useState("asc");

  // Lista e llogaritur nga state (filtrim + renditje)
  const list = useMemo(() => {
    const filtered = filter === FILTERS[0] ? courts : courts.filter((c) => c.type === filter);
    return [...filtered].sort((a, b) => (sort === "asc" ? a.price - b.price : b.price - a.price));
  }, [filter, sort]);

  return (
    <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <header className="grid gap-6 border-b border-border pb-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">PadelTime</p>
          <h1 className="animate-rise mt-4 text-6xl font-extrabold leading-[0.9] sm:text-8xl">Fushat</h1>
        </div>
        <p className="animate-rise font-serif text-xl leading-relaxed text-muted-foreground lg:col-span-4" style={{ animationDelay: "120ms" }}>
          Tre fusha me xham, bar blu dhe ndriçim për lojë deri në 23:00.
        </p>
      </header>

      <FilterBar filter={filter} sort={sort} count={list.length} onFilter={setFilter} onSort={setSort} />

      <ul className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
        {list.map((court) => (
          <CourtCard key={court.slug} court={court} />
        ))}
      </ul>
    </div>
  );
}
