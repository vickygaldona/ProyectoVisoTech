import type { ReactNode } from "react";

export type FooterLink = { label: string; href: string };
export type FooterSocial = { label: string; href: string; icon: ReactNode };

type Props = {
  /** Nombre de la marca, al lado del logo. */
  brand?: string;
  /** Logo (ruta de imagen). */
  logo?: string;
  links?: FooterLink[];
  socials?: FooterSocial[];
  /** Línea final, después del ©. */
  note?: string;
  /** Año del ©. Si falta, el año actual. */
  year?: number;
  className?: string;
};

const svg = (d: string) => (
  <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
    <path d={d} />
  </svg>
);

const DEFAULT_LINKS: FooterLink[] = [
  { label: "Blocks", href: "#blocks" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "#docs" },
  { label: "Changelog", href: "#changelog" },
  { label: "License", href: "#license" },
];

const DEFAULT_SOCIALS: FooterSocial[] = [
  { label: "X", href: "#x", icon: svg("M17.5 3h3.2l-7 8 8.2 10h-6.4l-5-6.5L4.7 21H1.5l7.5-8.5L1.1 3h6.5l4.5 6 5.4-6Zm-1.1 16h1.8L7.6 4.9H5.7L16.4 19Z") },
  { label: "BlueSky", href: "#bluesky", icon: svg("M12 7c-1.6-2-4-4.4-7-4.4C3 2.6 2 4.2 2 6c0 2 1 6 7 6-6 0-7 4-7 6 0 1.8 1 3.4 3 3.4 3 0 5.4-2.4 7-4.4 1.6 2 4 4.4 7 4.4 2 0 3-1.6 3-3.4 0-2-1-6-7-6 6 0 7-4 7-6 0-1.8-1-3.4-3-3.4-3 0-5.4 2.4-7 4.4Z") },
  { label: "LinkedIn", href: "#linkedin", icon: svg("M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.22 8h4.56v15H.22V8Zm7.66 0h4.37v2.05h.06c.61-1.16 2.1-2.38 4.33-2.38 4.62 0 5.47 3.04 5.47 7v8.33h-4.56v-7.39c0-1.76-.03-4.03-2.46-4.03-2.46 0-2.84 1.92-2.84 3.9V23H7.88V8Z") },
];

/** Pie centrado: logo, una fila de enlaces, redes en círculos, una línea y el ©. */
export default function Footer16({
  brand = "blockus",
  logo,
  links = DEFAULT_LINKS,
  socials = DEFAULT_SOCIALS,
  note = "Made for builders who care about details.",
  year = new Date().getFullYear(),
  className = "",
}: Props) {
  return (
    <div className={`text-zinc-50 ${className}`}>
      <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
        <div className="flex flex-col items-center gap-8">
          <a href="#" className="inline-flex items-center gap-2 font-semibold tracking-tight">
            {logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logo} alt="" className="size-7 rounded-full" />
            ) : null}
            <span className="text-base">{brand}</span>
          </a>

          <nav aria-label="Enlaces del pie" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {links.map((link) => (
              <a key={link.label} href={link.href} className="text-sm text-zinc-400 transition-colors hover:text-zinc-50">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {socials.map((s) => {
              const external = s.href.startsWith("http");
              return (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/5 text-zinc-400 transition-colors hover:bg-brand/20 hover:text-zinc-50"
                >
                  {s.icon}
                </a>
              );
            })}
          </div>

          <div className="h-px w-full bg-white/10" />

          <p className="text-center text-xs text-zinc-400">
            &copy; {year} {brand}. {note}
          </p>
        </div>
      </div>
    </div>
  );
}
