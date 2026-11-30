"use client";

import * as React from "react";
import { PRICES_UPDATED } from "../data/plans";
import { PlanFinder } from "./PlanFinder";
import { PlansCoverflow } from "./PlansCoverflow";

export const ServicesGrid: React.FC = () => (
  <section
    id="servicios"
    aria-labelledby="servicios-titulo"
    className="relative px-4 py-24 md:px-8"
  >
    <div className="relative mx-auto max-w-6xl">
      <div className="mb-12 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
          Servicios y planes
        </p>
        <h2
          id="servicios-titulo"
          className="mt-3 text-3xl font-bold tracking-tight text-balance text-zinc-50 md:text-5xl"
        >
          Elegí el proyecto que necesitás
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-zinc-300">
          Los precios son de referencia y pueden variar según el alcance de cada
          proyecto. Escribinos por WhatsApp y te armamos un presupuesto.
        </p>
        <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-300">
          Precios de referencia, actualizados a {PRICES_UPDATED}.
        </p>
        <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400">
          Deslizá las tarjetas o usá las flechas para ver todos los proyectos.
        </p>
      </div>

      <PlansCoverflow />

      <div className="mt-20">
        <div className="mb-8 text-center">
          <h3 className="text-2xl font-bold tracking-tight text-balance text-zinc-50 md:text-3xl">
            ¿No sabés cuál elegir?
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-base text-zinc-300">
            Marcá lo que necesitás y te mostramos qué tipo de proyecto encaja.
          </p>
        </div>
        <div className="mx-auto max-w-4xl">
          <PlanFinder />
        </div>
      </div>
    </div>
  </section>
);

/* ---------- Portfolio ---------- */

/* ---------- Lista índice con imagen (IndexListCarousel) ---------- */
// Títulos grandes numerados de un lado y una imagen del otro. Al pasar el mouse
// (o tocar) un título, su imagen entra con un "wipe" sobre la anterior.
// Mouse, toque, flechas ↑/↓ ←/→ y autoplay opcional que espera si el puntero está adentro.
