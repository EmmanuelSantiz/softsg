# Brief v2 — Mejoras para softsg.cloud (ya en vivo)

> Revisión del 31 de diciembre de 2026 sobre https://softsg.cloud/ ya publicada.
> La v1 quedó bien cubierta (hero, asesorías, proceso, 6 proyectos Pey, stack,
> APKs, sobre mí, FAQ y contacto). Esto es lo que falta, en orden de impacto.
> Reglas de la v1 siguen vigentes: sin precios, sin inventar clientes/premios,
> sin enlazar Dokploy ni repos privados.

## P0 — Conversión (lo que más falta)

1. **Canal de contacto real y visible.** ✅ Agenda ya configurada y verificada
   el 31 dic 2026: https://agenda.softsg.cloud/esantiz/llamada-diagnostico
   (Cal.com propio, llamada de diagnóstico 15 min, lun–vie 18:00–20:00
   America/Mexico_City). Falta enlazarla en la página: botón «Agendar llamada
   de diagnóstico» en el hero, en el cierre y fijo en móvil, apuntando a esa URL.
2. **Disponibilidad y tiempo de respuesta.** Una línea honesta, p. ej.:
   «Tomo un número limitado de asesorías al mes. Respondo en 1 día hábil.»
   (ajustar a su capacidad real; no prometer lo que no se cumpla).
3. **Formatos de asesoría sin precio.** Además de los temas, mostrar cómo se
   contrata: sesión única de revisión · auditoría con documento · acompañamiento
   mensual a tu equipo. Sin tarifas: precio por caso en propuesta escrita.

## P1 — Prueba de trabajo más fuerte

4. **Tarjetas de GitHub con nombre.** La sección dice «repositorios destacados»
   pero en el texto leído solo aparece el enlace al perfil. Agregar tarjetas:
   - `laya-guard` — seguridad para agentes de IA, open source (Python).
     https://github.com/EmmanuelSantiz/laya-guard
   - `grafo-erp` — ERP sobre grafos Neo4j, hackatón Relate.
     https://github.com/EmmanuelSantiz/grafo-erp
   - `supuestos-vivos` — cotizador Next.js + Amplify Gen 2.
     https://github.com/EmmanuelSantiz/supuestos-vivos
5. **Captura o video por proyecto.** Cada tarjeta Pey con una imagen real de la
   demo (o su Reel de Instagram) y 2–3 etiquetas de stack. Hoy son solo texto.
6. **Un caso contado a fondo.** Elegir 1 proyecto (sugerido: Tak'in o Pochteca) y
   contar problema → decisión de arquitectura → resultado, en una subpágina
   `/casos/takin`. Es lo que un cliente de asesoría realmente lee.
7. **Vitrina: detallar o quitar.** Aparece en «otros proyectos» con descripción
   genérica («plataforma de comercio electrónico»). O se explica qué es, para
   quién y con qué stack, o sale hasta tener esa ficha.
8. **APKs: publicar o esconder.** La sección «Próximamente» vacía resta confianza.
   O se sube el primer APK firmado con su SHA-256, o la sección se oculta hasta
   tenerlo. No dejarla vacía semanas.

## P2 — Autoridad y tráfico

9. **Notas técnicas (blog corto).** 3 artículos semilla desde su experiencia real:
   - «De monolito a microservicios: lo que sí funciona en producción»
   - «Webhooks de pago idempotentes: cómo no cobrar dos veces»
   - «Cobrar con CoDi sin terminal: lo que aprendí con 6 MVPs»
   Cada nota cierra con el CTA de llamada de diagnóstico. Esto alimenta SEO y
   sus Reels (enlace en bio de Instagram → nota → llamada).
10. **Cursos / comunidad.** Cuando la comunidad de Skool esté lista, sección
    «Aprende conmigo» con enlace. Hasta entonces, no anunciar fechas ni precios.
11. **Charlas y comunidad.** Solo cuando estén confirmadas (p. ej. GDG Monterrey):
    nombre del evento, tema y fecha. Nada de «ponente» sin evento real.
12. **Versión en inglés** de hero + asesorías + contacto, si quiere clientes o
    asignaciones fuera de Latam. No traducir todo el sitio de golpe.
13. **Descargable:** one-pager PDF de la asesoría (qué incluye, proceso, contacto)
    para reenviar por WhatsApp/correo a quien pregunte «mándame información».

## P3 — Operación de la página

14. Analítica ligera (Umami/Plausible en Dokploy) + Google Search Console:
    saber qué proyecto se prueba más y de dónde llega la gente.
15. Verificación mensual de enlaces de demos; si una cae, marcarla
    «en mantenimiento» en vez de dejar el enlace roto.
16. Revisar la vista previa al compartir (OG) en WhatsApp y LinkedIn con la
    imagen final, y que el CTA se vea sin scroll en móvil.
17. Fecha de «última actualización» discreta en el pie, para que se note viva.

## Orden sugerido de ejecución

Semana 1: P0 completo (contacto + disponibilidad + formatos).
Semana 2: tarjetas GitHub + capturas de proyectos + decidir Vitrina y APKs.
Después: caso a fondo y primera nota técnica; el resto según tracción.
