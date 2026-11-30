"use client";

import Image from "next/image";
import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { AnimatedGroup } from "./AnimatedGroup";
import { AuroraBackground } from "./AuroraBackground";
import { MagneticWrap, OriginButton } from "./OriginButton";
import { goTo } from "../lib/contacts";
import { useLiteMode } from "../lib/hooks";

export const Hero: React.FC = () => {
  const ref = React.useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const lite = useLiteMode();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Cada bloque baja a distinta velocidad al hacer scroll (efecto parallax).
  // Si la persona tiene "reducir movimiento" activado, no se mueve nada.
  const k = reduce ? 0 : 1;
  const yTitle = useTransform(scrollYProgress, [0, 1], [0, 220 * k]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 140 * k]);
  const yButtons = useTransform(scrollYProgress, [0, 1], [0, 70 * k]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);

  return (
    <section ref={ref} id="inicio" aria-labelledby="hero-titulo">
      <AuroraBackground starCount={lite ? 8 : 24} pulseDuration={8} className="px-4 py-28">
        <motion.div style={{ opacity: fade }} className="w-full">
          <AnimatedGroup className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <div className="mb-6 flex items-center gap-3">
              <Image
                src="/logo.webp"
                alt=""
                width={44}
                height={44}
                priority
                className="rounded-xl"
              />
              <span className="text-xl font-semibold tracking-tight text-zinc-50">VisoTech</span>
            </div>
            <motion.div style={{ y: yTitle }}>
              <h1
                id="hero-titulo"
                className="bg-gradient-to-br from-gray-50 to-gray-400 bg-clip-text pb-1 text-4xl font-bold tracking-tight text-balance text-transparent sm:text-5xl md:text-6xl"
              >
                VisoTech: webs visuales para negocios y eventos
              </h1>
            </motion.div>

            <motion.p
              style={{ y: yText }}
              className="mx-auto mt-6 max-w-xl text-lg text-gray-300"
            >
              Diseñamos landing pages para negocios, cartas y catálogos digitales e
              invitaciones para eventos. A medida, con animaciones cuidadas y
              pensadas para el celular.
            </motion.p>

            <motion.div style={{ y: yButtons }} className="flex flex-col items-center">
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <MagneticWrap>
                  <OriginButton variant="solid" size="lg" onClick={() => goTo("consulta")}>
                    Consultar presupuesto
                  </OriginButton>
                </MagneticWrap>
                <MagneticWrap>
                  <OriginButton variant="outline" size="lg" onClick={() => goTo("servicios")}>
                    Ver servicios
                  </OriginButton>
                </MagneticWrap>
              </div>
              <p className="mt-4 text-sm text-gray-300">Te respondemos por WhatsApp.</p>
            </motion.div>
          </AnimatedGroup>
        </motion.div>
      </AuroraBackground>
    </section>
  );
};
