"use client";

import * as React from "react";
import { useState } from "react";
import { EMAIL } from "../site-links";
import { CONTACTS, ContactId, getContact, track } from "../lib/contacts";
import { cn, focusRing } from "../lib/ui";

const FORM_TOPICS = [
  "una landing page para mi negocio",
  "una invitación digital para un evento",
  "una carta o catálogo digital",
  "un portfolio o sitio profesional",
  "una tarjeta digital con QR",
  "una landing para un curso o capacitación",
  "un catálogo con carrito a WhatsApp",
  "una web de evento o lanzamiento",
  "una galería o lookbook",
  "fichas de propiedades para una inmobiliaria",
  "un rediseño visual de mi web",
  "otra cosa",
] as const;

type SentVia = "whatsapp" | "email";

const cleanText = (s: string) => s.replace(/\p{Cc}+/gu, " ").replace(/\s+/g, " ").trim();

type FormErrors = { name?: string; message?: string };

const validateForm = (name: string, message: string): FormErrors => {
  const errors: FormErrors = {};
  if (name.length < 2) errors.name = "Escribí tu nombre (mínimo 2 letras).";
  else if (name.length > 60) errors.name = "El nombre es demasiado largo (máximo 60).";

  if (message.length < 10) errors.message = "Contanos un poco más (mínimo 10 caracteres).";
  else if (message.length > 500) errors.message = "El mensaje es muy largo (máximo 500).";
  return errors;
};

const fieldClass =
  "w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-base text-zinc-50 placeholder:text-zinc-400 " +
  focusRing;

export function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [topic, setTopic] = useState<string>(FORM_TOPICS[0]);
  const [contactId, setContactId] = useState<ContactId>(CONTACTS[0].id);
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState<SentVia | null>(null);

  const cleanName = cleanText(name);
  const cleanMessage = cleanText(message);
  const errors = submitted ? validateForm(cleanName, cleanMessage) : {};

  const send = (via: SentVia) => {
    setSubmitted(true);
    if (Object.keys(validateForm(cleanName, cleanMessage)).length > 0) return;

    if (via === "whatsapp") {
      const { name: contactName, number } = getContact(contactId);
      const text = `Hola ${contactName}! Soy ${cleanName}. Escribo desde la web de VisoTech. Quiero consultar por ${topic}. ${cleanMessage}`;
      track("whatsapp_click", { contact: contactId, source: "form" });
      track("form_submit", { channel: "whatsapp", contact: contactId });
      window.open(
        `https://wa.me/${number}?text=${encodeURIComponent(text)}`,
        "_blank",
        "noopener,noreferrer",
      );
    } else {
      const subject = `Consulta desde la web: ${topic}`;
      const body = `Hola! Soy ${cleanName}. Escribo desde la web de VisoTech.\n\nQuiero consultar por ${topic}.\n\n${cleanMessage}`;
      track("form_submit", { channel: "email" });
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
    setSent(via);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    send("whatsapp"); // Enter dentro del formulario = enviar por WhatsApp
  };

  return (
    <section id="consulta" className="px-5 py-20">
      <div className="mx-auto max-w-xl">
        <p className="text-center text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
          Consulta
        </p>
        <h2 className="mt-3 text-center text-3xl font-semibold text-balance text-zinc-50">
          Contanos qué necesitás
        </h2>
        <p className="mt-3 text-center text-zinc-300">
          Completá el formulario y elegí cómo enviarlo: se abre WhatsApp o tu app de mail con el mensaje listo.
        </p>

        {sent ? (
          <div role="status" className="mt-8 rounded-2xl border border-cyan-300/30 bg-cyan-300/10 p-6 text-center text-zinc-50">
            {sent === "whatsapp" ? (
              <>¡Listo! Se abrió WhatsApp con tu consulta. Solo falta que toques enviar.</>
            ) : (
              <>
                ¡Listo! Se abrió tu app de mail con la consulta. Solo falta que toques enviar.
                <span className="mt-2 block text-sm text-zinc-300">
                  Si no se abrió, escribinos a{" "}
                  <a href={"mailto:" + EMAIL} className={cn("text-cyan-200 underline", focusRing)}>
                    {EMAIL}
                  </a>
                  .
                </span>
              </>
            )}
            <button
              type="button"
              onClick={() => {
                setSent(null);
                setSubmitted(false);
                setMessage("");
              }}
              className={cn("mt-4 block w-full text-sm text-cyan-200 underline", focusRing)}
            >
              Hacer otra consulta
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
            <div>
              <label htmlFor="cf-name" className="mb-1.5 block text-sm font-medium text-zinc-200">
                Tu nombre
              </label>
              <input
                id="cf-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={60}
                autoComplete="name"
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? "cf-name-err" : undefined}
                className={fieldClass}
              />
              {errors.name ? (
                <p id="cf-name-err" role="alert" className="mt-1.5 text-sm text-red-300">{errors.name}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="cf-topic" className="mb-1.5 block text-sm font-medium text-zinc-200">
                ¿Qué necesitás?
              </label>
              <select id="cf-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className={fieldClass}>
                {FORM_TOPICS.map((t) => (
                  <option key={t} value={t} className="bg-neutral-900">{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="cf-contact" className="mb-1.5 block text-sm font-medium text-zinc-200">
                ¿Con quién querés hablar por WhatsApp?
              </label>
              <select
                id="cf-contact"
                value={contactId}
                onChange={(e) => setContactId(e.target.value as ContactId)}
                className={fieldClass}
              >
                {CONTACTS.map((c) => (
                  <option key={c.id} value={c.id} className="bg-neutral-900">{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="cf-message" className="mb-1.5 block text-sm font-medium text-zinc-200">
                Tu mensaje
              </label>
              <textarea
                id="cf-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={500}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? "cf-message-err" : undefined}
                className={fieldClass}
              />
              <div className="mt-1.5 flex justify-between gap-3 text-sm">
                <span id="cf-message-err" role="alert" className="text-red-300">{errors.message}</span>
                <span className="shrink-0 text-zinc-400">{cleanMessage.length}/500</span>
              </div>
            </div>

            <button
              type="submit"
              className={cn(
                "min-h-12 w-full rounded-xl bg-white px-6 py-3 text-base font-semibold text-neutral-950 transition hover:bg-zinc-200",
                focusRing,
              )}
            >
              Enviar consulta por WhatsApp
            </button>
            <button
              type="button"
              onClick={() => send("email")}
              className={cn(
                "min-h-12 w-full rounded-xl border border-white/20 bg-transparent px-6 py-3 text-base font-semibold text-zinc-50 transition hover:bg-white/10",
                focusRing,
              )}
            >
              Enviar por mail
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
