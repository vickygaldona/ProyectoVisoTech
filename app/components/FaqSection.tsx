"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { FAQ } from "../data/faq";
import { cn, focusRing } from "../lib/ui";

export const FaqSection: React.FC = () => (
  <section
    id="preguntas"
    aria-labelledby="preguntas-titulo"
    className="relative px-4 py-24 md:px-8"
  >
    <div className="mx-auto max-w-3xl">
      <div className="text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
          Preguntas frecuentes
        </p>
        <h2
          id="preguntas-titulo"
          className="mt-3 text-3xl font-bold tracking-tight text-balance text-zinc-50 md:text-5xl"
        >
          Lo que más nos preguntan
        </h2>
      </div>

      <div className="mt-10 space-y-3">
        {FAQ.map((item) => (
          <details
            key={item.question}
            className="group rounded-2xl border border-white/10 bg-white/[0.04] open:bg-white/[0.07]"
          >
            <summary
              className={cn(
                "flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left text-base font-medium text-zinc-50 [&::-webkit-details-marker]:hidden",
                focusRing,
              )}
            >
              {item.question}
              <ChevronDown
                size={18}
                aria-hidden="true"
                className="shrink-0 text-cyan-300 transition-transform group-open:rotate-180"
              />
            </summary>
            <p className="px-5 pb-5 text-base leading-relaxed text-zinc-300">{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);
