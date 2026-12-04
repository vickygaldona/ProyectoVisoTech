"use client";

import * as React from "react";
import { ArcGallery, type ArcItem } from "./ui/arc-gallery";
import { MagneticWrap, OriginButton } from "./OriginButton";
import { DEMO_SLIDES } from "../data/demos";
import { goTo, track } from "../lib/contacts";

// Fuera del componente: la galería se rearma si cambia la lista.
const ITEMS: ArcItem[] = DEMO_SLIDES.filter((s) => s.image).map((s) => ({
  image: s.image as string,
  title: s.title,
  caption: s.caption,
  href: s.href,
}));

export const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" aria-labelledby="portfolio-titulo" className="relative">
      <div className="mx-auto max-w-6xl px-4 pt-24 text-center md:px-8">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand">Portfolio</p>
        <h2
          id="portfolio-titulo"
          className="mt-3 text-3xl font-bold tracking-tight text-balance text-zinc-50 md:text-5xl"
        >
          Nuestras demos
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base text-zinc-300">
          <span className="pointer-coarse:hidden">Arrastrá para recorrerlas y hacé clic en una para verla.</span>
          <span className="hidden pointer-coarse:inline">Deslizá para recorrerlas y tocá una para verla.</span>
        </p>
      </div>
      <ArcGallery
        items={ITEMS}
        ratio={1}
        heightClass="h-[72svh] md:h-svh"
        wheel="horizontal"
        newTab
        onOpen={(item) => track("demo_click", { demo: item.title })}
        accent="#f4f4f5"
        ink="rgba(212,212,216,0.75)"
        titleWeight={600}
        captionWeight={400}
        cursor={
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-[12px] font-semibold text-navy-deep shadow-[0_16px_36px_-12px_rgba(0,0,0,0.7)]">
            Ver ↗
          </span>
        }
      />

      <div className="flex flex-col items-center gap-4 px-4 pb-24 text-center">
        <p className="text-base text-zinc-300">¿Querés una web así para tu negocio o tu evento?</p>
        <MagneticWrap>
          <OriginButton variant="solid" onClick={() => goTo("consulta")}>
            Consultar presupuesto
          </OriginButton>
        </MagneticWrap>
      </div>
    </section>
  );
};
