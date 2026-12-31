# Brief — Página de presentación softsg.cloud

> Documento para quien construya la página. Contiene el objetivo, las secciones,
> los textos base, los enlaces reales de proyectos y las reglas que no se deben romper.
> Fecha del brief: 30 de diciembre de 2026. Verificar todos los enlaces antes de publicar.

---

## 1. Objetivo

Construir en **https://softsg.cloud** la página de presentación de **Emmanuel Santiz**,
arquitecto de software con 14+ años de experiencia, donde ofrece **asesorías de
arquitectura de software** y muestra su trabajo real como prueba:

1. Asesorías como arquitecto de software (servicio principal, con llamada de diagnóstico).
2. Proyectos de hackatón en vivo, con enlace a la demo y a su ficha oficial.
3. Proyectos en GitHub (solo repositorios públicos).
4. Descarga de APKs de algunos proyectos Android.

La página debe convertir: un visitante (dueño de negocio, CTO, líder técnico o
emprendedor) debe poder, en menos de un minuto, entender qué hace Emmanuel,
probar un proyecto real y agendar/contactar para una asesoría.

**Audiencia:** negocios y equipos en México/Latam que necesitan diseñar, rescatar o
escalar un sistema; emprendedores que quieren validar un producto sin construir de más.

**Tono:** directo, concreto, en español, sin humo. Nada de frases genéricas de agencia.
La prueba es el trabajo en vivo, no adjetivos.

---

## 2. Infraestructura (ya existe, no contratar nada)

- Dominio: **softsg.cloud** (ya es de Emmanuel).
- VPS con **Dokploy** ya instalado: panel en `https://dokploy.softsg.cloud/`.
  - ⚠️ El panel de Dokploy es **administración privada**: nunca enlazarlo desde la
    página pública ni mencionarlo en el contenido.
- Patrón de subdominios ya en uso: un subdominio por proyecto
  (`takin.softsg.cloud`, `guesa.softsg.cloud`, etc.). Mantener ese patrón.
- La página de presentación va en la **raíz** `softsg.cloud`;
  `www.softsg.cloud` debe redirigir (301) a la raíz.
- Despliegue: aplicación en Dokploy desde repositorio Git, con HTTPS (Let's Encrypt
  vía Dokploy/Traefik) y redeploy automático al hacer push a `main`.
- Tecnología sugerida: sitio estático o Next.js/Astro en contenedor. Sin base de datos
  salvo que el formulario de contacto la requiera (ver §8).

---

## 3. Estructura de la página (una sola página, secciones con anclas)

### 3.1 Encabezado / navegación
- Logo/nombre: **Emmanuel Santiz — Arquitecto de Software** (o marca `softsg` si él lo aprueba).
- Enlaces: Asesorías · Proyectos · GitHub · Descargas · Contacto.
- Botón destacado: **Agendar llamada de diagnóstico**.

### 3.2 Hero
- Titular base (ajustable, sin inventar credenciales):
  > «Diseño y rescato sistemas que tienen que funcionar en producción.»
- Subtítulo base:
  > Soy Emmanuel Santiz, arquitecto de software con 14+ años de experiencia.
  > Te ayudo a decidir la arquitectura correcta antes de gastar en construirla mal:
  > monolitos que deben crecer, integraciones de pago, nube, DevOps e IA aplicada.
- Dos botones: **Agendar llamada de diagnóstico** y **Ver proyectos en vivo**.
- Prueba rápida bajo el hero (cifras reales, verificables en esta página):
  6 proyectos entregados en el Hackatón México 2026 · demos públicas funcionando ·
  código abierto en GitHub. **No inventar clientes, certificaciones ni premios.**
  En Pey no ganó ningún lugar: se presenta como participación con 6 MVPs en vivo,
  nunca como ganador.

### 3.3 Asesorías (servicio principal)
Tarjetas de servicio, cada una con: problema que resuelve, qué se entrega y para quién es.
**Sin precios en la página** (regla de Emmanuel: el precio se define por cliente,
en la llamada de diagnóstico o en propuesta escrita).

1. **Revisión de arquitectura** — auditoría de un sistema existente: cuellos de
   botella, riesgos, deuda técnica y un plan priorizado por impacto/costo.
2. **De monolito a microservicios (cuando sí conviene)** — estrategia de migración
   incremental sin reescribir todo; también decir cuándo *no* migrar.
3. **Diseño de producto / MVP** — arquitectura mínima para validar con clientes
   reales antes de invertir en la versión completa.
4. **Integraciones de pago y cobro** — CoDi, pasarelas y conciliación; experiencia
   real con los 6 proyectos de cobro del Hackatón México 2026.
5. **Nube y DevOps** — despliegue, contenedores, CI/CD y operación en VPS/nube
   (GCP, AWS, Azure) con costos controlados.
6. **IA aplicada e integraciones MCP** — agentes e integraciones con LLMs con
   permisos, auditoría y seguridad desde el diseño.

### 3.4 Cómo trabajo
Pasos numerados, cortos:
1. **Llamada de diagnóstico (15 min, sin costo)** — entender el problema y si puedo ayudar.
2. **Propuesta escrita** — alcance, entregables y precio por caso.
3. **Sesión / entrega** — trabajo concreto: documento de arquitectura, revisión o
   acompañamiento al equipo, con decisiones registradas.
4. **Seguimiento** — revisión de que lo decidido se implementó bien.

### 3.5 Proyectos de hackatón (prueba de trabajo)
Tarjetas con: nombre, una línea de qué hace, estado, botón **Ver en vivo**,
botón secundario **Ficha del hackatón** y, si aplica, **Ver código**.
Ver tabla completa en §5. Orden sugerido: Tak'in, Pochteca, A Medias, Guesa,
Sube y Paga, Tlahtolli MCP, GrafoERP, Supuestos vivos.

### 3.6 GitHub / código abierto
- Enlace al perfil: https://github.com/EmmanuelSantiz
- Mostrar solo los repositorios **públicos destacados** de la tabla §6.
- Los repositorios privados **no se enlazan** (dan 404 a visitantes); son candidatos
  a desplegar en Dokploy o publicar, decisión de Emmanuel caso por caso (§7).

### 3.7 Descargas (APKs)
Sección de descarga de APKs Android de algunos proyectos. Especificación en §7.2.
Cada descarga muestra: nombre, versión, fecha, tamaño, Android mínimo y SHA-256.

### 3.8 Sobre mí
- Ingeniero en Sistemas Computacionales (Universidad de los Altos de Chiapas, 2008–2013).
- 14+ años construyendo software; trabajo en Monterrey, México; asesorías remotas.
- Experiencia reciente: supply chain (Go, GCP, SQL legado), productos de cobro CoDi,
  integraciones MCP/IA, ERP sobre grafos (Neo4j).
- Foto: solo si Emmanuel la aprueba expresamente para esta página; si no, usar
  monograma/ilustración. No usar fotos de stock de «equipo de oficina».

### 3.9 Contacto / cierre
- CTA final: **Agenda una llamada de diagnóstico de 15 minutos.**
- Canales (confirmar con Emmanuel antes de publicar, ver §10):
  - LinkedIn: https://www.linkedin.com/in/emmanuel-santiz-82bb178a/
  - Instagram: https://www.instagram.com/emmanuel.santiz.07
  - GitHub: https://github.com/EmmanuelSantiz
  - Correo: crear un correo del dominio (p. ej. `hola@softsg.cloud`) en vez de
    publicar su correo personal.
  - WhatsApp: **no publicar su número sin su aprobación expresa** para esta página.
- Formulario simple (nombre, correo, qué necesitas) o enlace de agenda;
  si hay formulario, debe enviar a su correo y tener protección anti-spam.

### 3.10 Pie de página
© año Emmanuel Santiz · softsg.cloud · enlaces a GitHub, LinkedIn e Instagram.

---

## 4. Reglas de contenido (no romper)

1. **Sin precios** de asesorías en la página. Precio por caso, en llamada o propuesta.
2. **Sin inventar** clientes, testimonios, certificaciones, premios ni cifras.
   En el Hackatón México 2026 participó con 6 proyectos y no ganó lugar: decirlo
   así o no decirlo, nunca insinuar un premio.
3. **Tlahtolli MCP** se presenta como *generar cobros / solicitar pago* con un LLM.
   Nunca como pagar o dispersar dinero (la API usada es solo de cobro).
4. No enlazar el panel de Dokploy ni ningún subdominio de administración.
5. No enlazar repositorios privados de GitHub.
6. Todo enlace «en vivo» se verifica el día de publicar; si una demo no responde,
   se marca «en mantenimiento» o se quita el botón, no se deja un enlace roto.
7. Español claro, frases cortas. Sin anglicismos innecesarios; los términos técnicos
   (arquitectura, DevOps, MCP) se quedan porque la audiencia los conoce.

---

## 5. Proyectos de hackatón (enlaces reales)

### Hackatón México 2026 (Pey) — 6 proyectos entregados, MVPs en vivo

| Proyecto | Qué hace (una línea) | Demo en vivo | Ficha oficial Pey |
|---|---|---|---|
| **Tak'in** | Caja por QR para tienditas y vendedores: crea la venta, genera cobro CoDi exacto y confirma al instante, sin terminal ni comisión. | https://takin.softsg.cloud/ | https://pey.build/evento/hackaton-mexico-2026/proyecto/01M83BFD5HZVSBV7WE4JGGMP2V |
| **Pochteca** | Checkout CoDi «drop-in» para tiendas en línea: el cliente paga desde su app bancaria y la tienda recibe confirmación por webhook. | https://pochteca.softsg.cloud/ | https://pey.build/evento/hackaton-mexico-2026/proyecto/01M8NCH3N9Q2RKF7S6YWG5FCEW |
| **A Medias** | Cobro por QR en restaurantes: cada comensal ve su cuenta, divide, agrega propina y paga su parte con CoDi sin esperar al mesero. | https://amedias.softsg.cloud/ | https://pey.build/evento/hackaton-mexico-2026/proyecto/01M84TMPBD07VY5JRXWSEAMRYX |
| **Guesa** | Tandas digitales con cobro CoDi: turnos, pagos de integrantes y control de la tanda sin perseguir a nadie. | https://guesa.softsg.cloud/ | https://pey.build/evento/hackaton-mexico-2026/proyecto/01M83DTG361WSV1H1AN5BARK57 |
| **Sube y Paga** | Cobro de pasaje en taxis/combis por QR con pase pagado firmado. | https://subeypaga.softsg.cloud/ | https://pey.build/evento/hackaton-mexico-2026/proyecto/01M9PV2B04573RB399X507S9MQ |
| **Tlahtolli MCP** | Servidor MCP para generar cobros y solicitar pagos desde un asistente de IA (LLM). Solo cobro, no dispersión. | https://tlahtolli.softsg.cloud/ | https://pey.build/evento/hackaton-mexico-2026/proyecto/01M9PTZ04M0TETDGK6T4HWSFD5 |

Estado registrado: las 6 demos cargaban sin login el 20 dic 2026 (Tlahtolli pide
cuenta solo para configurar cobros). Re-verificar antes de publicar.

### Otros hackatones / proyectos abiertos

| Proyecto | Qué es | Enlaces | Estado |
|---|---|---|---|
| **GrafoERP** | ERP sobre base de datos de grafos (Neo4j), presentado en Relate by Neo4j. | Código: https://github.com/EmmanuelSantiz/grafo-erp · Devpost: https://devpost.com/software/grafoerp | Construido, código público; aún puliéndose, sin demo pública enlazada. |
| **Supuestos vivos** | Cotizador con supuestos vivos (Next.js + AWS Amplify Gen 2) para Amplify Your Ideas. | Código: https://github.com/EmmanuelSantiz/supuestos-vivos | En construcción (cierre del hackatón: 15 ene 2027); enlazar solo el código hasta tener URL pública. |
| **Laya / laya-guard** | Herramienta open source de seguridad para agentes de IA. | Código: https://github.com/EmmanuelSantiz/laya-guard | Público, Apache 2.0. No es de hackatón; va en la sección GitHub. |

> Proyecto en preparación (no publicar aún): clínica agéntica segura para
> Open Agentic Web; su URL pública se sube el 2 ene 2027. Agregar su tarjeta
> cuando Emmanuel pase la URL verificada.

---

## 6. GitHub — repositorios públicos (verificados 30 dic 2026)

Perfil: https://github.com/EmmanuelSantiz — 23 repositorios en total, 8 públicos.

**Destacados para la página (en este orden):**

| Repositorio | Lenguaje | Para qué mostrarlo |
|---|---|---|
| https://github.com/EmmanuelSantiz/laya-guard | Python | Seguridad para agentes de IA, open source. |
| https://github.com/EmmanuelSantiz/grafo-erp | Python | ERP en grafos (Neo4j), proyecto de hackatón. |
| https://github.com/EmmanuelSantiz/supuestos-vivos | TypeScript | Cotizador Next.js + Amplify Gen 2, hackatón en curso. |

**Públicos secundarios (sección «más código» o no mostrar; son ejercicios/clones):**
`gapsi`, `epayco` y `microblogging` son ejercicios técnicos de procesos de selección;
`cheaf-clone` y `creative-sketch` son clones/prácticas. Recomendación: no mostrarlos
en la página de asesorías (restan más de lo que suman); el perfil de GitHub ya los muestra.

---

## 7. Proyectos por subir y APKs

### 7.1 Repositorios privados — candidatos a desplegar en Dokploy
Estos repos existen en GitHub pero son **privados**: no se enlazan en la página
hasta que Emmanuel decida, por cada uno, una de estas rutas:
**desplegar en Dokploy** (subdominio `<proyecto>.softsg.cloud`), **hacerlo público**,
**publicar su APK** (§7.2) o **dejarlo fuera**.

`quincena` · `fun-first-focus` · `softsg-academy` · `cobrador` · `multitienda` ·
`alerta-id` · `jql` · `versiculos` · `mise` · `ditar` (+ `api-ditar`) ·
`acuerdame` · `callback-check` · `mcp-food-tour` · `hackaton`

Flujo para desplegar uno en Dokploy:
1. Crear la aplicación en Dokploy conectada al repo (rama `main`).
2. Asignar subdominio `<proyecto>.softsg.cloud` y activar HTTPS.
3. Variables de entorno en Dokploy, nunca en el repo ni en la página.
4. Verificar que la demo carga sin credenciales internas antes de enlazarla.
5. Agregar su tarjeta a la página solo tras la verificación.

### 7.2 Descarga de APKs
Emmanuel quiere subir los APK de algunos proyectos. Aún no están definidos cuáles
(ver §10); la página debe quedar lista para listarlos así:

- Ruta de descarga: `https://softsg.cloud/descargas/<proyecto>-<version>.apk`
  (o subdominio `descargas.softsg.cloud` si se prefiere separar archivos).
- Cada ficha de APK muestra: nombre del proyecto, versión, fecha de publicación,
  tamaño, versión mínima de Android y **SHA-256** del archivo.
- Aviso visible y honesto: es instalación directa (fuera de Play Store); Android
  pedirá permitir «instalar apps desconocidas». Sin ese aviso, no publicar el APK.
- APK firmado con llave de release (no debug), y conservar versiones anteriores
  con su número de versión en el nombre del archivo.
- Tabla a llenar por Emmanuel:

| Proyecto | Versión | Fecha | Tamaño | Android mínimo | SHA-256 | Archivo |
|---|---|---|---|---|---|---|
| _(por definir)_ | | | | | | |

---

## 8. Requisitos técnicos y de calidad

- **Responsive** primero móvil (la mayoría llegará desde Instagram/WhatsApp).
- Carga rápida: imágenes optimizadas, sin librerías pesadas innecesarias.
- **SEO/OG:** título y descripción en español, imagen Open Graph propia
  (para compartir en WhatsApp/LinkedIn), favicon, `sitemap.xml`, `robots.txt`.
- Accesibilidad: contraste AA, textos alternativos, navegación por teclado,
  botones con etiquetas claras.
- Analítica ligera y respetuosa (p. ej. Plausible/Umami autoalojado en Dokploy)
  solo si Emmanuel la aprueba; nada de rastreadores invasivos.
- Formulario de contacto con anti-spam y confirmación visible de envío;
  alternativa válida: botones directos a LinkedIn/correo sin formulario.
- Modo oscuro opcional; si se hace, que respete la preferencia del sistema.

## 9. Criterios de aceptación (checklist de entrega)

- [ ] `https://softsg.cloud` carga con HTTPS válido y `www` redirige a la raíz.
- [ ] Las 6 demos de Pey y los enlaces a fichas oficiales abren correctamente
      (verificados el día de la entrega).
- [ ] Solo se enlazan repositorios públicos de GitHub; ningún enlace da 404.
- [ ] Ningún precio de asesoría aparece en la página.
- [ ] El panel de Dokploy no aparece enlazado ni mencionado.
- [ ] CTA de llamada de diagnóstico visible sin hacer scroll en móvil.
- [ ] Vista previa al compartir (OG) se ve bien en WhatsApp y LinkedIn.
- [ ] Sección de descargas lista (aunque empiece con un solo APK) con SHA-256 y aviso.
- [ ] Sin textos de relleno («lorem ipsum»), sin clientes/testimonios inventados.

## 10. Decisiones pendientes de Emmanuel

1. ¿Qué proyectos llevan APK y dónde están los archivos firmados?
2. ¿Se publica WhatsApp como canal de contacto o solo LinkedIn/correo/agenda?
3. ¿Foto suya en «Sobre mí» o monograma sin foto?
4. ¿Qué repos privados se despliegan en Dokploy primero y con qué subdominio?
5. Marca de la página: su nombre personal o `softsg` como marca de la fábrica de software.
6. Correo del dominio (`hola@softsg.cloud`) y si quiere enlace de agenda (Calendly u otro).
