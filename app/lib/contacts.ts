export type ContactId = "santiago" | "victoria";

export type Contact = {
  id: ContactId;
  name: string;
  /** Formato internacional de Argentina para WhatsApp: 54 + 9 + código de área + número */
  number: string;
  graduate: string;
  initial: string;
  /** Foto en public/ (por ejemplo "/equipo/santiago.webp"). Si falta, se muestra la inicial. */
  photo?: string;
};

export const CONTACTS: readonly Contact[] = [
  {
    id: "santiago",
    name: "Santiago",
    number: "5492625649736",
    graduate: "Egresado",
    initial: "S",
    // COMPLETAR: subir la foto a public/equipo/santiago.webp y descomentar:
    // photo: "/equipo/santiago.webp",
  },
  {
    id: "victoria",
    name: "Victoria",
    number: "5492604811080",
    graduate: "Egresada",
    initial: "V",
    // COMPLETAR: subir la foto a public/equipo/victoria.webp y descomentar:
    // photo: "/equipo/victoria.webp",
  },
];

export const getContact = (id: ContactId): Contact =>
  CONTACTS.find((c) => c.id === id) ?? CONTACTS[0];

const DEFAULT_TOPIC = "un sitio web para mi negocio";

export const waLink = (id: ContactId, topic: string = DEFAULT_TOPIC) => {
  const { name, number } = getContact(id);
  const message = `Hola ${name}! Escribo desde la web de VisoTech. Quiero consultar por ${topic}.`;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};

type GtagFn = (...args: unknown[]) => void;

/** Envía un evento a GA4 solo si Analytics está cargado (sin ID configurado, no hace nada). */
export const track = (event: string, params?: Record<string, string>) => {
  const gtag = (window as unknown as { gtag?: GtagFn }).gtag;
  if (typeof gtag === "function") gtag("event", event, params);
};

export const openWhatsApp = (id: ContactId, topic?: string) => {
  track("whatsapp_click", { contact: id, source: "button" });
  window.open(waLink(id, topic), "_blank", "noopener,noreferrer");
};

export const goTo = (id: string) => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
};
