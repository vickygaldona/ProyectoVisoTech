/**
 * Servicios y planes que se muestran en "Servicios y planes", en el carrusel
 * y en el buscador de proyecto.
 *
 * Para cambiar un precio, editá `price` (en pesos, sin puntos: 250_000).
 * En el sitio siempre se muestra como "Desde $250.000".
 */

/** Mes y año de la última actualización de precios. Se muestra debajo del título de la sección. */
// COMPLETAR: confirmar el mes en que se fijaron estos precios.
export const PRICES_UPDATED = "noviembre de 2026";

/** Nombre del ícono (el dibujo se elige en app/components/PlanCard.tsx). */
export type PlanIcon =
  | "rocket"
  | "party"
  | "utensils"
  | "user"
  | "qr"
  | "graduation"
  | "bag"
  | "calendar"
  | "images"
  | "building"
  | "paintbrush";

export type Plan = {
  id: string;
  icon: PlanIcon;
  title: string;
  tagline: string;
  ideal: string;
  includes: string[];
  note?: string;
  /** Texto que completa el mensaje precargado de WhatsApp: "Quiero consultar por ..." */
  topic: string;
  featured?: boolean;
  span: string;
  /** PDF de la propuesta (public/propuestas/). Si falta, no se muestra el botón. */
  pdf?: string;
  /** Necesidades que cubre (ids de FINDER_NEEDS) */
  needs: string[];
  /** Precio de referencia en pesos. Se muestra como "Desde $...". */
  price: number;
};

/** 250000 → "Desde $250.000" */
export const formatPrice = (price: number) =>
  "Desde $" + String(Math.round(price)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

export const PLANS: readonly Plan[] = [
  {
    id: "landing",
    icon: "rocket",
    title: "Landing page para negocios",
    tagline:
      "Una página clara y visual que presenta tu negocio y lleva a la consulta.",
    ideal:
      "Gimnasios, peluquerías, tiendas, emprendimientos, profesionales y cualquier negocio que quiera tener presencia en Internet.",
    includes: [
      "Diseño personalizado con la identidad de tu negocio",
      "Animaciones y detalles visuales cuidados",
      "Adaptada a celular y computadora",
      "Botones de contacto por WhatsApp",
    ],
    topic: "una landing page para mi negocio",
    featured: true,
    span: "md:col-span-4",
    pdf: "/propuestas/01-Landing-page-para-negocios.pdf",
    price: 250_000,
    needs: ["negocio"],
  },
  {
    id: "invitacion",
    icon: "party",
    title: "Invitación digital para eventos",
    tagline: "Una invitación web con diseño propio para compartir con tus invitados.",
    ideal: "Cumpleaños, bautismos, casamientos y otros eventos especiales.",
    includes: [
      "Diseño personalizado para tu evento",
      "Experiencia visual con animaciones",
      "Botón para confirmar asistencia por WhatsApp",
    ],
    topic: "una invitación digital para un evento",
    span: "md:col-span-2",
    pdf: "/propuestas/02-Invitacion-digital-para-eventos.pdf",
    price: 15_000,
    needs: ["evento", "confirmar"],
  },
  {
    id: "carta",
    icon: "utensils",
    title: "Carta o catálogo digital",
    tagline:
      "Tus productos o tu menú en una página visual, fácil de abrir desde el celular.",
    ideal: "Restaurantes, bares, cafeterías y comercios que quieren mostrar sus productos.",
    includes: [
      "Fotografías de tus productos o platos",
      "Categorías y precios",
      "Botón de contacto por WhatsApp",
    ],
    note: "Es una carta para ver y consultar: no incluye pagos ni pedidos online.",
    topic: "una carta o catálogo digital",
    span: "md:col-span-2",
    pdf: "/propuestas/03-Carta-o-catalogo-digital.pdf",
    price: 180_000,
    needs: ["productos"],
  },
  {
    id: "perfil",
    icon: "user",
    title: "Portfolio o sitio profesional",
    tagline: "Tu trayectoria y tus trabajos en una página clara, con tu identidad.",
    ideal: "Profesionales, creativos, freelancers, docentes y especialistas.",
    includes: [
      "Presentación, servicios y trabajos destacados",
      "Diseño propio y animaciones cuidadas",
      "Adaptado a celular y computadora",
    ],
    topic: "un portfolio o sitio profesional",
    span: "md:col-span-2",
    pdf: "/propuestas/04-Portfolio-o-sitio-profesional.pdf",
    price: 350_000,
    needs: ["negocio", "trabajos"],
  },
  {
    id: "tarjeta",
    icon: "qr",
    title: "Tarjeta digital con QR",
    tagline: "Tus enlaces y tu contacto en una sola página, listos para compartir.",
    ideal: "Emprendedores y profesionales que comparten su info por redes o impresos.",
    includes: [
      "Botones a WhatsApp, redes y ubicación",
      "Código QR listo para imprimir",
      "Diseño con tu identidad",
    ],
    topic: "una tarjeta digital con QR",
    span: "md:col-span-2",
    pdf: "/propuestas/05-Tarjeta-digital-con-QR.pdf",
    price: 40_000,
    needs: ["qr"],
  },
  {
    id: "curso",
    icon: "graduation",
    title: "Landing para cursos y capacitaciones",
    tagline: "Una página que explica tu curso y lleva a inscribirse por WhatsApp.",
    ideal: "Academias, institutos, instructores y talleres.",
    includes: [
      "Programa, fechas, modalidad y contenidos",
      "Preguntas frecuentes",
      "Botón de inscripción por WhatsApp",
    ],
    note: "Las inscripciones y los pagos se coordinan por WhatsApp: el sitio no los procesa.",
    topic: "una landing para un curso o capacitación",
    span: "md:col-span-2",
    pdf: "/propuestas/06-Landing-para-cursos-y-capacitaciones.pdf",
    price: 300_000,
    needs: ["curso", "negocio"],
  },
  {
    id: "carrito",
    icon: "bag",
    title: "Catálogo con carrito a WhatsApp",
    tagline: "Tus clientes eligen productos y el pedido llega armado a tu WhatsApp.",
    ideal: "Tiendas, rotiserías, emprendimientos y comercios de barrio.",
    includes: [
      "Productos con fotos, categorías y precios",
      "Carrito que arma el mensaje del pedido",
      "Pensado para usar desde el celular",
    ],
    note: "El pedido se confirma por WhatsApp: no incluye pagos online ni control de stock.",
    topic: "un catálogo con carrito a WhatsApp",
    span: "md:col-span-2",
    pdf: "/propuestas/07-Catalogo-con-carrito-a-WhatsApp.pdf",
    price: 300_000,
    needs: ["productos", "pedidos"],
  },
  {
    id: "evento",
    icon: "calendar",
    title: "Web de evento o lanzamiento",
    tagline: "Fecha, lugar y programa de tu evento, con cuenta regresiva.",
    ideal: "Charlas, fiestas, ferias, inauguraciones y lanzamientos.",
    includes: [
      "Cuenta regresiva y cronograma",
      "Ubicación con enlace a Google Maps",
      "Confirmación de asistencia por WhatsApp",
    ],
    topic: "una web de evento o lanzamiento",
    span: "md:col-span-2",
    pdf: "/propuestas/08-Web-de-evento-o-lanzamiento.pdf",
    price: 300_000,
    needs: ["evento", "cuenta", "confirmar"],
  },
  {
    id: "galeria",
    icon: "images",
    title: "Galería o lookbook",
    tagline: "Tus fotos y trabajos en una galería cuidada y fácil de recorrer.",
    ideal: "Fotógrafos, estudios, tatuadores, diseñadores y marcas.",
    includes: [
      "Galería con vista ampliada",
      "Categorías o colecciones",
      "Contacto por WhatsApp",
    ],
    topic: "una galería o lookbook",
    span: "md:col-span-2",
    pdf: "/propuestas/09-Galeria-o-lookbook.pdf",
    price: 220_000,
    needs: ["trabajos"],
  },
  {
    id: "inmobiliaria",
    icon: "building",
    title: "Fichas de propiedades",
    tagline: "Cada propiedad con su ficha, sus fotos y sus datos clave.",
    ideal: "Inmobiliarias, corredores y alquileres temporarios.",
    includes: [
      "Fichas con fotos, medidas y características",
      "Filtros por tipo y zona",
      "Consulta directa por WhatsApp",
    ],
    note: "El contenido es estático: las propiedades se actualizan con nosotros, sin panel de administración.",
    topic: "fichas de propiedades para una inmobiliaria",
    span: "md:col-span-2",
    pdf: "/propuestas/10-Fichas-de-propiedades.pdf",
    price: 200_000,
    needs: ["propiedades"],
  },
  {
    id: "rediseno",
    icon: "paintbrush",
    title: "Rediseño visual de tu web",
    tagline: "Renovamos el diseño de la web que ya tenés para que se vea moderna.",
    ideal: "Negocios con un sitio desactualizado o poco visual.",
    includes: [
      "Nuevo diseño y animaciones",
      "Mejor lectura en celular",
      "El mismo contenido, mejor presentado",
    ],
    note: "Trabajamos solo la parte visual: no incluye cambios de sistema ni de servidor.",
    topic: "un rediseño visual de mi web",
    span: "md:col-span-2",
    pdf: "/propuestas/11-Rediseno-visual-de-tu-web.pdf",
    price: 280_000,
    needs: ["rediseno"],
  },
];
