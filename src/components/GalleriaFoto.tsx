"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Photo } from "@/components/Photo";
import type { Foto } from "@/content/types";

/**
 * Galleria a righe giustificate: ogni foto tiene le sue proporzioni (niente piatti tagliati)
 * e l'ordine resta quello del racconto. Un clic apre la foto grande, con frecce, tastiera e swipe.
 */
export function GalleriaFoto({ foto: lista, titolo }: { foto: Foto[]; titolo: string }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const touchX = useRef<number | null>(null);
  const n = lista.length;

  const vai = useCallback((d: number) => setI((x) => (x + d + n) % n), [n]);

  const apri = (k: number) => {
    setI(k);
    dlg.current?.showModal();
  };

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") vai(1);
      if (e.key === "ArrowLeft") vai(-1);
    };
    // Un clic sullo sfondo scuro chiude la foto.
    const onClick = (e: MouseEvent) => {
      if (e.target === d) d.close();
    };
    d.addEventListener("keydown", onKey);
    d.addEventListener("click", onClick);
    return () => {
      d.removeEventListener("keydown", onKey);
      d.removeEventListener("click", onClick);
    };
  }, [vai]);

  const f = lista[i];

  return (
    <>
      <ul className="galleria" aria-label={titolo}>
        {lista.map((x, k) => {
          const ar = x.width && x.height ? x.width / x.height : 1.5;
          return (
            <li key={x.src} className="galleria-item" style={{ flexGrow: ar, flexBasis: `calc(${ar} * var(--galleria-h))` }}>
              <button
                type="button"
                className="galleria-btn"
                style={{ aspectRatio: `${ar}` }}
                onClick={() => apri(k)}
                aria-haspopup="dialog"
                aria-label={`Ingrandisci: ${x.alt}`}
              >
                <Photo foto={x} sizes={ar < 1 ? "(max-width: 760px) 50vw, 300px" : "(max-width: 760px) 100vw, 640px"} />
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dlg}
        className="lightbox"
        aria-label={`${titolo}: foto ${i + 1} di ${n}`}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) vai(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {f ? (
          <figure className="lightbox-fig">
            <Photo key={f.src} foto={f} sizes="94vw" className="lightbox-img" priority />
            <figcaption className="lightbox-cap">
              <span>{f.alt}</span>
              <span className="lightbox-n" aria-hidden="true">
                {i + 1} / {n}
              </span>
            </figcaption>
          </figure>
        ) : null}
        <button type="button" className="lightbox-nav prev" onClick={() => vai(-1)} aria-label="Foto precedente">
          <span aria-hidden="true">‹</span>
        </button>
        <button type="button" className="lightbox-nav next" onClick={() => vai(1)} aria-label="Foto successiva">
          <span aria-hidden="true">›</span>
        </button>
        <button type="button" className="lightbox-close" onClick={() => dlg.current?.close()} autoFocus>
          Chiudi
        </button>
      </dialog>
    </>
  );
}
