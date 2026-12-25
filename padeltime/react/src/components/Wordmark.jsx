// Logo tekstual. Prop-i `light` e kthen në versionin për sfond të errët.
export default function Wordmark({ className = "", light = false }) {
  return (
    <span className={`font-extrabold tracking-tight ${className}`}>
      <span className={light ? "text-white" : "text-foreground"}>PADEL</span>
      <span className={light ? "text-accent" : "text-primary"}>TIME</span>
    </span>
  );
}
