// Etiketa e çmimit mbi foto. Prop: price (numër).
export default function PriceTag({ price }) {
  return (
    <span className="absolute left-0 top-0 bg-accent px-3 py-2 text-xs font-bold uppercase tracking-widest text-accent-foreground">
      €{price}/orë
    </span>
  );
}
