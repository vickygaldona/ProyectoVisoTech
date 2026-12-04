type Slide = {
  image?: string;
  /** Captura horizontal opcional (1920×1080) para usarla a pantalla completa. */
  cover?: string;
  /** Video corto (MP4/WebM) o GIF opcional. La imagen queda de respaldo. */
  video?: string;
  title: string;
  caption?: string;
  alt?: string;
  href?: string;
};

/** Imágenes locales: colocá tus capturas en /public con estos nombres.
 *  Video opcional por demo: agregá `video: "/demos/nombre.mp4"` (o .webm / .gif).
 *  Se reproduce silenciado y en loop; si no carga, o la persona tiene
 *  "reducir movimiento" o "ahorro de datos", se ve la imagen. */
export const DEMO_SLIDES: Slide[] = [
  {
    image: "/imagen6.webp",
    cover: "/barber-bg-wide.webp",
    video: "/demos/barber-bg.mp4",
    href: "https://barber-bg.vercel.app",
    title: "BG Barbería",
    caption: "Sitio web de barbería con reserva de turnos por WhatsApp.",
    alt: "Captura del sitio web de BG Barbería: una máquina de cortar pelo azul sobre fondo negro",
  },
  {
    image: "/imagen1.webp",
    video: "/demos/carnet.mp4",
    href: "https://carolinagarcia.com.ar",
    title: "Carnet de Manipulación de Alimentos",
    caption: "Landing de un curso de certificación en San Rafael.",
    alt: "Captura de la landing del Carnet de Manipulación de Alimentos",
  },
  {
    image: "/imagen2.webp",
    video: "/demos/carolina-garcia.mp4",
    href: "https://www.carolinagarcia.com.ar",
    title: "Carolina García",
    caption: "Sitio web profesional.",
    alt: "Captura del sitio web de Carolina García",
  },
  {
    image: "/imagen3.webp",
    video: "/demos/danger-fitness.mp4",
    href: "https://danger-fitness.vercel.app",
    title: "Danger Fitness",
    caption: "Sitio web de entrenamiento.",
    alt: "Captura del sitio web de Danger Fitness",
  },
  {
    image: "/imagen4.webp",
    video: "/demos/bautismo.mp4",
    href: "https://invitaciondigitallian.netlify.app",
    title: "Invitación de Primer Año",
    caption: "Invitación digital para eventos.",
    alt: "Captura de la invitación digital para un primer año",
  },
  {
    image: "/imagen5.webp",
    video: "/demos/vivero-el-paraiso.mp4",
    href: "https://vivero-el-paraiso.netlify.app",
    title: "Vivero El Paraíso",
    caption: "Sitio web con catálogo de plantas de vid y frutos secos.",
    alt: "Captura del sitio web de Vivero El Paraíso",
  },
];
