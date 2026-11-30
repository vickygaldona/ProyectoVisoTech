# VisoTech

## Sobre el proyecto

**VisoTech** es el sitio web de nuestro emprendimiento de desarrollo web. Está pensado para presentar los servicios que ofrecemos, mostrar ejemplos de trabajos reales y facilitar que cualquier persona nos contacte por WhatsApp para pedir un presupuesto.

Diseñamos webs visuales, modernas y adaptadas a cada negocio o proyecto, con animaciones cuidadas y pensadas para verse bien en el celular.

### Servicios

- **Landing page para negocios:** una página clara y visual que presenta el negocio y lleva a la consulta.
- **Invitación digital para eventos:** invitaciones web con diseño propio para cumpleaños, bautismos, casamientos y otros eventos.
- **Carta o catálogo digital:** productos o menú en una página visual, fácil de abrir desde el celular.
- **Proyecto personalizado:** un sitio a medida de la identidad y las necesidades de cada cliente.

Cada servicio tiene su propuesta en PDF, disponible desde el sitio.

### Qué incluye el sitio

- Presentación de los servicios y buscador para elegir qué proyecto conviene.
- Portfolio con demos de proyectos reales, en un carrusel de tarjetas.
- Contacto directo por WhatsApp con cada integrante del equipo.
- Páginas de política de privacidad y términos y condiciones.

### Tecnologías

- [Next.js](https://nextjs.org/) (App Router) y [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) para las animaciones
- [Lucide](https://lucide.dev/) para los íconos

### Cómo correr el proyecto

Hace falta [Node.js](https://nodejs.org/) instalado.

```bash
npm install     # instala las dependencias (solo la primera vez)
npm run dev     # abre el sitio en http://localhost:3000
```

Otros comandos útiles:

```bash
npm run lint    # revisa el código
npm run build   # genera la versión de producción
npm run start   # sirve esa versión (después de build)
```

### Dónde está cada cosa

| Para cambiar… | Editá |
| --- | --- |
| Servicios, precios y fecha de los precios | `app/data/plans.ts` |
| Demos del portfolio (imagen, video, link) | `app/data/demos.ts` |
| Preguntas frecuentes | `app/data/faq.ts` |
| Testimonios | `app/data/testimonials.ts` |
| Nombres, WhatsApp y fotos del equipo | `app/lib/contacts.ts` |
| Mail y redes | `app/site-links.ts` |
| Cada sección de la página | `app/components/` (`Hero.tsx`, `ServicesGrid.tsx`, `Portfolio.tsx`, `AboutUs.tsx`, `ContactForm.tsx`, `Footer.tsx`, etc.) |
| Orden de las secciones | `app/page.tsx` |

**Google Analytics (opcional):** para medir visitas, creá un archivo `.env.local` en la raíz con tu ID de medición de GA4. Si no lo definís, Analytics simplemente no se carga.

```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

## Quiénes somos

Detrás de VisoTech estamos **Santiago** y **Victoria**, egresados de la Tecnicatura Universitaria en Programación de la UTN San Rafael (Mendoza, Argentina).

Nos une el interés por la tecnología, el diseño y las experiencias digitales que aportan valor de verdad. Combinamos programación, creatividad y atención al detalle para que cada idea comunique mejor y deje una buena primera impresión.

- Santiago: [GitHub](https://github.com/santiagomartos02)
- Victoria: [GitHub](https://github.com/vickygaldona)

Si querés trabajar con nosotros, escribinos por WhatsApp desde el sitio.