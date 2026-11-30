"use client";

import Image from "next/image";
import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { pad2, subscribeNothing, wrap } from "../lib/ui";

export type IlSlide = {
  image: string;
  video?: string;
  title: string;
  caption?: string;
  alt?: string;
};

type IndexListCarouselProps = {
  slides: IlSlide[];
  /** Cualquier medida CSS. */
  height?: number | string;
  /** Rótulo chico arriba de la lista. */
  label?: string;
  /** ms por fila; 0 apaga el autoplay. */
  autoplay?: number;
  background?: string;
  ink?: string;
  onChange?: (index: number) => void;
  className?: string;
  ariaLabel?: string;
};

/** Qué capa es una imagen: la que entra, la que tapa, o está oculta a la derecha/izquierda. */
function ilLayerOf(
  i: number,
  active: number,
  previous: number,
): "on" | "was" | "after" | "before" {
  return i === active ? "on" : i === previous ? "was" : i > active ? "after" : "before";
}

/* Video o GIF opcional encima de la imagen de cada demo.
   Solo se monta en la demo activa. No se muestra con "reducir movimiento"
   ni con "ahorro de datos": en esos casos (o si falla la carga) queda la imagen. */

const getSaveData = () =>
  Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);

// En el servidor no se muestra el video: el navegador decide al cargar.
const getServerSaveData = () => true;

const isGif = (src: string) => /\.gif(\?|#|$)/i.test(src);

const IlMotion: React.FC<{ src: string }> = ({ src }) => {
  const reduce = useReducedMotion();
  const saveData = React.useSyncExternalStore(subscribeNothing, getSaveData, getServerSaveData);
  const [ready, setReady] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const show = reduce === false && !saveData && !failed;

  // Pausa el video cuando sale de la pantalla o la pestaña queda oculta.
  React.useEffect(() => {
    const v = videoRef.current;
    if (!show || !v) return;
    v.muted = true;
    let seen = true;
    const sync = () => {
      if (seen && !document.hidden) v.play().catch(() => {});
      else v.pause();
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      sync();
    });
    io.observe(v);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [show, src]);

  if (!show) return null;

  if (isGif(src)) {
    return (
      <Image
        src={src}
        alt=""
        aria-hidden="true"
        fill
        unoptimized
        draggable={false}
        data-ready={ready ? "1" : "0"}
        onLoad={() => setReady(true)}
        onError={() => setFailed(true)}
        style={{ opacity: ready ? 1 : 0, transition: "opacity .4s ease" }}
      />
    );
  }

  return (
    <video
      ref={videoRef}
      src={src}
      muted
      loop
      autoPlay
      playsInline
      preload="metadata"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
      data-ready={ready ? "1" : "0"}
      onLoadedData={() => setReady(true)}
      onError={() => setFailed(true)}
    />
  );
};

const IL_CSS = [
  ".il-root{position:relative;width:100%;display:grid;grid-template-columns:minmax(260px,42%) 1fr;gap:clamp(16px,3vw,48px);padding:clamp(16px,4vw,48px);box-sizing:border-box;overflow:hidden;background:var(--il-bg);color:var(--il-ink);outline:none;border-radius:24px;border:1px solid rgba(255,255,255,.1)}",
  ".il-root:focus-visible{box-shadow:inset 0 0 0 2px var(--il-ink)}",
  ".il-list{display:flex;flex-direction:column;justify-content:center;min-height:0;overflow:auto;scrollbar-width:none}",
  ".il-list::-webkit-scrollbar{display:none}",
  ".il-label{display:flex;justify-content:space-between;margin-bottom:clamp(12px,2.4vh,24px);font:500 12px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--il-muted)}",
  ".il-row{appearance:none;display:grid;grid-template-columns:auto 1fr;column-gap:14px;align-items:baseline;width:100%;padding:10px 0;border:0;border-bottom:1px solid var(--il-line);background:transparent;color:var(--il-faint);text-align:left;cursor:pointer;transition:color .35s ease,padding .45s cubic-bezier(.2,.7,.2,1)}",
  ".il-row:first-of-type{border-top:1px solid var(--il-line)}",
  ".il-row[data-on='1']{color:var(--il-ink);padding-left:12px}",
  ".il-row:focus-visible{outline:2px solid var(--il-ink);outline-offset:2px}",
  ".il-num{font:500 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.1em;color:var(--il-muted)}",
  ".il-title{font-family:inherit;font-weight:600;font-size:clamp(20px,2.6vw,36px);line-height:1.1;letter-spacing:-.01em}",
  ".il-more{grid-column:2;display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s cubic-bezier(.2,.7,.2,1)}",
  ".il-row[data-on='1'] .il-more{grid-template-rows:1fr}",
  ".il-more>span{overflow:hidden;font:400 14px/1.45 ui-sans-serif,system-ui,sans-serif;color:var(--il-muted);padding-top:2px}",
  ".il-pane{position:relative;min-height:0;overflow:hidden;border-radius:12px;background:var(--il-line)}",
  ".il-layer{position:absolute;inset:0;visibility:hidden;transform:scale(1.08)}",
  ".il-layer img,.il-layer video{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;object-position:top;display:block}",
  ".il-layer video{opacity:0;transition:opacity .4s ease}",
  ".il-layer video[data-ready='1']{opacity:1}",
  ".il-layer[data-l='on']{visibility:visible;z-index:2;clip-path:inset(0 0 0 0);transform:none;transition:clip-path .85s cubic-bezier(.7,0,.2,1),transform 1.3s cubic-bezier(.2,.7,.2,1)}",
  ".il-layer[data-l='was']{visibility:visible;z-index:1;transform:none}",
  ".il-layer[data-l='after']{clip-path:inset(0 0 0 100%)}",
  ".il-layer[data-l='before']{clip-path:inset(0 100% 0 0)}",
  ".il-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}",
  "@media (max-width:720px){.il-root{grid-template-columns:1fr;grid-template-rows:minmax(0,44%) 1fr}.il-root .il-list{order:2;justify-content:flex-start}.il-pane{order:1}}",
  "@media (prefers-reduced-motion:reduce){.il-layer,.il-layer video{transition:none!important;transform:none}.il-row,.il-more{transition:none}}",
].join("\n");

export const IndexListCarousel: React.FC<IndexListCarouselProps> = ({
  slides,
  height = "min(80svh, 640px)",
  label = "Índice",
  autoplay = 0,
  background = "transparent",
  ink = "#f4f4f5",
  onChange,
  className,
  ariaLabel = "Demos",
}) => {
  const n = slides.length;
  const [state, setState] = React.useState({ active: 0, previous: -1 });
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const inside = React.useRef(false);
  const lastTouch = React.useRef(0);
  const { active, previous } = state;

  const show = React.useCallback((i: number) => {
    setState((s) => (s.active === i ? s : { active: i, previous: s.active }));
  }, []);

  React.useEffect(() => {
    onChange?.(active);
  }, [active, onChange]);

  React.useEffect(() => {
    if (!autoplay || n < 2) return;
    const root = rootRef.current;
    let seen = true;
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
    });
    if (root) io.observe(root);
    const t = window.setInterval(() => {
      if (
        !seen ||
        document.hidden ||
        inside.current ||
        performance.now() - lastTouch.current < autoplay
      )
        return;
      setState((s) => ({ active: wrap(s.active + 1, n), previous: s.active }));
    }, autoplay);
    return () => {
      window.clearInterval(t);
      io.disconnect();
    };
  }, [autoplay, n]);

  const touch = React.useCallback(() => {
    lastTouch.current = performance.now();
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    let d = 0;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") d = 1;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") d = -1;
    else return;
    e.preventDefault();
    touch();
    show(wrap(active + d, n));
  };

  const current = slides[active];

  return (
    <div
      ref={rootRef}
      className={["il-root", className].filter(Boolean).join(" ")}
      style={
        {
          height,
          "--il-bg": background,
          "--il-ink": ink,
          "--il-muted": "color-mix(in srgb, var(--il-ink) 65%, transparent)",
          "--il-faint": "color-mix(in srgb, var(--il-ink) 45%, transparent)",
          "--il-line": "color-mix(in srgb, var(--il-ink) 14%, transparent)",
        } as React.CSSProperties
      }
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={onKey}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") inside.current = true;
      }}
      onPointerLeave={() => {
        inside.current = false;
      }}
    >
      <style>{IL_CSS}</style>
      <div className="il-list">
        <div className="il-label" aria-hidden="true">
          <span>{label}</span>
          <span>{pad2(n)}</span>
        </div>
        {slides.map((sl, i) => (
          <button
            key={sl.title}
            type="button"
            className="il-row"
            data-on={i === active ? "1" : "0"}
            aria-current={i === active ? "true" : undefined}
            onMouseEnter={() => show(i)}
            onFocus={() => show(i)}
            onClick={() => {
              touch();
              show(i);
            }}
          >
            <span className="il-num">{pad2(i + 1)}</span>
            <span className="il-title">{sl.title}</span>
            {sl.caption ? (
              <span className="il-more">
                <span>{sl.caption}</span>
              </span>
            ) : null}
          </button>
        ))}
      </div>
      <div className="il-pane">
        {slides.map((sl, i) => (
          <div key={sl.title} className="il-layer" data-l={ilLayerOf(i, active, previous)}>
            <Image
              src={sl.image}
              alt={i === active ? sl.alt || sl.title : ""}
              fill
              sizes="(max-width: 720px) 100vw, 60vw"
              quality={75}
              draggable={false}
            />
            {sl.video && i === active ? <IlMotion key={sl.video} src={sl.video} /> : null}
          </div>
        ))}
      </div>
      <div className="il-sr" aria-live="polite">
        {`${current?.title ?? "Demo"}, ${active + 1} de ${n}`}
      </div>
    </div>
  );
};
