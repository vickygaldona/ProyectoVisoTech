"use client";

import * as React from "react";
import { Check, SlidersHorizontal } from "lucide-react";
import { PLANS } from "../data/plans";
import { WaPill } from "./PlanCard";
import { CONTACTS } from "../lib/contacts";
import { cn, focusRing } from "../lib/ui";

type FinderNeed = {
  id: string;
  label: string;
  /** Versión corta para el mensaje de WhatsApp */
  short: string;
  group: string;
};

const FINDER_NEEDS: FinderNeed[] = [
  { id: "negocio", label: "Presentar mi negocio o servicios", short: "presentar mi negocio", group: "Qué quiero mostrar" },
  { id: "trabajos", label: "Mostrar mis trabajos o fotos", short: "mostrar mis trabajos", group: "Qué quiero mostrar" },
  { id: "productos", label: "Mostrar productos con fotos y precios", short: "productos con fotos y precios", group: "Qué quiero mostrar" },
  { id: "propiedades", label: "Mostrar propiedades con fichas detalladas", short: "fichas de propiedades", group: "Qué quiero mostrar" },
  { id: "curso", label: "Difundir un curso o capacitación", short: "un curso o capacitación", group: "Qué quiero mostrar" },
  { id: "evento", label: "Contar los datos de un evento (fecha, lugar y horario)", short: "datos de un evento", group: "Qué quiero mostrar" },
  { id: "pedidos", label: "Recibir pedidos armados por WhatsApp", short: "pedidos por WhatsApp", group: "Qué quiero lograr" },
  { id: "confirmar", label: "Que mis invitados confirmen asistencia", short: "confirmación de asistencia", group: "Qué quiero lograr" },
  { id: "cuenta", label: "Cuenta regresiva y cronograma", short: "cuenta regresiva y cronograma", group: "Qué quiero lograr" },
  { id: "qr", label: "Compartir mis datos con un código QR", short: "código QR", group: "Qué quiero lograr" },
  { id: "rediseno", label: "Renovar el diseño de una web que ya tengo", short: "rediseño de mi web", group: "Qué quiero lograr" },
];

export const PlanFinder: React.FC = () => {
  const [selected, setSelected] = React.useState<string[]>([]);

  const toggle = (id: string) =>
    setSelected((current) =>
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
    );

  const selectedNeeds = FINDER_NEEDS.filter((need) => selected.includes(need.id));

  // Proyectos que cubren todo lo marcado; primero los más específicos (los que incluyen menos cosas).
  const results = selectedNeeds.length
    ? PLANS.filter((plan) =>
      selectedNeeds.every((need) => plan.needs.includes(need.id)),
    )
      .sort((a, b) => a.needs.length - b.needs.length)
      .slice(0, 3)
    : [];

  const noMatch = selectedNeeds.length > 0 && results.length === 0;
  const needsText = selectedNeeds.map((need) => need.short).join(", ");

  const summary = !selectedNeeds.length
    ? "Marcá lo que necesitás"
    : noMatch
      ? "Lo armamos combinando proyectos"
      : `Te conviene: ${results.map((plan) => plan.title).join(" o ")}`;
  const detail = !selectedNeeds.length
    ? "Te mostramos qué tipo de proyecto encaja. Podés marcar varias opciones."
    : noMatch
      ? "Ningún proyecto reúne todo lo que marcaste. Contanos tu idea por WhatsApp y vemos cómo combinarlo."
      : "Cubre todo lo que marcaste.";
  const topic = results.length
    ? `${results.map((plan) => plan.topic).join(" o ")} (necesito: ${needsText})`
    : noMatch
      ? `una web que combine: ${needsText}`
      : undefined;

  const groups: { label: string; items: FinderNeed[] }[] = [];
  FINDER_NEEDS.forEach((need) => {
    const group = groups.find((entry) => entry.label === need.group);
    if (group) group.items.push(need);
    else groups.push({ label: need.group, items: [need] });
  });

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="grid gap-8 p-5 md:grid-cols-2 md:p-6">
        {groups.map((group) => (
          <fieldset key={group.label} className="min-w-0">
            <legend className="mb-2 text-base font-semibold text-zinc-50">
              {group.label}
            </legend>
            {group.items.map((need) => {
              const checked = selected.includes(need.id);
              return (
                <label
                  key={need.id}
                  className="flex min-h-11 cursor-pointer items-center gap-3 rounded-md py-2"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(need.id)}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-cyan-300/70 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-black",
                      checked
                        ? "border-cyan-300 bg-cyan-300 text-neutral-950"
                        : "border-white/50",
                    )}
                  >
                    {checked ? <Check size={14} strokeWidth={3} /> : null}
                  </span>
                  <span
                    className={cn(
                      "text-sm leading-snug md:text-[15px]",
                      checked ? "font-medium text-zinc-50" : "text-zinc-300",
                    )}
                  >
                    {need.label}
                  </span>
                </label>
              );
            })}
          </fieldset>
        ))}
      </div>

      <div className="border-t border-white/10 p-5 md:p-6">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white"
          >
            <SlidersHorizontal size={16} />
          </span>
          <div className="min-w-0 flex-1">
            <p
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className="text-base font-semibold text-zinc-50"
            >
              {summary}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-zinc-300">{detail}</p>
          </div>
          {selected.length > 0 ? (
            <button
              type="button"
              onClick={() => setSelected([])}
              className={cn(
                "min-h-11 shrink-0 rounded-lg px-3 text-sm text-zinc-300 transition-colors hover:bg-white/10 hover:text-white",
                focusRing,
              )}
            >
              Borrar selección
            </button>
          ) : null}
        </div>

        {selectedNeeds.length > 0 ? (
          <>
            {results.length > 0 ? (
              <ul className="mt-5 space-y-3">
                {results.map((plan) => (
                  <li key={plan.id}>
                    <p className="text-sm font-medium text-zinc-100">{plan.title}</p>
                    <p className="text-sm leading-relaxed text-zinc-300">{plan.tagline}</p>
                  </li>
                ))}
              </ul>
            ) : null}
            <p className="mt-5 text-sm font-medium text-zinc-100">
              Consultar presupuesto
            </p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              {CONTACTS.map((contact) => (
                <WaPill
                  key={contact.id}
                  contact={contact}
                  topic={topic}
                  ariaLabel={`Escribir a ${contact.name} por WhatsApp para consultar el presupuesto de ${results.length
                    ? results.map((plan) => plan.title).join(" o ")
                    : "un proyecto combinado"
                    }`}
                />
              ))}
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
};
