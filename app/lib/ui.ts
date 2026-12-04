export const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

export const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep";
/* ---------- Formulario de consulta ----------
   No hay servidor: el formulario arma el mensaje y abre WhatsApp o el mail de la
   persona, que lo envía desde su propia cuenta. Por eso no hace falta anti-spam
   (campo trampa, tiempo mínimo, etc.): solo validamos que el mensaje tenga sentido. */

export function wrap(i: number, n: number): number {
  return n ? ((i % n) + n) % n : 0;
}

export function pad2(n: number): string {
  return n < 10 ? "0" + n : String(n);
}

export function subscribeNothing() {
  return () => {};
}
