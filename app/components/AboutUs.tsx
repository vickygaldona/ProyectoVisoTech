"use client";

import Image from "next/image";
import * as React from "react";
import { MessageCircle, Zap, GraduationCap } from "lucide-react";
import { CONTACTS, waLink } from "../lib/contacts";
import { cn, focusRing } from "../lib/ui";

export const AboutUs: React.FC = () => (
  <section
    id="quienes-somos"
    aria-labelledby="quienes-titulo"
    className="relative px-4 py-24 md:px-8"
  >
    <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-6">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
          Quiénes somos
        </p>
        <h2
          id="quienes-titulo"
          className="mt-3 text-3xl font-bold tracking-tight text-balance text-zinc-50 md:text-5xl"
        >
          Detrás de VisoTech estamos Santiago y Victoria
        </h2>
        <div className="mt-8 max-w-xl space-y-5 text-base leading-relaxed text-zinc-300">
          <p>
            Somos egresados de la Tecnicatura Universitaria en Programación de
            la UTN de San Rafael. Nos une el interés por la tecnología, el
            diseño y las experiencias digitales que aportan valor de verdad.
          </p>
          <p>
            Desarrollamos páginas web visuales, modernas y adaptadas a cada
            negocio o proyecto. Combinamos programación, creatividad y atención
            al detalle para que tu idea comunique mejor y deje una buena primera
            impresión.
          </p>
          <p>
            Creemos que una buena página no tiene que ser complicada: tiene que
            tener identidad propia, ser fácil de usar y mostrar lo importante
            con claridad.
          </p>
        </div>
      </div>

      <div className="relative pb-16 lg:col-span-6 lg:self-center">
        <div
          aria-hidden="true"
          className="absolute inset-x-4 bottom-0 h-44 rounded-[28px] bg-cyan-300 shadow-[0_40px_80px_-16px_rgba(34,211,238,0.55)]"
        />
        <ul className="relative z-10 grid gap-4">
          {CONTACTS.map((person) => (
            <li
              key={person.id}
              className="rounded-[28px] border border-white/10 bg-[radial-gradient(120%_120%_at_30%_10%,#1a1a1a_0%,#0f0f10_60%,#0b0b0c_100%)] p-6 shadow-2xl sm:p-8"
            >
              <p className="mb-6 flex items-center gap-2 text-sm text-zinc-300">
                <GraduationCap size={16} aria-hidden="true" />
                {person.graduate} de la UTN San Rafael
              </p>
              <div className="flex items-center gap-5">
                {person.photo ? (
                  <Image
                    src={person.photo}
                    alt={`Foto de ${person.name}`}
                    width={56}
                    height={56}
                    className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-white/10"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/5 text-2xl font-semibold text-zinc-50 ring-2 ring-white/10"
                  >
                    {person.initial}
                  </span>
                )}
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
                    {person.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-zinc-300">
                    Tecnicatura Universitaria en Programación
                  </p>
                </div>
              </div>
              <a
                href={waLink(person.id)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "mt-6 flex h-12 w-full items-center justify-start gap-3 rounded-2xl bg-white/10 px-4 text-sm font-medium text-white transition-colors hover:bg-white/15",
                  focusRing,
                )}
              >
                <MessageCircle size={16} aria-hidden="true" />
                Escribir a {person.name}
              </a>
            </li>
          ))}
        </ul>
        <div className="absolute inset-x-0 bottom-0 flex h-16 items-center justify-center gap-2 px-6 text-center text-sm font-medium text-neutral-950">
          <Zap size={16} aria-hidden="true" className="shrink-0" />
          Programación, creatividad y atención al detalle
        </div>
      </div>
    </div>
  </section>
);
