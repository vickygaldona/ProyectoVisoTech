"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useInView } from "../lib/hooks";
import { cn } from "../lib/ui";

interface AuroraBackgroundProps {
  className?: string;
  children?: React.ReactNode;
  starCount?: number;
  gradientColors?: [string, string];
  pulseDuration?: number;
}

type Star = { x: number; y: number; peak: number; dur: number; delay: number };

/** Estrellas con valores fijos: servidor y navegador generan lo mismo (sin errores de hidratación). */
function makeStars(count: number): Star[] {
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const r2 = (n: number) => Math.round(n * 100) / 100;
  return Array.from({ length: count }, () => ({
    x: r2(rand() * 100),
    y: r2(rand() * 100),
    peak: 0.25 + rand() * 0.6,
    dur: rand() * 3 + 2,
    delay: rand() * 5,
  }));
}

export const AuroraBackground: React.FC<AuroraBackgroundProps> = ({
  className = "",
  children,
  starCount = 24,
  gradientColors = [
    "var(--aurora-color1, rgba(18,168,242,0.28))",
    "var(--aurora-color2, rgba(47,91,240,0.28))",
  ],
  pulseDuration = 10,
}) => {
  const [colorA, colorB] = gradientColors;
  const [rootRef, inView] = useInView<HTMLDivElement>();
  const stars = React.useMemo(() => makeStars(starCount), [starCount]);

  return (
    <div
      ref={rootRef}
      className={cn(
        "relative flex min-h-svh w-full flex-col items-center justify-center overflow-hidden bg-navy-deep text-slate-50",
        !inView && "vt-paused",
        className,
      )}
    >
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="vt-pulse absolute inset-0 opacity-50"
          style={
            {
              backgroundImage: `
                radial-gradient(circle, ${colorA} 0%, transparent 80%),
                radial-gradient(circle, ${colorB} 0%, transparent 80%)
              `,
              backgroundSize: "100% 100%",
              "--vt-dur": `${pulseDuration}s`,
            } as React.CSSProperties
          }
        />

        {/* Los blobs con blur son lo más pesado: solo se montan mientras el hero está en pantalla */}
        {inView ? (
          <motion.div
            className="absolute inset-0 mix-blend-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          >
            <motion.div
              className="absolute -top-1/4 -left-1/4 h-1/2 w-1/2 rounded-full bg-brand-deep opacity-50 blur-3xl will-change-transform"
              animate={{ x: [-50, 50, -50], y: [-20, 20, -20], scale: [1, 1.2, 1] }}
              transition={{
                duration: 30,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute -bottom-1/4 -right-1/4 h-1/2 w-1/2 rounded-full bg-brand opacity-45 blur-3xl will-change-transform"
              animate={{ x: [50, -50, 50], y: [20, -20, 20], scale: [1, 1.3, 1] }}
              transition={{
                duration: 40,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute top-1/3 left-1/3 h-1/3 w-1/3 rounded-full bg-brand-deep opacity-35 blur-3xl will-change-transform"
              animate={{ x: [20, -20, 20], y: [-30, 30, -30] }}
              transition={{
                duration: 50,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }}
            />
          </motion.div>
        ) : null}

        {stars.map((star, i) => (
          <span
            key={i}
            className="vt-star absolute h-0.5 w-0.5 rounded-full bg-white"
            style={
              {
                left: `${star.x}%`,
                top: `${star.y}%`,
                "--peak": star.peak.toFixed(2),
                "--vt-dur": `${star.dur.toFixed(2)}s`,
                "--vt-delay": `${star.delay.toFixed(2)}s`,
              } as React.CSSProperties
            }
          />
        ))}

        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-black" />
      </div>

      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
};
