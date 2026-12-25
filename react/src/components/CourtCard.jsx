import PriceTag from "./PriceTag";

// Karta e një fushe. Prop: court (objekt nga data/courts.js).
export default function CourtCard({ court }) {
  return (
    <li className="bg-background">
      <a href="#" className="group flex h-full flex-col p-5 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={court.image}
            alt={`${court.name} — fushë padeli ${court.type.toLowerCase()}`}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          <PriceTag price={court.price} />
        </div>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-primary">{court.type}</p>
        <h2 className="mt-2 text-2xl font-bold">{court.name}</h2>
        <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{court.short}</p>
        <span className="mt-6 border-t border-border pt-4 text-sm font-semibold text-primary transition group-hover:translate-x-1">Shiko detajet →</span>
      </a>
    </li>
  );
}
