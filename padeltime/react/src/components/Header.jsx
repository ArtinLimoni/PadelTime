import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Wordmark from "./Wordmark";
import { NAV_LINKS } from "../data/courts";

export default function Header() {
  // State: a është e hapur menuja në celular
  const [open, setOpen] = useState(false);
  const current = "Fushat";

  const desktopLink = (label) =>
    `relative py-2 text-sm font-semibold transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:bg-accent after:transition-transform after:origin-left ${
      label === current ? "text-foreground after:scale-x-100" : "text-muted-foreground hover:text-foreground after:scale-x-0 hover:after:scale-x-100"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <nav aria-label="Navigimi kryesor" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:h-20 md:px-8">
        <a href="#" className="flex min-h-11 items-center gap-3" aria-label="PadelTime — Kryefaqja">
          <img src="/images/padellogo.png" alt="" width="40" height="40" className="h-12 w-12 object-contain md:h-20 md:w-20" />
          <Wordmark className="text-xl" />
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((label) => (
            <li key={label}>
              <a href="#" className={desktopLink(label)} aria-current={label === current ? "page" : undefined}>{label}</a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href="#" className="hidden min-h-11 items-center gap-2 bg-accent px-5 text-sm font-bold uppercase tracking-wider text-accent-foreground transition hover:bg-foreground hover:text-accent sm:inline-flex">
            Rezervo tani <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Mbyll menunë" : "Hap menunë"}
            className="inline-flex h-11 w-11 items-center justify-center border border-border text-foreground transition hover:border-foreground lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-border bg-background lg:hidden">
          <ul className="mx-auto max-w-7xl px-5 py-2">
            {NAV_LINKS.map((label, i) => (
              <li key={label} className="border-b border-border last:border-0">
                <a
                  href="#"
                  className={`flex min-h-14 items-center justify-between text-lg font-semibold ${
                    label === current ? "border-l-2 border-accent pl-3 text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {label}
                  <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="px-5 pb-5">
            <a href="#" className="flex min-h-12 w-full items-center justify-center gap-2 bg-accent text-sm font-bold uppercase tracking-wider text-accent-foreground">
              Rezervo tani <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
