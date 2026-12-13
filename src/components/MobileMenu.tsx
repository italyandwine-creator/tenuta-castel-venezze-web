"use client";

import Link from "next/link";
import { useRef } from "react";

/** Menu a tendina per tablet e telefono: si chiude da solo quando si sceglie una voce. */
export function MobileMenu({ items }: { items: { href: string; label: string }[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details className="menu-mobile" ref={ref}>
      <summary aria-label="Apri il menu">
        <span className="burger" aria-hidden="true" />
        Menu
      </summary>
      <nav aria-label="Principale, telefono" className="menu-mobile-list">
        {items.map((n) => (
          <Link key={n.label} href={n.href} onClick={() => ref.current?.removeAttribute("open")}>
            {n.label}
          </Link>
        ))}
      </nav>
    </details>
  );
}
