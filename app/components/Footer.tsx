"use client";

import Link from "next/link";
import * as React from "react";
import { MessageCircle } from "lucide-react";
import { EMAIL, FACEBOOK_URL, INSTAGRAM_URL } from "../site-links";
import { MagneticWrap, OriginButton } from "./OriginButton";
import { CONTACTS, openWhatsApp, waLink } from "../lib/contacts";
import { useInView } from "../lib/hooks";
import { cn, focusRing, subscribeNothing } from "../lib/ui";

const WaveSvg: React.FC<{ className: string }> = ({ className }) => (
  <svg
    className={`h-full w-[1800px] shrink-0 ${className}`}
    viewBox="0 0 1800 500"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0 250C200 150 400 50 600 100C800 150 1000 350 1200 300C1400 250 1600 150 1800 250V500H0V250Z"
      fill="currentColor"
    />
  </svg>
);

const footerLink = cn(
  "block rounded-md py-1 transition-colors hover:text-brand-light",
  focusRing,
);

const getYear = () => new Date().getFullYear();

const getServerYear = () => 2026;

export const AnimatedWaveFooter: React.FC = () => {
  // En el servidor se usa 2026; el navegador pone el año actual al cargar.
  const year = React.useSyncExternalStore(subscribeNothing, getYear, getServerYear);

  const [footerRef, inView] = useInView<HTMLElement>();

  return (
    <footer
      ref={footerRef}
      className={cn(
        "relative overflow-hidden bg-gradient-to-b from-transparent via-navy-deep/30 to-brand-deep/20 pt-24",
        !inView && "vt-paused",
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="vt-wave-a absolute bottom-0 left-0 flex h-[420px] w-[3600px]">
          <WaveSvg className="text-slate-700/20" />
          <WaveSvg className="text-slate-700/20" />
        </div>
        <div className="vt-wave-b absolute bottom-0 left-0 flex h-[340px] w-[3600px]">
          <WaveSvg className="text-brand/15" />
          <WaveSvg className="text-brand/15" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-32 md:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <section id="contacto" aria-labelledby="contacto-titulo">
            <h2
              id="contacto-titulo"
              className="max-w-md text-3xl font-bold tracking-tight text-balance text-zinc-50 md:text-4xl"
            >
              ¿Hablamos de tu proyecto?
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-300">
              Escribinos por WhatsApp a Santiago o a Victoria. Contanos qué
              necesitás y vemos cómo ayudarte.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {CONTACTS.map((contact) => (
                <MagneticWrap key={contact.id}>
                  <OriginButton
                    variant="solid"
                    size="lg"
                    onClick={() => openWhatsApp(contact.id)}
                    className="w-full sm:w-auto"
                  >
                    <MessageCircle size={18} aria-hidden="true" />
                    Escribir a {contact.name}
                  </OriginButton>
                </MagneticWrap>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="mb-4 text-lg font-semibold text-zinc-50">Enlaces</h3>
              <nav aria-label="Enlaces del sitio" className="space-y-1 text-sm text-zinc-300">
                <a href="#inicio" className={footerLink}>
                  Inicio
                </a>
                <a href="#servicios" className={footerLink}>
                  Servicios y planes
                </a>
                <a href="#portfolio" className={footerLink}>
                  Nuestras demos
                </a>
                <a href="#quienes-somos" className={footerLink}>
                  Quiénes somos
                </a>
                <a href="#contacto" className={footerLink}>
                  Contacto
                </a>
                <Link href="/privacidad" className={footerLink}>
                  Política de privacidad
                </Link>
                <Link href="/terminos" className={footerLink}>
                  Términos y condiciones
                </Link>
              </nav>
            </div>
            <div>
              <h3 className="mb-4 text-lg font-semibold text-zinc-50">WhatsApp</h3>
              <address className="space-y-1 text-sm not-italic text-zinc-300">
                {CONTACTS.map((contact) => (
                  <a
                    key={contact.id}
                    href={waLink(contact.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={footerLink}
                  >
                    Escribir a {contact.name}
                  </a>
                ))}
                <p className="pt-3">San Rafael, Mendoza</p>
                <p>Argentina</p>
              </address>
            </div>
            <div className="col-span-2">
              <h3 className="mb-4 text-lg font-semibold text-zinc-50">
                Redes y correo
              </h3>
              <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-zinc-300">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="VisoTech en Instagram (se abre en una pestaña nueva)"
                  className={footerLink}
                >
                  Instagram
                </a>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="VisoTech en Facebook (se abre en una pestaña nueva)"
                  className={footerLink}
                >
                  Facebook
                </a>
                <a href={"mailto:" + EMAIL} className={footerLink}>
                  {EMAIL}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-zinc-300">
            © {year} VisoTech. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};
