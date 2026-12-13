"use client";

/* eslint-disable @next/next/no-img-element -- anteprima già in WebP */
import { useEffect, useRef, useState } from "react";

type Props = {
  nome: string; // es. "piscina": usa /pano/<nome>-4096.webp, -2048.webp, -anteprima.webp
  titolo: string;
  alt: string;
  yaw?: number; // gradi: dove guarda all'inizio
  pitch?: number;
};

const VS = `attribute vec2 p; varying vec2 v; void main(){ v = p; gl_Position = vec4(p, 0.0, 1.0); }`;
const FS = `precision highp float;
varying vec2 v;
uniform sampler2D t;
uniform float yaw, pitch, tanHalf, aspect;
const float PI = 3.14159265;
void main(){
  vec3 d = normalize(vec3(v.x * tanHalf * aspect, v.y * tanHalf, -1.0));
  float cp = cos(pitch), sp = sin(pitch);
  d = vec3(d.x, d.y * cp - d.z * sp, d.y * sp + d.z * cp);
  float cy = cos(yaw), sy = sin(yaw);
  d = vec3(d.x * cy - d.z * sy, d.y, d.x * sy + d.z * cy);
  float lon = atan(d.x, -d.z);
  float lat = asin(clamp(d.y, -1.0, 1.0));
  gl_FragColor = texture2D(t, vec2(lon / (2.0 * PI) + 0.5, 0.5 - lat / PI));
}`;

/**
 * Foto a 360° esplorabile: si trascina col mouse o col dito, si usa con le frecce della tastiera.
 * Il visore (WebGL, senza librerie) parte solo quando la foto entra nello schermo.
 * Senza WebGL resta l'anteprima piatta.
 */
export function Panorama360({ nome, titolo, alt, yaw = 0, pitch = 0 }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [pronto, setPronto] = useState(false);
  const [mosso, setMosso] = useState(false);

  useEffect(() => {
    const el = box.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    let stop = () => {};
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        stop = avvia(el, cv, { yaw, pitch, nome, onReady: () => setPronto(true), onMove: () => setMosso(true) });
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      stop();
    };
  }, [nome, yaw, pitch]);

  return (
    <figure className="pano">
      <div
        ref={box}
        className={`pano-box${pronto ? " pano-pronto" : ""}`}
        tabIndex={0}
        role="img"
        aria-label={`${alt}. Foto a 360 gradi: trascina o usa le frecce per guardarti intorno.`}
      >
        <img src={`/pano/${nome}-anteprima.webp`} alt="" className="pano-anteprima" loading="lazy" decoding="async" />
        <canvas ref={canvas} className="pano-canvas" />
        <span className={`pano-hint${mosso ? " pano-hint-via" : ""}`} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M12 4c4.4 0 8 1.6 8 3.5v.6l1.3-1.3 1.4 1.4L19 11.9l-3.7-3.7 1.4-1.4 1.2 1.2C17.4 7 15 6 12 6S6.6 7 5.6 8l1.2-1.2 1.4 1.4L4.5 12 .8 8.2l1.4-1.4L4 8.1v-.6C4 5.6 7.6 4 12 4zm0 6a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" /></svg>
          Trascina per guardarti intorno
        </span>
        <button
          type="button"
          className="pano-full"
          onClick={() => {
            const el = box.current;
            if (!el) return;
            if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
            else el.requestFullscreen?.().catch(() => {});
          }}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z" /></svg>
          <span className="sr-only">Schermo intero</span>
        </button>
      </div>
      <figcaption className="pano-cap">{titolo}</figcaption>
    </figure>
  );
}

function avvia(
  el: HTMLElement,
  cv: HTMLCanvasElement,
  o: { yaw: number; pitch: number; nome: string; onReady: () => void; onMove: () => void },
): () => void {
  const gl = cv.getContext("webgl", { antialias: false, alpha: false });
  if (!gl) return () => {};

  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return () => {};
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  const uYaw = u("yaw"), uPitch = u("pitch"), uTan = u("tanHalf"), uAsp = u("aspect");

  const rad = Math.PI / 180;
  let yaw = o.yaw * rad;
  let pitch = o.pitch * rad;
  let fov = 75;
  let toccato = false;
  let vivo = true;
  let caricata = false;
  const meno = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const tex = gl.createTexture();
  const img = new Image();
  const max = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
  const grande = max >= 4096 && el.clientWidth * (window.devicePixelRatio || 1) > 1100;
  img.decoding = "async";
  img.src = `/pano/${o.nome}-${grande ? 4096 : 2048}.webp`;
  img.onload = () => {
    if (!vivo) return;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    caricata = true;
    o.onReady();
  };

  const draw = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr);
    if (cv.width !== w || cv.height !== h) {
      cv.width = w;
      cv.height = h;
    }
    gl.viewport(0, 0, w, h);
    gl.uniform1f(uYaw, yaw);
    gl.uniform1f(uPitch, pitch);
    gl.uniform1f(uTan, Math.tan((fov * rad) / 2));
    gl.uniform1f(uAsp, w / Math.max(h, 1));
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  let visibile = true;
  const vis = new IntersectionObserver((e) => (visibile = e.some((x) => x.isIntersecting)));
  vis.observe(el);

  let raf = 0;
  let last = performance.now();
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(now - last, 100);
    last = now;
    if (!caricata || !visibile) return;
    if (!toccato && !meno) yaw += dt * 0.00006; // giro lento finché nessuno tocca
    draw();
  };
  raf = requestAnimationFrame(loop);

  const limita = () => (pitch = Math.max(-1.35, Math.min(1.35, pitch)));
  const tocca = () => {
    if (!toccato) {
      toccato = true;
      o.onMove();
    }
  };

  let drag: { x: number; y: number; id: number } | null = null;
  const down = (e: PointerEvent) => {
    drag = { x: e.clientX, y: e.clientY, id: e.pointerId };
    tocca();
  };
  const move = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const k = (fov * rad) / el.clientHeight;
    yaw -= (e.clientX - drag.x) * k;
    pitch += (e.clientY - drag.y) * k;
    limita();
    drag.x = e.clientX;
    drag.y = e.clientY;
  };
  const up = () => (drag = null);
  const key = (e: KeyboardEvent) => {
    const passo = 6 * rad;
    if (e.key === "ArrowLeft") yaw -= passo;
    else if (e.key === "ArrowRight") yaw += passo;
    else if (e.key === "ArrowUp") pitch += passo;
    else if (e.key === "ArrowDown") pitch -= passo;
    else if (e.key === "+" || e.key === "=") fov = Math.max(40, fov - 5);
    else if (e.key === "-") fov = Math.min(95, fov + 5);
    else return;
    e.preventDefault();
    limita();
    tocca();
  };
  el.addEventListener("pointerdown", down);
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", up);
  el.addEventListener("keydown", key);

  return () => {
    vivo = false;
    cancelAnimationFrame(raf);
    vis.disconnect();
    el.removeEventListener("pointerdown", down);
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
    window.removeEventListener("pointercancel", up);
    el.removeEventListener("keydown", key);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}
