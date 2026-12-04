"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { IrisScroll } from "./ui/iris-scroll";
import { DEMO_SLIDES } from "../data/demos";
import { cn, focusRing } from "../lib/ui";

// Transición entre "Cómo trabajamos" y el portfolio: el círculo de la frase se
// abre al hacer scroll hasta mostrar a pantalla completa una de las demos.
const demo = DEMO_SLIDES.find((d) => d.title === "BG Barbería");

export function IrisShowcase() {
  const src = demo?.cover ?? demo?.image;
  if (!demo || !src) return null;

  return (
    <IrisScroll
      text="Cada gran web empieza con una idea chica."
      at={6}
      image={{ src, alt: demo.alt ?? demo.title }}
      length={1.5}
      ground="#050d24"
      ink="#f4f4f5"
      weight={700}
      accent="#12a8f2"
    >
      <div className="flex h-full flex-col justify-end bg-[linear-gradient(0deg,rgba(5,13,36,0.85),transparent_60%)] p-[5vw] pb-[12vh] text-white">
        <h2 className="max-w-[14ch] text-[clamp(2.2rem,6vw,5rem)] leading-[0.95] font-bold tracking-tight">
          Así quedó {demo.title}.
        </h2>
        <p className="mt-4 max-w-[26rem] text-lg text-white/85">{demo.caption}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {demo.href ? (
            <a
              href={demo.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-medium text-neutral-950 transition-colors hover:bg-zinc-200",
                focusRing,
              )}
            >
              Ver la web
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ) : null}
          <a
            href="#portfolio"
            className={cn(
              "inline-flex h-11 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-white/20",
              focusRing,
            )}
          >
            Ver todas las demos
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </IrisScroll>
  );
}
