"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Video di sfondo dell'apertura: senza audio, in loop, versione leggera su telefono.
 * Chi ha chiesto meno movimento, o ha la connessione lenta / risparmio dati, vede la foto ferma.
 * Il video si scarica solo dopo il caricamento della pagina, così non rallenta la prima foto (LCP).
 * Il pulsante «Pausa» resta sempre disponibile.
 */
type Conn = { saveData?: boolean; effectiveType?: string };
function connessioneLenta() {
  const c = (navigator as Navigator & { connection?: Conn }).connection;
  return Boolean(c && (c.saveData || /(^|-)2g|3g/.test(c.effectiveType ?? "")));
}
export function HeroVideo({ poster, alt }: { poster: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [inPausa, setInPausa] = useState(true); // il video parte fermo: lo avvia l'effetto qui sotto

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const onPause = () => setInPausa(true);
    const onPlay = () => setInPausa(false);
    v.addEventListener("pause", onPause);
    v.addEventListener("play", onPlay);
    const avvia = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || connessioneLenta()) return;
      v.preload = "auto";
      v.play().catch(onPause);
    };
    if (document.readyState === "complete") avvia();
    else window.addEventListener("load", avvia, { once: true });
    return () => {
      window.removeEventListener("load", avvia);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("play", onPlay);
    };
  }, []);

  const cambia = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <>
      <video
        ref={ref}
        className="ph hero-img"
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={alt}
      >
        <source src="/video/tenuta-720.mp4" type="video/mp4" media="(max-width: 760px)" />
        <source src="/video/tenuta-1280.mp4" type="video/mp4" />
      </video>
      <button type="button" className="hero-pausa" onClick={cambia} aria-pressed={inPausa}>
        {inPausa ? (
          <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M8 5v14l11-7z" /></svg>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M7 5h4v14H7zm6 0h4v14h-4z" /></svg>
        )}
        <span className="sr-only">{inPausa ? "Riprendi il video" : "Metti in pausa il video"}</span>
      </button>
    </>
  );
}

/** Pulsante che apre il video completo, con l'audio, in una finestra. */
export function VideoButton({ className = "btn line", children }: { className?: string; children: React.ReactNode }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  return (
    <>
      <button
        type="button"
        className={className}
        aria-haspopup="dialog"
        onClick={() => {
          dlg.current?.showModal();
          vid.current?.play().catch(() => {});
        }}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M8 5v14l11-7z" /></svg>
        {children}
      </button>
      <dialog
        ref={dlg}
        className="video-dialog"
        aria-label="Video della tenuta"
        onClose={() => vid.current?.pause()}
        onClick={(e) => {
          if (e.target === dlg.current) dlg.current?.close();
        }}
      >
        <video ref={vid} controls playsInline preload="none" poster="/video/tenuta-poster.webp">
          <source src="/video/tenuta.mp4" type="video/mp4" />
        </video>
        <form method="dialog">
          <button className="video-chiudi" aria-label="Chiudi il video">×</button>
        </form>
      </dialog>
    </>
  );
}
