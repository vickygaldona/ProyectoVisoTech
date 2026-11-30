"use client";

import * as React from "react";
import { IlSlide, IndexListCarousel } from "./IndexListCarousel";
import { MagneticWrap, OriginButton } from "./OriginButton";
import { DEMO_SLIDES } from "../data/demos";
import { goTo, track } from "../lib/contacts";

const IL_SLIDES: IlSlide[] = DEMO_SLIDES.filter((s) => s.image).map((s) => ({
  image: s.image as string,
  title: s.title,
  caption: s.caption,
  alt: s.alt,
  video: s.video,
}));

export const Portfolio: React.FC = () => {
  const [current, setCurrent] = React.useState(0);
  const demo = DEMO_SLIDES[current];

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-titulo"
      className="relative px-4 py-24 md:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
            Portfolio
          </p>
          <h2
            id="portfolio-titulo"
            className="mt-3 text-3xl font-bold tracking-tight text-balance text-zinc-50 md:text-5xl"
          >
            Nuestras demos
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-zinc-300">
            Pasá el mouse o tocá un título para ver cada proyecto.
          </p>
        </div>

        <IndexListCarousel
          slides={IL_SLIDES}
          label="Demos"
          ariaLabel="Nuestras demos"
          onChange={setCurrent}
        />

        {demo?.href ? (
          <div className="mt-8 flex justify-center">
            <MagneticWrap>
              <OriginButton
                variant="outline"
                aria-label={`Ver la demo de ${demo.title} (se abre en una pestaña nueva)`}
                onClick={() => {
                  track("demo_click", { demo: demo.title });
                  window.open(demo.href, "_blank", "noopener,noreferrer");
                }}
              >
                Ver demo de {demo.title} ↗
              </OriginButton>
            </MagneticWrap>
          </div>
        ) : null}

        <div className="mt-10 flex flex-col items-center gap-4 text-center">
          <p className="text-base text-zinc-300">
            ¿Querés una web así para tu negocio o tu evento?
          </p>
          <MagneticWrap>
            <OriginButton variant="solid" onClick={() => goTo("consulta")}>
              Consultar presupuesto
            </OriginButton>
          </MagneticWrap>
        </div>
      </div>
    </section>
  );
};
