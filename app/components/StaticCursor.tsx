"use client";

import * as React from "react";
import { useLiteMode } from "../lib/hooks";

interface StaticCursorProps {
  children: React.ReactNode;
  variant?: "dot" | "ring" | "arrow";
  size?: number;
  color?: string;
  blendMode?: React.CSSProperties["mixBlendMode"];
  disableOnTouch?: boolean;
}

/* ---------- Modo liviano ----------
   Celulares y equipos con pocos recursos reciben una versión más liviana:
   sin niebla WebGL, menos estrellas y sin cursor personalizado.
   En una compu de escritorio normal, todo queda igual. */

export const StaticCursor: React.FC<StaticCursorProps> = ({
  children,
  variant = "ring",
  size = 24,
  color = "white",
  blendMode = "exclusion",
  disableOnTouch = true,
}) => {
  const cursorRef = React.useRef<HTMLDivElement>(null);
  const lite = useLiteMode();
  const active = !(disableOnTouch && lite);

  React.useEffect(() => {
    if (!active) return;
    const el = cursorRef.current;
    if (!el) return;

    document.documentElement.classList.add("vt-cursor");

    const onMove = (e: PointerEvent) => {
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      el.style.opacity = "1";
    };
    const hide = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove);
    document.addEventListener("mouseleave", hide);
    return () => {
      document.documentElement.classList.remove("vt-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", hide);
    };
  }, [active]);

  // Punto y aro quedan centrados en el puntero; la flecha usa su punta.
  const offset = variant === "arrow" ? 0 : -size / 2;

  return (
    <>
      {active ? (
        <div
          ref={cursorRef}
          aria-hidden="true"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            zIndex: 9999,
            pointerEvents: "none",
            opacity: 0,
            mixBlendMode: blendMode,
          }}
        >
          {variant === "arrow" ? (
            <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
              <path d="M4 2v18l5-5 3.5 7 2.5-1-3.5-7H18z" />
            </svg>
          ) : (
            <span
              style={{
                display: "block",
                width: size,
                height: size,
                marginLeft: offset,
                marginTop: offset,
                borderRadius: "50%",
                backgroundColor: variant === "dot" ? color : "transparent",
                border: variant === "ring" ? `2px solid ${color}` : "none",
              }}
            />
          )}
        </div>
      ) : null}
      {children}
    </>
  );
};
