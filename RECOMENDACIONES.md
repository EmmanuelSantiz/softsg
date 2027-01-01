# Recomendaciones y mejoras — softsg.cloud

Registro vivo de mejoras propuestas e implementadas para la página de presentación de **Emmanuel Santiz** (`https://softsg.cloud`).

> Regla: todas las recomendaciones mantienen el enfoque del brief original: directo, sin humo, sin precios públicos, sin inventar clientes/premios/testimonios y sin enlazar paneles privados.

---

## Implementadas

- [x] **Agenda integrada (Cal.com autoalojado)** — Desplegado en Dokploy (`herramientas` → `calcom`) en `https://agenda.softsg.cloud/esantiz/llamada-diagnostico` y conectado en `src/data/site.ts` (`bookingUrl`).
- [x] **Preguntas frecuentes (FAQ)** — Bloque en la página principal (`#faq`) con 5 dudas concretas antes de agendar: qué ocurre en los 15 minutos, cómo se cotiza (sin tarifas públicas), trabajo con equipos internos, modalidad de entrega/seguimiento y manejo de confidencialidad.
- [x] **Pre-selector de motivo para WhatsApp y correo** — Selector de 1 clic en `#contacto` (*Revisar sistema actual*, *Diseñar un MVP*, *Pagos / CoDi*, *IA / MCP*, *DevOps / Nube*) que prellena automáticamente el mensaje de WhatsApp y el asunto/cuerpo del correo.
- [x] **Stack técnico agrupado por dominio** — Tira sobria (sin barras de porcentaje) en `#stack` con tecnologías reales agrupadas por área: Backend, Datos, Pagos, Nube / DevOps e IA aplicada.

---

## Pendientes (propuestas anteriores)

### Conversión
- [ ] **Mini casos de estudio por proyecto** — Páginas dedicadas (`/proyectos/takin`, etc.) con: problema → diagrama simple → decisiones técnicas → qué haría distinto a mayor escala.
- [ ] **Bloque «Para quién sí / para quién no»** — Filtrar consultas fuera de alcance y reforzar posicionamiento de arquitectura.

### Confianza y SEO orgánico
- [ ] **Notas técnicas cortas (Blog con Astro Content Collections)** — 3 a 5 artículos prácticos en Markdown sobre decisiones reales (ej. cuándo no migrar a microservicios, webhooks idempotentes para CoDi, permisos en servidores MCP).
- [ ] **Foto real aprobada en «Sobre mí»** — Reemplazar el monograma `ES` cuando haya una foto aprobada para la página.
- [ ] **Resumen ejecutivo / PDF descargable (1 página)** — Para compartir fácilmente tu perfil con directores o socios antes de agendar.
- [ ] **Testimonios verificables** — Agregar cuando existan citas reales con nombre, rol y contexto.

### Operación y seguimiento
- [ ] **Analítica ligera sin cookies (Umami o Plausible)** — Con enlaces UTM por red social (Instagram, Facebook, LinkedIn) para medir origen y clics en demos/CTAs.
- [ ] **Página `/ahora` o «En construcción»** — Espacio corto para proyectos activos (ej. *Supuestos vivos* y próximos APKs).
- [ ] **Monitor semanal de enlaces** — GitHub Action que valide que las 6 demos y los enlaces de GitHub respondan `200` antes de dejar un enlace roto.
- [ ] **Aviso de privacidad mínimo** — Solo necesario si se agrega formulario con backend o analítica propia.

---

## Siguiente punto a aplicar

- [ ] **Agregar un CMS para gestionar proyectos, enlaces, APKs y contenido sin editar código**
  - **Opción recomendada (ligera, sin base de datos):** **Sveltia CMS**, **Decap CMS**, **Keystatic** o **Pages CMS** conectado a `EmmanuelSantiz/softsg` (`main`). Cada cambio se guarda como commit en GitHub y Dokploy despliega automáticamente.
  - **Opción completa (con base de datos):** **Directus**, **Strapi** o **Payload CMS** en Dokploy si más adelante se requieren borradores, API reutilizable o gestión avanzada de archivos/APKs.
  - **Alcance sugerido al implementarlo:** migrar `projects`, `downloads`, `github` y futuras notas/artículos a colecciones en Markdown/JSON para que el CMS las edite desde una interfaz visual.

---

## Nuevas recomendaciones (agregadas)

- [ ] **1. Botón de «Copiar» con confirmación visual** — Agregar un botón de un clic para copiar `hola@softsg.cloud` en `#contacto` y copiar cada suma `SHA-256` en `#descargas`, evitando errores de selección en móvil.
- [ ] **2. Checklist técnico gratuito (`/checklist`) como recurso compartible** — Página corta e imprimible (PDF desde navegador) con 10 preguntas clave antes de migrar un monolito o lanzar un MVP; útil para enlazar desde publicaciones en LinkedIn e Instagram.
- [ ] **3. Tarjeta de «Disponibilidad / ritmo de asesorías» en `#contacto`** — Una línea honesta (ej. *«Respondo en menos de 24 h hábiles · sesiones en horario CST (México)»*) para dar certidumbre inmediata a quien escribe desde WhatsApp o correo, sin inventar escasez falsa.
