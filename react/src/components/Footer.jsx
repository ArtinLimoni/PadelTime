import Wordmark from "./Wordmark";
import { NAV_LINKS } from "../data/courts";

export default function Footer() {
  return (
    <footer className="bg-secondary text-white">
      <div className="mx-auto max-w-7xl px-5 pt-16 md:px-8 md:pt-24">
        <div className="grid gap-12 border-b border-white/15 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Wordmark light className="block text-6xl leading-none md:text-7xl" />
            <p className="mt-6 max-w-sm font-serif text-2xl italic text-white/75">Luaj më shumë, prit më pak.</p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-accent">Navigimi</h2>
              <ul className="space-y-1">
                {NAV_LINKS.map((label) => (
                  <li key={label}>
                    <a href="#" className="inline-flex min-h-9 items-center text-sm text-white/75 transition hover:text-accent">{label}</a>
                  </li>
                ))}
                <li>
                  <a href="#" className="inline-flex min-h-9 items-center text-sm font-semibold text-white hover:text-accent">Rezervo tani →</a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-accent">Orari</h2>
              <p className="text-sm text-white/75">E hënë–E diel</p>
              <p className="mt-1 text-3xl font-light tabular-nums">08:00–23:00</p>
            </div>
            <div>
              <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-accent">Kontakt</h2>
              <ul className="space-y-3 text-sm text-white/75">
                <li>+383 45 428 418</li>
                <li>info@padeltime.com</li>
                <li>Prishtinë</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 PadelTime. Projekt studentor.</p>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 bg-accent" aria-hidden="true" /> 2 kundër 2 · 4 lojtarë · 1 fushë
          </span>
        </div>
      </div>
    </footer>
  );
}
