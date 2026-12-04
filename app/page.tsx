"use client";

// Dependencias: npm i lucide-react framer-motion @next/third-parties react-icons
// Requiere: Next.js (App Router) + TypeScript + Tailwind CSS 4
// Imágenes del portfolio: public/imagen1.webp ... public/imagen6.webp

import * as React from "react";
import { MotionConfig } from "framer-motion";
import { AboutUs } from "./components/AboutUs";
import { ContactForm } from "./components/ContactForm";
import { FaqSection } from "./components/FaqSection";
import { AnimatedWaveFooter } from "./components/Footer";
import { Hero } from "./components/Hero";
import { HowWeWork } from "./components/HowWeWork";
import { IrisShowcase } from "./components/IrisShowcase";
import { MistBackground } from "./components/MistBackground";
import { Portfolio } from "./components/Portfolio";
import { ServicesGrid } from "./components/ServicesGrid";
import { SiteMenu } from "./components/SiteMenu";
import { StaticCursor } from "./components/StaticCursor";
import { SocialLinks } from "./components/ui/social-links";
import { EMAIL, FACEBOOK_URL, INSTAGRAM_URL } from "./site-links";
import { Testimonials } from "./components/Testimonials";
import { track, waLink } from "./lib/contacts";
import { GLOBAL_CSS } from "./lib/global-css";
import { useLiteMode } from "./lib/hooks";
import { cn, focusRing } from "./lib/ui";

export default function Page() {
  const [showMist, setShowMist] = React.useState(false);
  const lite = useLiteMode();

  // El shader WebGL es lo más pesado de la página: se monta recién cuando el
  // navegador está libre, para no competir con el primer render. En modo liviano
  // (celulares, equipos lentos, "ahorro de datos" o "reducir movimiento")
  // directamente no se carga y queda el fondo negro.
  React.useEffect(() => {
    if (lite) return;

    // El fondo queda tapado por el Hero: solo se dibuja cuando "Servicios"
    // está por entrar en pantalla (o ya quedó arriba). Así no gasta GPU de balde.
    const target = document.getElementById("servicios");
    if (!target || typeof IntersectionObserver === "undefined") {
      const id = requestAnimationFrame(() => setShowMist(true));
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(
      ([entry]) =>
        setShowMist(entry.isIntersecting || entry.boundingClientRect.top < 0),
      { rootMargin: "300px 0px 300px 0px" },
    );
    io.observe(target);
    return () => io.disconnect();
  }, [lite]);

  // Medición de conversiones en GA4 (solo envía si Analytics está cargado):
  // clicks a WhatsApp y a los PDF de propuestas.
  React.useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const wa = target?.closest<HTMLAnchorElement>('a[href^="https://wa.me/"]');
      if (wa) {
        track("whatsapp_click", {
          source: "link",
          label: (wa.textContent ?? "").trim().slice(0, 60),
        });
        return;
      }
      const pdf = target?.closest<HTMLAnchorElement>('a[href$=".pdf"]');
      if (pdf) track("pdf_click", { file: pdf.getAttribute("href") ?? "" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <StaticCursor variant="ring" size={24} blendMode="exclusion">
        <style>{GLOBAL_CSS}</style>
        <div className="dark relative min-h-screen overflow-x-clip bg-navy-deep text-zinc-50 antialiased">
          <a
            href="#contenido"
            className={cn(
              "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-neutral-950",
              focusRing,
            )}
          >
            Saltar al contenido
          </a>

          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none sticky top-0 z-0 -mb-[100svh] h-svh w-full overflow-hidden bg-navy-deep"
            >
              {showMist && !lite ? (
                <div className="vt-fade-in absolute inset-0">
                  <MistBackground speed={0.6} opacity={0.7} />
                </div>
              ) : null}
              {/* Velo oscuro para que el texto se lea bien sobre la niebla */}
              <div className="absolute inset-0 bg-navy-deep/25" />
            </div>

            <div className="relative z-10">
              <main id="contenido">
                <Hero />
                <ServicesGrid />
                <HowWeWork />
                <IrisShowcase />
                <Portfolio />
                <Testimonials />
                <AboutUs />
                <FaqSection />
                <ContactForm />
              </main>
              <AnimatedWaveFooter />
            </div>
          </div>

          <SiteMenu />
          {/* Pestañas de redes en el borde izquierdo (solo en pantallas medianas y grandes:
              en el celular el botón flotante chocaría con el menú de la esquina). */}
          <SocialLinks
            showOnMobile={false}
            links={[
              { platform: "whatsapp", href: waLink("victoria") },
              { platform: "instagram", href: INSTAGRAM_URL },
              { platform: "facebook", href: FACEBOOK_URL },
              { platform: "mail", href: `mailto:${EMAIL}`, label: "Correo" },
            ]}
          />
        </div>
      </StaticCursor>
    </MotionConfig>
  );
}
