"use client";

import * as React from "react";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "../data/testimonials";

export const Testimonials: React.FC = () => {
  if (TESTIMONIALS.length === 0) return null;
  return (
    <section
      id="testimonios"
      aria-labelledby="testimonios-titulo"
      className="relative px-4 py-24 md:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
            Testimonios
          </p>
          <h2
            id="testimonios-titulo"
            className="mt-3 text-3xl font-bold tracking-tight text-balance text-zinc-50 md:text-5xl"
          >
            Lo que dicen nuestros clientes
          </h2>
        </div>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <li key={t.name + t.business}>
              <figure className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-6">
                <Quote size={22} aria-hidden="true" className="text-cyan-300" />
                <blockquote className="mt-4 text-base leading-relaxed text-zinc-200">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-5 text-sm text-zinc-400">
                  <span className="font-medium text-zinc-50">{t.name}</span>
                  {" · "}
                  {t.business}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
