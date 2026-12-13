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
export function HeroVideo({ poster, posterPiccolo, alt, foto }: { poster: string; posterPiccolo: string; alt: string; foto: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  // Finito il video (o se non parte affatto) torna la foto di copertina.
  const [finito, setFinito] = useState(false);
  // La foto finale si scarica solo quando il video è partito (o non parte), non al primo caricamento.
  const [caricaFoto, setCaricaFoto] = useState(false);
  // Le foto del sito (public/foto) hanno anche le misure 640 e 1200; quelle da Sanity no.
  const locale = foto.startsWith("/foto/") && foto.endsWith(".webp");
  const base = foto.replace(/\.webp$/, "");
  const [inPausa, setInPausa] = useState(true); // il video parte fermo: lo avvia l'effetto qui sotto

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const onPause = () => setInPausa(true);
    const onPlay = () => {
      setInPausa(false);
      setCaricaFoto(true);
      setFinito(false);
    };
    const onEnded = () => {
      setCaricaFoto(true);
      setFinito(true);
    };
    v.addEventListener("pause", onPause);
    v.addEventListener("play", onPlay);
    v.addEventListener("ended", onEnded);
    const avvia = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || connessioneLenta()) {
        setCaricaFoto(true);
        setFinito(true);
        return;
      }
      v.preload = "auto";
      v.play().catch(() => {
        onPause();
        setCaricaFoto(true);
        setFinito(true);
      });
    };
    if (document.readyState === "complete") avvia();
    else window.addEventListener("load", avvia, { once: true });
    return () => {
      window.removeEventListener("load", avvia);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("ended", onEnded);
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
      {/* Il primo fotogramma è una vera immagine con due misure: è lei che Google misura (LCP). */}
      {/* eslint-disable-next-line @next/next/no-img-element -- poster già in WebP in due misure */}
      <img
        src={poster}
        srcSet={`${posterPiccolo} 1200w, ${poster} 1600w`}
        sizes="(max-width: 760px) 160vw, (max-width: 1440px) 100vw, 1312px"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="ph hero-img hero-poster"
      />
      <video
        ref={ref}
        className="ph hero-img"
        muted
        playsInline
        preload="none"
        aria-label={alt}
      >
        <source src="/video/tenuta-720.mp4" type="video/mp4" media="(max-width: 760px)" />
        <source src="/video/tenuta-1280.mp4" type="video/mp4" />
      </video>
      {/* eslint-disable-next-line @next/next/no-img-element -- foto già in WebP in tre misure */}
      <img
        src={caricaFoto ? foto : undefined}
        srcSet={caricaFoto && locale ? `${base}-640.webp 640w, ${base}-1200.webp 1200w, ${foto} 2000w` : undefined}
        sizes="(max-width: 760px) 160vw, (max-width: 1440px) 100vw, 1312px"
        alt=""
        aria-hidden="true"
        decoding="async"
        className={`ph hero-img hero-foto-fine${finito ? " visibile" : ""}`}
      />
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
        <video ref={vid} controls playsInline preload="none">
          <source src="/video/tenuta.mp4" type="video/mp4" />
        </video>
        <form method="dialog">
          <button className="video-chiudi" aria-label="Chiudi il video">×</button>
        </form>
      </dialog>
    </>
  );
}
