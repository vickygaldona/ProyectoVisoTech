"use client";

import * as React from "react";
import {
  MessageCircle,
  Rocket,
  Utensils,
  PartyPopper,
  Check,
  GraduationCap,
  FileText,
  UserRound,
  QrCode,
  ShoppingBag,
  CalendarDays,
  Images,
  Building2,
  Paintbrush,
  ChevronDown,
} from "lucide-react";
import { formatPrice, type Plan, type PlanIcon } from "../data/plans";
import { CONTACTS, Contact, waLink } from "../lib/contacts";
import { cn, focusRing } from "../lib/ui";

const PLAN_ICONS: Record<PlanIcon, React.ReactNode> = {
  rocket: <Rocket size={20} />,
  party: <PartyPopper size={20} />,
  utensils: <Utensils size={20} />,
  user: <UserRound size={20} />,
  qr: <QrCode size={20} />,
  graduation: <GraduationCap size={20} />,
  bag: <ShoppingBag size={20} />,
  calendar: <CalendarDays size={20} />,
  images: <Images size={20} />,
  building: <Building2 size={20} />,
  paintbrush: <Paintbrush size={20} />,
};

const planCard =
  "relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-7 backdrop-blur-xl transition-colors duration-300 hover:border-white/20";

/** Tarjeta dentro del carrusel 3D: sin backdrop-blur (no se lleva bien con transformaciones 3D) y con fondo sólido. */
const slideCard =
  "relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-neutral-950/95 p-7 shadow-2xl transition-colors duration-300 hover:border-white/20";

const iconBox =
  "flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white";

export const WaPill: React.FC<{
  contact: Contact;
  topic?: string;
  ariaLabel?: string;
}> = ({ contact, topic, ariaLabel }) => (
  <a
    href={waLink(contact.id, topic)}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={ariaLabel}
    className={cn(
      "inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 text-sm font-medium text-white transition-colors hover:bg-white hover:text-neutral-950",
      focusRing,
    )}
  >
    <MessageCircle size={16} aria-hidden="true" />
    Escribir a {contact.name}
  </a>
);

export const PlanCard: React.FC<{ plan: Plan; variant?: "grid" | "slide" }> = ({
  plan,
  variant = "grid",
}) => {
  const titleId = `plan-${plan.id}`;
  const panelId = `plan-${plan.id}-contacto`;
  const [open, setOpen] = React.useState(false);
  return (
    <article
      aria-labelledby={titleId}
      className={cn(
        variant === "slide" ? slideCard : cn(planCard, plan.span),
        plan.featured &&
        "border-cyan-300/30 shadow-[0_0_60px_-15px_rgba(34,211,238,0.45)] hover:border-cyan-300/50",
      )}
    >
      {plan.featured ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl"
        />
      ) : null}

      <div className="relative flex items-start justify-between">
        <div className={cn(iconBox, plan.featured && "border-cyan-300/30 text-cyan-200")}>
          {PLAN_ICONS[plan.icon]}
        </div>
        {plan.featured ? (
          <span className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-200">
            Nuestro foco
          </span>
        ) : null}
      </div>

      <div className="relative mt-8">
        <h3
          id={titleId}
          className={cn(
            "font-semibold text-zinc-50",
            plan.featured ? "text-2xl" : "text-xl",
          )}
        >
          {plan.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-300">{plan.tagline}</p>
        <p className="mt-4 text-sm leading-relaxed text-zinc-300">
          <span className="font-medium text-zinc-100">Ideal para: </span>
          {plan.ideal}
        </p>
        <ul
          className={cn(
            "mt-5 grid gap-2.5 text-sm text-zinc-300",
            plan.featured && variant === "grid" && "sm:grid-cols-2",
          )}
        >
          {plan.includes.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check
                size={16}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-cyan-300"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {plan.note ? (
          <p className="mt-4 text-sm leading-relaxed text-zinc-300">{plan.note}</p>
        ) : null}
      </div>

      <div className="relative mt-auto border-t border-white/10 pt-5">
        <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          {plan.pdf ? (
            <a
              href={plan.pdf}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver la propuesta de ${plan.title} en PDF (se abre en una pestaña nueva)`}
              className={cn(
                "inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-medium text-neutral-950 transition-colors hover:bg-zinc-200",
                focusRing,
              )}
            >
              <FileText size={16} aria-hidden="true" />
              Ver propuesta
            </a>
          ) : null}
          <p className="leading-tight">
            <span className="block text-xs uppercase tracking-wide text-zinc-300">
              Precio
            </span>
            <span className="text-xl font-semibold text-zinc-50">{formatPrice(plan.price)}</span>
          </p>
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className={cn(
            "inline-flex h-11 w-full items-center justify-between gap-2 rounded-xl border border-white/20 bg-white/5 px-4 text-sm font-medium text-white transition-colors hover:bg-white/10",
            focusRing,
          )}
        >
          Consultar presupuesto
          <ChevronDown
            size={16}
            aria-hidden="true"
            className={cn("transition-transform duration-300", open && "rotate-180")}
          />
        </button>
        {open ? (
          <div
            id={panelId}
            className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap"
          >
            {CONTACTS.map((contact) => (
              <WaPill
                key={contact.id}
                contact={contact}
                topic={plan.topic}
                ariaLabel={`Escribir a ${contact.name} por WhatsApp para consultar el presupuesto de ${plan.title}`}
              />
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
};
