"use client";

import * as React from "react";
import { MessageCircle, ClipboardList, PenTool, PackageCheck } from "lucide-react";
import { pad2 } from "../lib/ui";

const HOW_STEPS = [
  {
    icon: <MessageCircle size={22} aria-hidden="true" />,
    title: "Consulta",
    text: "Nos escribís por WhatsApp y nos contás qué necesitás.",
  },
  {
    icon: <ClipboardList size={22} aria-hidden="true" />,
    title: "Presupuesto",
    text: "Armamos un presupuesto a medida de tu proyecto.",
  },
  {
    icon: <PenTool size={22} aria-hidden="true" />,
    title: "Diseño y desarrollo",
    text: "Diseñamos y programamos tu sitio con la identidad de tu negocio o evento.",
  },
  {
    icon: <PackageCheck size={22} aria-hidden="true" />,
    title: "Entrega",
    text: "Revisamos juntos el resultado y dejamos la web lista para usar.",
  },
] as const;

export const HowWeWork: React.FC = () => (
  <section
    id="como-trabajamos"
    aria-labelledby="como-titulo"
    className="relative px-4 py-24 md:px-8"
  >
    <div className="mx-auto max-w-6xl">
      <div className="mb-12 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
          Cómo trabajamos
        </p>
        <h2
          id="como-titulo"
          className="mt-3 text-3xl font-bold tracking-tight text-balance text-zinc-50 md:text-5xl"
        >
          Del primer mensaje a tu web lista
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-zinc-300">
          Cuatro pasos simples. Los plazos los coordinamos con vos según el
          alcance de tu proyecto.
        </p>
      </div>

      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HOW_STEPS.map((step, i) => (
          <li
            key={step.title}
            className="rounded-3xl border border-white/10 bg-white/[0.04] p-6"
          >
            <div className="flex items-center justify-between">
              <span
                aria-hidden="true"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-cyan-300/10 text-cyan-300 ring-1 ring-cyan-300/30"
              >
                {step.icon}
              </span>
              <span aria-hidden="true" className="text-sm font-semibold text-zinc-400">
                {pad2(i + 1)}
              </span>
            </div>
            <h3 className="mt-5 text-lg font-semibold tracking-tight text-zinc-50">
              <span className="sr-only">Paso {i + 1}: </span>
              {step.title}
            </h3>
            <p className="mt-2 text-base leading-relaxed text-zinc-300">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
