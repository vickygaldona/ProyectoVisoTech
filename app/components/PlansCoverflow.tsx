"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PLANS } from "../data/plans";
import { PlanCard } from "./PlanCard";
import { cn, focusRing, pad2 } from "../lib/ui";

const COVERFLOW = {
  /** Grados que se inclina la primera tarjeta vecina */
  rotate: 40,
  /** Cuánto retrocede la primera vecina, como fracción del ancho de la tarjeta */
  depth: 0.5,
  /** Exponente de la distancia: menor a 1 suaviza la inclinación de las tarjetas lejanas */
  falloff: 0.56,
  /** Opacidad que pierde cada tarjeta por paso desde el centro */
  fade: 0.2,
  /** Espacio entre tarjetas, como fracción del ancho de la tarjeta */
  gap: 0.06,
  /** Px de desenfoque por paso de distancia (tope: 2 pasos) */
  blur: 3,
} as const;

const useIsoLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

export const PlansCoverflow: React.FC = () => {
  const count = PLANS.length;
  const reduce = useReducedMotion();

  const frameRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  /** Índice fraccionario de la tarjeta que está al centro. Es la única fuente de verdad. */
  const posRef = React.useRef(0);
  /** Hacia dónde va la animación actual. */
  const targetRef = React.useRef(0);
  const widthRef = React.useRef(0);
  const rafRef = React.useRef<number | null>(null);
  const reduceRef = React.useRef(false);
  const movedRef = React.useRef(false);
  const dragRef = React.useRef<{
    id: number;
    x: number;
    pos: number;
    v: number;
    t: number;
    active: boolean;
  } | null>(null);

  const [selected, setSelected] = React.useState(0);

  React.useEffect(() => {
    reduceRef.current = Boolean(reduce);
  }, [reduce]);

  /** Tarjeta entera más cercana, llevada de vuelta al rango 0..count-1. */
  const indexAt = React.useCallback(
    (pos: number) => ((Math.round(pos) % count) + count) % count,
    [count],
  );

  // Se pinta directo en el DOM: 60 actualizaciones de estado por segundo
  // volverían a renderizar todas las tarjetas para números que React no necesita.
  const paint = React.useCallback(() => {
    const width = widthRef.current;
    if (!width) return;
    const pitch = width * (1 + COVERFLOW.gap);
    const pos = posRef.current;

    cardRefs.current.forEach((card, index) => {
      if (!card) return;

      // Se toma el camino más corto alrededor del anillo: así el carrusel
      // es infinito sin clonar nodos.
      let offset = index - pos;
      offset = ((offset % count) + count) % count;
      if (offset > count / 2) offset -= count;

      const distance = Math.abs(offset);
      const ramp = Math.pow(distance, COVERFLOW.falloff);
      // Tope antes de quedar de canto: una tarjeta lejana nunca da la espalda.
      const tilt = Math.min(COVERFLOW.rotate * ramp, 82) * Math.sign(offset);

      card.style.transform =
        `translateX(${offset * pitch}px) ` +
        `translateZ(${-COVERFLOW.depth * width * ramp}px) rotateY(${-tilt}deg)`;

      // La tarjeta "salta" al otro lado del anillo justo a media vuelta,
      // así que tiene que estar invisible para entonces.
      const edge = Math.min(1, Math.max(0, count / 2 - distance));
      card.style.opacity = String(Math.max(0, 1 - COVERFLOW.fade * distance) * edge);

      // Las vecinas se ven difuminadas; la del centro queda nítida.
      const blurPx = Math.min(distance, 2) * COVERFLOW.blur;
      card.style.filter = blurPx < 0.1 ? "none" : `blur(${blurPx.toFixed(1)}px)`;
      card.style.zIndex = String(100 - Math.round(distance));
      // Solo la tarjeta del centro recibe clics; el arrastre lo maneja el marco.
      card.style.pointerEvents = distance < 0.5 ? "auto" : "none";
    });
  }, [count]);

  const settle = React.useCallback(
    (target: number) => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      targetRef.current = target;
      setSelected(indexAt(target));

      if (reduceRef.current) {
        posRef.current = target;
        paint();
        rafRef.current = null;
        return;
      }

      const step = () => {
        const remaining = target - posRef.current;
        if (Math.abs(remaining) < 0.0004) {
          posRef.current = target;
          paint();
          rafRef.current = null;
          return;
        }
        posRef.current += remaining * 0.16;
        paint();
        rafRef.current = requestAnimationFrame(step);
      };
      rafRef.current = requestAnimationFrame(step);
    },
    [indexAt, paint],
  );

  const nudge = React.useCallback(
    (by: number) => settle(Math.round(targetRef.current) + by),
    [settle],
  );

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    movedRef.current = false;
    // Todavía no se captura el puntero: si fuera un simple clic en un botón
    // de la tarjeta, tiene que llegarle normalmente.
    dragRef.current = {
      id: event.pointerId,
      x: event.clientX,
      pos: posRef.current,
      v: 0,
      t: performance.now(),
      active: false,
    };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;

    if (!drag.active) {
      if (Math.abs(event.clientX - drag.x) < 8) return;
      drag.active = true;
      movedRef.current = true;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      targetRef.current = posRef.current;
      drag.x = event.clientX;
      drag.pos = posRef.current;
      drag.t = performance.now();
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    const pitch = widthRef.current * (1 + COVERFLOW.gap);
    if (!pitch) return;

    const now = performance.now();
    const previous = posRef.current;
    posRef.current = drag.pos - (event.clientX - drag.x) / pitch;
    // Tarjetas por segundo, para el envión al soltar.
    drag.v = ((posRef.current - previous) / Math.max(now - drag.t, 1)) * 1000;
    drag.t = now;

    const index = indexAt(posRef.current);
    if (index !== selected) setSelected(index);
    paint();
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    dragRef.current = null;
    if (!drag.active) return;
    // Un envión puede arrastrar la tarjeta, pero nunca más de dos lugares.
    const carried = Math.max(-2, Math.min(2, drag.v * 0.18));
    settle(Math.round(posRef.current + carried));
  };

  // Si hubo arrastre, el clic que sigue al soltar no tiene que activar nada.
  const onClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (movedRef.current) {
      event.stopPropagation();
      event.preventDefault();
      movedRef.current = false;
    }
  };

  // El ancho de la tarjeta define la separación y la profundidad: es lo único que se mide.
  useIsoLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const measure = () => {
      const card = cardRefs.current[0];
      if (!card) return;
      widthRef.current = card.offsetWidth;
      paint();
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [paint]);

  // Las tarjetas que no están al centro no deben recibir foco con el teclado.
  React.useEffect(() => {
    cardRefs.current.forEach((card, index) => {
      if (card) (card as unknown as { inert: boolean }).inert = index !== selected;
    });
  }, [selected]);

  React.useEffect(
    () => () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    },
    [],
  );

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Proyectos y planes"
      style={{ ["--cf-card" as string]: "clamp(280px, 78vw, 380px)" }}
    >
      <div
        ref={frameRef}
        role="group"
        aria-label="Tarjetas de proyectos. Usá las flechas izquierda y derecha para cambiar."
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            nudge(-1);
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            nudge(1);
          }
        }}
        className="cursor-grab select-none overflow-hidden rounded-2xl py-6 outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 active:cursor-grabbing"
        style={{
          perspective: "calc(var(--cf-card) * 3)",
          // El arrastre horizontal lo manejamos nosotros; la página mantiene el scroll vertical.
          touchAction: "pan-y",
        }}
      >
        {/* Todas las tarjetas comparten la misma celda: la más alta define el alto de todas */}
        <div className="grid" style={{ transformStyle: "preserve-3d" }}>
          {PLANS.map((plan, index) => (
            <div
              key={plan.id}
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} de ${count}`}
              aria-hidden={index === selected ? undefined : true}
              className="col-start-1 row-start-1 justify-self-center will-change-transform"
              style={{ width: "var(--cf-card)", opacity: index === 0 ? 1 : 0 }}
            >
              <PlanCard plan={plan} variant="slide" />
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-4 flex max-w-xs items-center justify-between gap-4">
        <button
          type="button"
          aria-label="Proyecto anterior"
          onClick={() => nudge(-1)}
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:bg-white hover:text-neutral-950",
            focusRing,
          )}
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <span
          aria-hidden="true"
          className="font-mono text-xs tracking-[0.14em] text-zinc-300"
        >
          <b className="font-medium text-zinc-50">{pad2(selected + 1)}</b> / {pad2(count)}
        </span>
        <button
          type="button"
          aria-label="Proyecto siguiente"
          onClick={() => nudge(1)}
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:bg-white hover:text-neutral-950",
            focusRing,
          )}
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="sr-only" aria-live="polite">
        {`Proyecto ${selected + 1} de ${count}: ${PLANS[selected].title}`}
      </div>
    </div>
  );
};
