import * as React from "react";

/** Observa si un elemento está en pantalla (para pausar animaciones costosas). */
export function useInView<T extends Element>(rootMargin = "120px") {
  const ref = React.useRef<T | null>(null);
  const [inView, setInView] = React.useState(true);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return [ref, inView] as const;
}

const TOUCH_QUERY = "(hover: none), (pointer: coarse)";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeLite(callback: () => void) {
  const queries = [
    window.matchMedia(TOUCH_QUERY),
    window.matchMedia(REDUCED_MOTION_QUERY),
  ];
  queries.forEach((mq) => mq.addEventListener("change", callback));
  return () => queries.forEach((mq) => mq.removeEventListener("change", callback));
}

const getLite = () => {
  // Pantalla táctil o "reducir movimiento" activado
  if (window.matchMedia(TOUCH_QUERY).matches) return true;
  if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return true;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  // "Ahorro de datos" activado
  if (nav.connection?.saveData) return true;
  // Equipo con muy pocos núcleos (2 o menos) o poca memoria (2 GB o menos)
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2) return true;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) return true;
  return false;
};

// En el servidor se asume modo liviano: el navegador lo corrige al cargar.
const getServerLite = () => true;

export function useLiteMode() {
  return React.useSyncExternalStore(subscribeLite, getLite, getServerLite);
}
