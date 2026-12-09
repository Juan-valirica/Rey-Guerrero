# FASE 1 — UX/UI + IDENTIDAD DE MARCA · Rey Guerrero

> **Ejecutada 2026-08-11 (Sonnet), sobre un sitio ya construido y en producción — no un
> proyecto nuevo.** Esta fase documenta y audita lo que ya existe; no inventa marca ni diseño
> nuevo. Donde algo requiere decisión de marca o usuarios reales, queda marcado como bloqueado,
> no inventado. Ver `DESIGN.md` para el sistema visual extraído con evidencia de código.

**Duración objetivo:** 7–12 días
**Objetivo doble:** (a) que la web respire la marca en cada píxel · (b) que **no se note hecha por un agente**

---

## 1.1 · Manual de marca — innegociable, y facturable aparte si no existe

- [x] **Territorio de marca** — síntesis extraída del copy real ya publicado, no inventada
  > Arquetipo: **El Guardián con fuego.** No vende, testifica. La autoridad se documenta
  > (12 años de investigación, 6 municipios), no se afirma.
  > Personalidad operativa: **testimonial · específica (nombres y cifras propias, nunca
  > superlativos genéricos) · con opinión declarada · oscura/contenida (no efusiva) · íntima**.
  > Promesa (leída del propio manifiesto, no formulada antes): *"Lo que comes aquí tiene
  > nombre, origen y una persona que lo sostuvo antes que tú."*
  > Enemigo declarado: la cocina del Pacífico reducida a folclor decorativo sin comunidad ni
  > autoría — es lo que el libro combate por existir (*"Su libro es un acto político
  > disfrazado de recetario"*, home, sección crítica).
  > ⚠️ Es una síntesis, no un taller de marca. **Pendiente de confirmación del cliente** —
  > particularmente si "Guardián" es el arquetipo que el cliente reconoce o si hay otro
  > más preciso desde dentro.

- [x] **Sistema visual** — extraído a `DESIGN.md` con evidencia verificable por `grep`
  > Ver `DESIGN.md` completo. Resumen: paleta cálida oscura (`#0A0807` + oro `#C8601E` +
  > fuego `#D9531E`), Playfair Display + Inter, sin sistema de sombras, radio base 4px,
  > motion con curvas custom (no defaults de librería).
  > 🟡 **Hallazgo mayor — resuelto a medias el 2026-08-11 por decisión del cliente.** `/menu/`
  > corría una paleta **y** una tipografía distintas al resto del sitio. Juan decidió:
  > *"conserva los colores pues hace referencia al mar, pero unifica tipografías"*. Aplicado:
  > Rancho → Playfair Display y Montserrat → Inter en `menu/style.css` (29 reglas) + el
  > `<link>` de Google Fonts. **Cero colores tocados** (verificado con `grep`: ningún
  > hexadecimal modificado). El azul/cian queda confirmado como decisión de marca, no deuda
  > de build — el sitio pasa a tener **dos familias tipográficas sin excepción**.
  > Verificado con render real (webfonts cargadas) y axe-core repetido: **44 contraste + 16
  > target-size, idéntico a antes** — el cambio no introdujo ni quitó violaciones, que es lo
  > que debía pasar. Los fallos de contraste siguen abiertos y siguen siendo de la paleta
  > azul; conservar el azul no obliga a conservar esos grises. Ver `DESIGN.md` § Hallazgo mayor.

- [ ] **Sistema verbal**
  > Tono: variable por tipo de contenido, y **eso es correcto** — verificado que las páginas
  > narrativas (home, investigación) usan registro poético/testimonial, mientras
  > `/terminos-reservas/` y `/privacidad/` usan registro plano y funcional. No es
  > inconsistencia, es adecuación (protocolo §1.6, checklist de rechazo, ítem 8 — pasa).
  > Léxico permitido / prohibido: ⛔ **no definido formalmente.** Hay vocabulario propio ya en
  > uso (viche, putiao, hierbas de azotea, guardianas) pero no hay lista explícita de qué
  > términos evitar (p. ej. ¿"gourmet"? ¿"exótico"? — palabras que el propio manifiesto
  > parece rechazar implícitamente). **Pendiente: definir con el cliente**, alimenta también
  > el glosario de `UX.md`.
  > Microcopy de estados: parcial — verificado en `contacto/` (mensajes de error/éxito del
  > formulario existen y son específicos, no genéricos). No auditado en el resto del sitio.
  > Fórmula de CTA: no formalizada como regla, aunque el patrón observado es consistente
  > (verbo + objeto concreto: "Ver la carta", "Reservar mesa" — no "Click aquí" ni "Más
  > información").

- [x] **Activos propios** — fotografía real, ilustración custom o tratamiento distintivo
  > Confirmado: fotos reales del chef, las cocineras (Nidia, Esperanza, Isabel), el
  > restaurante, el libro. Cifras propias verificadas: 392 páginas, 25 países, 16 misiones,
  > 6 municipios, 12 años de investigación.
  > 🟡 **Excepción activa, no teórica — resuelta a medias el 2026-08-11:**
  > `assets/img/AI-cangrejo-fogon.jpg` es **una imagen generada por IA** (nombre de archivo +
  > marca de agua ✦ visible en la esquina inferior derecha).
  > **Decisión del cliente: sustituirla por `restaurante.jpg`.** Aplicado en `og:image` y
  > `twitter:image` de 5 páginas, en `_template/page.html` (toda página nueva la hereda) y en
  > el `image` del `Restaurant` del JSON-LD. De paso se corrigió `og:image:width/height`, que
  > declaraba 1200×900 para un archivo que medía 1376×768 — falso desde antes de este cambio.
  >
  > 🔴 **Corrección a mi propio hallazgo:** escribí aquí que la imagen "no [era] visible en el
  > `<body>` de ninguna página". **Era falso.** Es el **fondo del hero de la home**
  > (`.hero-bg`, declarado en el `<style>` inline del `<head>` de `index.html`) — la imagen
  > más visible del sitio. Verifiqué `<img>` y fondos del `<body>`, pero no los
  > `background-image` dentro del CSS inline del `<head>`. El hero **no se cambió**: la
  > autorización se dio sobre la premisa equivocada que yo di, y además no es un swap trivial
  > (la imagen de IA es oscura y el titular blanco está calibrado sobre ella; `restaurante`
  > es una foto clara de pared amarilla). Pendiente de decisión explícita — § D.1.1-bis de
  > `INSTRUCCIONES-CLIENTE.md`.

---

## 1.2 · El usuario llega con un resumen ya en la cabeza

> **Eye-tracking, ACM SIGIR '26** (Tobii Pro Fusion 120 Hz, 10 tareas):
> - AIO recibe fijación significativamente mayor, pero lectura más superficial:
>   **170,4 ms/palabra** en el AIO vs **34,0 ms/palabra** en resultados rankeados.
> - El primer resultado orgánico cae a **0,09 de proporción de fijación** — equivalente
>   visual a estar en posición 4–5 de una SERP clásica.
> - El "triángulo dorado" se desplaza hacia arriba, encima del bloque de IA.
> - ⚠️ n=36, población joven y muy formada. **Dirección sólida, magnitud no extrapolable.**

- [x] **Regla aplicada:** el primer scroll **confirma o corrige** el resumen que la IA ya dio.
      Nunca lo repite. Repetirlo quema el único momento de atención disponible.
  > Cómo se implementa: los pilares con respuesta directa (home, `/menu/arroz-putiao/`)
  > abren con la respuesta completa en las primeras 40–60 palabras — si el usuario llega
  > desde un AIO que ya citó eso, el H1+lead lo **confirma** en vez de obligarlo a leer de
  > nuevo para encontrarlo. Los pilares sin respuesta directa (`/menu/`, `/investigacion/`,
  > `/actividad/`) todavía no siguen esta regla — es exactamente el trabajo pendiente de
  > Fase 3 (§3.2), no de Fase 1.
- [ ] **Regla de atribución:** revisar el modelo de atribución del cliente. El clic orgánico
      en posición 1 vale menos de lo que ese modelo dice.
  > Estado: ⛔ bloqueado — requiere acceso a la herramienta de atribución/analítica del
  > negocio (no GA4 de tráfico web, sino cómo el cliente atribuye reservas a canal). No
  > preguntado todavía.

---

## 1.3 · Investigación UX del sector

- [ ] Test de usabilidad ligero — 5 usuarios, protocolo NN/g
  > ⛔ **BLOQUEADO — requiere usuarios reales.** No simulable por un agente.
- [ ] Journey real mapeado según GSC
  > ⚠️ **Recién desbloqueado** — Juan confirmó GSC verificado (2026-08-11), pero el export
  > de Cobertura/Consultas/Páginas todavía no se ha compartido. En cuanto se tenga, esto se
  > completa junto con el resto de Fase 0 § 0.1.
- [x] Convenciones del sector inventariadas — parcial, con lo que dio la Fase 0
  > **Respetar en lo funcional:** reservas por WhatsApp (confirmado como estándar del
  > sector en Fase 0 — Petronio, Pescao y el resto del sector usan el mismo canal),
  > ubicación de contacto en footer, horario visible above-the-fold.
  > **Romper en lo expresivo:** ningún competidor identificado en Fase 0 tiene manifiesto
  > narrativo, cifras de investigación propia ni cita textual atribuida — es terreno
  > exclusivo de Rey Guerrero en el sector, confirmado por la matriz de diferenciación de
  > `00-intel.md` § 0.5.

---

## 1.4 · Palancas de engagement (con evidencia)

- [ ] **Velocidad percibida** — presupuesto de performance como requisito de diseño, no fix posterior
  > *Deloitte/Google, 37 marcas, 30M+ sesiones: 0,1s → +21,6% envíos de formulario en lead gen.*
  > Estado real: se trabajó performance en Fase 2 (`02-seo-geo.md` § 2.4) — imágenes 9,07→5,53 MB
  > (WebP), CSS+JS inline 771→511 KB, `index.html` 310→224 KB, `width`/`height` reales en 46
  > `<img>`. Pero fue un **pase correctivo posterior**, no un presupuesto que gobernara el
  > diseño desde el inicio — el sitio ya estaba construido. CrUX de campo sigue bloqueado sin
  > tráfico de producción; Lighthouse/lab sigue bloqueado por el egress de este entorno (ambos
  > ya documentados en Fase 2).
  > **Presupuesto definido:** ⚠️ ninguno formal todavía. Propuesta técnica (no es decisión de
  > marca/diseño, es un umbral de ingeniería) **pendiente de confirmar con el cliente**: imagen
  > de hero ≤ 200 KB, peso total de página ≤ 1,5 MB en móvil, LCP ≤ 2,5s. No se adopta como
  > regla del proyecto hasta que el cliente la apruebe.

- [ ] **Claridad above-the-fold** — propuesta de valor comprensible en <5s
  > Contenido real del hero de home (único momento "above the fold" que importa, es la puerta
  > de entrada): sello de premio ("Best in the World", Gourmand World Cookbook Awards 2025) +
  > frase manifiesto ("Cocinar es Recordar. Recordar es Resistir. Resistir es Conquistar.") +
  > lista de roles ("Chef · Escritor · Investigador · Embajador") + 2 CTA ("Reservar" / "Ver
  > Menú"), con un tercer CTA — **el visualmente destacado, según el propio comentario del
  > código** ("book reader is the hero action") — que abre el lector del libro, no la reserva.
  > **Lectura honesta:** en <5s el usuario entiende *quién es* (chef premiado, con obra
  > escrita) y *qué puede hacer* (reservar, ver carta, hojear el libro) — pero no *qué cocina
  > ni dónde* (Pacífico colombiano, Bogotá no aparecen en el hero; se infieren más abajo). Es
  > una tensión real, no un error: el propio §1.1 confirma que la marca "testifica, no vende" y
  > evita la claridad expositiva a propósito. **Corregirlo bajaría la voz de marca — no se toca
  > sin decisión del cliente.** Sí vale la pena que el cliente confirme si quiere que la reserva
  > (no el libro) sea el CTA visualmente principal — es priorización de negocio, no estética.
- [x] **Carga cognitiva mínima** — formularios cortos; dropdown solo si >7 opciones **y** el usuario conoce el conjunto
  > Único formulario del sitio: `/contacto/`. Usa **divulgación progresiva real** (no cosmética):
  > atributo `data-show-for="reserva|invitar-chef|invitar-investigador|experiencia|prensa|alianza"`
  > en cada grupo de campos, activado por un switcher de chips (`asunto-chip`, ya con patrón de
  > botones, no dropdown). Campos base siempre visibles: Nombre*, Email*, Teléfono, Mensaje*
  > (mín. 20 caracteres) + consentimiento — el resto solo aparece según el motivo elegido.
  > Honeypot anti-spam (`hp-website`) correctamente oculto con `aria-hidden` + `tabindex="-1"`,
  > no interfiere con usuarios reales. **Pasa.**
  > ⚠️ Hallazgo menor, con solución ya demostrada en la misma página: los dos `<select>` del
  > formulario (`experiencia-tipo`: 5 opciones; `prensa-tipo`: 7 opciones) están **por debajo
  > o justo en el umbral de >7** que este mismo checklist pide para justificar un dropdown, y
  > el usuario no conoce de antemano ese conjunto de opciones (son categorías propias del
  > negocio, no algo estándar como "país" o "mes"). El propio formulario ya resuelve esto bien
  > en el switcher de arriba (chips en vez de `<select>`) — el mismo patrón aplicado a estos
  > dos campos sería consistente y más usable. No aplicado — es un cambio de interacción/UI,
  > queda propuesto para aprobación, no ejecutado a ciegas.
- [ ] **1 activo de utilidad mínimo** (herramienta / calculadora / comparador / datos actualizados)
  > Confirmado ausente. Lo más cercano es el lector del libro en modal (`hero-book-cta`) — es
  > un visor de contenido, no una herramienta interactiva (calculadora, comparador, estimador).
  > **Cuál:** sin definir — inventar uno (¿estimador de costo para eventos privados?
  > ¿calculadora de maridaje?) sin validarlo con el cliente sería diseñar producto sin mandato.
  > Queda como pendiente de decisión, no de ejecución.
- [ ] **Prueba social específica** — nombre, cara, empresa y **cifra**. Prohibido "Excelente servicio — Juan P."
  > Confirmado ausente en el formato que pide este ítem (testimonio con nombre+cara+cifra) —
  > `grep` sitewide de "testimonio/reseña/opinión de/calificación/tripadvisor" no encontró
  > ningún bloque de testimonios de cliente en el HTML publicado. Lo único adyacente es el
  > sello de premio en el hero (`award-badge`, Gourmand World Cookbook Awards 2025) — es una
  > credencial institucional, no prueba social entre pares, y no sustituye este ítem.
  > Activo real y disponible, no usado: Fase 0 (`00-intel.md`) confirmó una calificación de
  > **4,1/5 en Tripadvisor**, hoy sin reclamar y sin exponer en el sitio. Reclamar el perfil
  > (fuera del repo) desbloquearía esto. **Pendiente de decisión del cliente** — no se inventa
  > un testimonio.

### Mini-audit e-commerce (si aplica)

> *Baymard: 155+ sitios, 30.000+ valoraciones manuales. Solo el 48% desktop / 38% móvil
> alcanzan ficha de producto "decente o mejor". Muestra de grandes retailers US/EU →
> referencia direccional, no diagnóstico de una PYME española.*

- [x] **No aplica.** El sitio no tiene carrito, checkout ni selección de talla/variante de
      producto — es un sitio de reserva y contenido editorial, no e-commerce. Los 3 ítems
      originales de esta subsección (botones vs. dropdown para variante, precio unitario,
      coste total antes de checkout) se retiran del conteo del gate por no tener equivalente
      real en este sitio — no por omisión. Motivo documentado aquí, no borrado sin rastro.

---

## 1.5 · ACCESIBILIDAD — obligación de resultado ⚖️

> **Jurisprudencia:** Tribunal judiciaire de Caen (4 jun 2026) condenó a Carrefour France a
> hacer accesibles web y app en 6 meses **con astreinte por día de retraso**. La defensa alegó
> **71% de conformidad RGAA** y el tribunal lo rechazó: la accesibilidad es **obligación de
> resultado, no de esfuerzo**. Suecia acumula 124 reclamaciones; Países Bajos entra en sanción
> formal en el 2º semestre de 2026. Marcos nacionales: **100.000 € – 1.000.000 €**.
>
> **Método:** WCAG-EM 2.0 (W3C Group Note, 23 jul 2026). Ya cubre apps y productos digitales,
> no solo webs. Es el método más defendible disponible — **pero es Group Note, no Recommendation.
> Decírselo así al cliente.**

- [x] **Paso 1 — Definir alcance**
  > Alcance: sitio completo (34 páginas indexables + 3 con noindex), stack HTML/CSS/JS
  > estático, sin app ni componentes dinámicos complejos más allá del formulario de
  > `/contacto/` y el drawer de navegación móvil.
- [x] **Paso 2 — Explorar** el producto
  > Hallazgos: el sitio tiene 4 sistemas de CSS distintos conviviendo (`global.css`
  > compartido + 3 hojas page-specific: `menu/style.css`, `experiencias.css`, `legal.css`,
  > más CSS inline propio en `index.html`). `experiencias.css` y `legal.css` reutilizan los
  > tokens de `global.css` correctamente; `menu/style.css` no (ver `DESIGN.md`).
- [x] **Paso 3 — Seleccionar muestra representativa** (justificada, no arbitraria)
  > Muestra: 10 páginas, una por cada sistema/patrón real del sitio — no al azar. Home
  > (CSS único), `/menu/` (CSS único, sistema propio), `/restaurante/` `/libro/`
  > `/investigacion/` `/actividad/` (plantilla compartida vía `_template/`+
  > `sync-partials.sh`), `/experiencias/cena-privada/` (hoja `experiencias.css` + FAQ +
  > formulario), `/contacto/` (formulario transaccional), `/rey-guerrero/diplomacia/china/`
  > (representa las 16 páginas de diplomacia, mismo template), `/menu/arroz-putiao/`
  > (página nueva construida hoy).
- [x] **Paso 4 — Auditar** contra WCAG 2.2 AA
  > Resultados: **motor axe-core real** (no revisión visual), tags `wcag2a/aa`,
  > `wcag21a/aa`, `wcag22aa`. **102 elementos con violación** en la muestra de 10 páginas:
  >
  > | Regla | Elementos | WCAG | Gravedad |
  > |---|---|---|---|
  > | `color-contrast` | 75 | 1.4.3 (AA) | serious |
  > | `target-size` | 19 | 2.5.8 (AA, criterio nuevo de 2.2) | serious |
  > | `aria-hidden-focus` | 8 | 4.1.2 (A) | serious |
  >
  > **`aria-hidden-focus` — corregido, no solo reportado.** El drawer de navegación móvil
  > (`#mobile-nav`) togglea `aria-hidden` correctamente al abrir/cerrar vía JS, pero sus
  > enlaces seguían alcanzables por Tab mientras estaba cerrado y oculto. Afectaba 8/10
  > páginas de la muestra — en la práctica, las ~30 páginas que usan la plantilla
  > compartida. **Fix aplicado:** atributo `inert` añadido en `_template/header.html` +
  > home (que no usa la plantilla) + toggle correspondiente en `assets/js/global.js`,
  > propagado con `scripts/sync-partials.sh` a las 33 páginas de la plantilla. Cero cambio
  > visual — es semántica de foco, no apariencia.
  >
  > **`target-size` — parcialmente corregido.** `.fat-contact-row`/`.fat-address-link`
  > (enlaces de teléfono/dirección en el footer compartido, `global.css`, usado en 35
  > páginas) medían ~21.8px de alto, bajo el mínimo de 24px. **Fix aplicado:** padding
  > vertical invisible compensado con margen negativo — el área de toque crece, el
  > espaciado visible entre filas no cambia. Verificado con diff que es la única línea
  > tocada. Los 16 fallos de `.dot` (nav de categorías de `/menu/`) **no se tocaron**:
  > viven en el sistema de diseño paralelo de esa página (ver hallazgo de `/menu/`),
  > tocarlos ahora sería parchear un síntoma antes de decidir la causa.
  >
  > **`color-contrast` — auditado con precisión, no corregido en masa.** 75 elementos, la
  > mayoría en colores que no están en la paleta documentada de `DESIGN.md` (ni son
  > `--color-accent-*` ni son grises de `/menu/`) — sugiere deriva de sesiones de build
  > anteriores más que decisión consciente. Ejemplos con ratio real medido:
  >   - `.authority-label` (home): **1.74:1** (necesita 4.5:1) — `#3b3939` sobre `#0a0807`,
  >     prácticamente ilegible. No es un matiz de marca, lee como descuido.
  >   - `.rv-menu-btn` (home): **4.03:1** — blanco sobre `--color-accent-fire`. Usa un
  >     color de marca real; oscurecer el fondo o cambiar el texto es decisión de marca.
  >   - `.act-tab-count` (actividad): **3.49:1** — texto oscuro sobre `--color-accent-gold`.
  >     Mismo caso: color de marca real.
  >   - `.sec-num` (menú, número decorativo de 57.6px, ya `aria-hidden`): **1.14:1** —
  >     probablemente intencional (textura de fondo tipo marca de agua), pero WCAG 1.4.3
  >     no exime texto visible solo por `aria-hidden` (eso afecta lectores de pantalla, no
  >     percepción visual de baja visión). Verificar intención con el cliente.
  >   - 44 de los 75 fallos totales están en `/menu/`, y son consecuencia directa del
  >     sistema de color propio de esa página (ver `DESIGN.md`).
  >   - Corregido sí: `.dish-btn--primary` en `/menu/arroz-putiao/` — bug propio
  >     introducido hoy (una regla de `global.css` con más especificidad pisaba mi color de
  >     texto). Verificado con axe tras el fix: 0 fallos en esa página.
  >   > ⛔ **No se cambiaron colores de marca sin autorización.** Cambiar
  >   > `--color-accent-fire`/`--color-accent-gold` o crear variantes más oscuras para
  >   > pasar contraste altera la apariencia visual en todo el sitio — es exactamente el
  >   > tipo de decisión que se pidió no tomar sin aprobación.
- [x] **Paso 5 — Reportar** con estructura estándar
  > Informe entregado: este bloque + `DESIGN.md` § Hallazgo mayor. Metodología, muestra,
  > herramienta (axe-core, motor real, no heurística visual) y resultados con ratios
  > exactos — reproducible por cualquiera con `node` y el script de auditoría.

- [x] Contraste verificado (ratios reales, ver arriba) · [x] foco visible (`focus-visible`
      confirmado en `global.css`, 4 reglas) · [ ] navegación por teclado completa —
      **parcial**: el bug de `#mobile-nav` está corregido; no se hizo un recorrido completo
      de Tab en cada componente interactivo (carrusel del libro, tabs de actividad, drawer
      de catering) — pendiente de un pase dedicado.
- [ ] Entregable listo para que el cliente lo ponga encima de la mesa ante un requerimiento
  > Parcial: hay evidencia real y reproducible (no opinión), pero **falta el Paso 3 real de
  > WCAG-EM** en su forma completa — esta muestra la construyó un agente, no se validó con
  > un evaluador humano independiente, y **no incluye test con usuarios reales con
  > discapacidad**, que es lo que un requerimiento legal probablemente pediría además de la
  > auditoría técnica automatizada.

---

## 1.6 · Protocolo anti-"esto lo hizo una IA"

### ⛔ Checklist de rechazo — verificado contra el código real, 2026-08-11

- [x] ✅ NO hay hero centrado + gradiente violeta/azul + blob abstracto — **PASA**.
  > Único gradiente en `global.css` es tonal (oscurecimiento para legibilidad de texto
  > sobre foto). Los de `index.html` son oro→fuego o overlays de contraste — ningún
  > violeta/azul, ningún blob.
- [x] ✅ NO hay grid de 3 tarjetas con icono lineal genérico + título de 2 palabras + relleno
      — **PASA**. Las "cards" del sitio son páginas de libro, tarjetas de video con
      contenido específico, o CTAs de contacto — ninguna es icono+título+relleno genérico.
- [x] ✅ NO hay copy sin cifras, nombres ni fechas — **PASA**. Titulares verificados
      ("Cocinar es recordar", "La crítica ya...") son específicos y con voz; cifras propias
      confirmadas en 4 páginas distintas (392 páginas, 25 países, 16 misiones, 6 municipios).
- [x] ✅ NO hay espaciado uniforme sin jerarquía — **PASA con confianza razonable**. 8
      valores de padding distintos en `global.css`; grids con proporciones asimétricas
      verificadas (`1.08fr 1fr`, `1.2fr 1fr 1fr 0.8fr`), no la rejilla 1fr/1fr/1fr por defecto.
- [x] ✅ NO hay stock photography de gente sonriendo en oficinas — **PASA, cerrado
      2026-08-11.** `AI-cangrejo-fogon` salió de todo el sitio: metadatos de compartir,
      plantilla de páginas nuevas, JSON-LD (`restaurante.jpg`, decisión del cliente) y ahora
      también el **fondo del hero de la home** (`reyguerrero.jpg`, foto real del chef —
      segunda decisión del cliente). `grep` sitewide confirma cero referencias restantes al
      archivo. Detalle del recorte elegido y su límite honesto en `DESIGN.md`.
- [x] ✅ SÍ hay asimetría, textura o imperfección intencional — **PASA**. Ver grids
      arriba + el patrón `reveal` (scroll) con curvas de motion custom, no defaults.
- [ ] ✅ NO se usan emojis como iconografía — **NO PASA, con alcance medido**. **12
      instancias** de emoji como icono funcional (`🏆` en `.diplo-award-icon`, patrón
      repetido en páginas de diplomacia). Y **9 de las 16 páginas de diplomacia tienen
      emoji de bandera dentro del `<title>` y `og:title`** (ej. `🇨🇱 Chile — ...`) mientras
      las otras 7 no lo tienen — **inconsistente, no solo "presente"**: la mitad de las
      páginas del mismo cluster se ven distintas en una SERP o al compartirse. Las banderas
      *decorativas* en el body sí llevan `aria-hidden="true"` correctamente — el problema
      es específicamente su presencia en metadatos/título y como ícono de premio.
      > No corregido — decidir si se quita de los 9 títulos (por consistencia) o se añade
      > a los 7 que faltan (por intención) es una decisión de marca, no un bug a parchear
      > a ciegas.
- [x] ✅ NO todo el sitio se lee en el mismo tono plano — **PASA, y es la variación
      correcta**: registro poético en páginas narrativas, plano y funcional en legales.
      Verificado comparando `/menu/` (descriptivo) vs `/terminos-reservas/` (normativo).

### ✅ Antídotos — mínimo 3 exigidos, **5 identificados con evidencia**

- [x] **1. Elemento firma** — detalle visual que solo esta marca tiene y se repite
  > `.page-hero-title em { font-style: italic; color: var(--color-accent-gold) }` —
  > sistematizado en `global.css`, no ad-hoc. Una palabra por titular en cursiva dorada,
  > confirmado en 4 páginas con 4–9 usos cada una.
- [x] **2. Contenido irreproducible** — fotos reales, cifras propias, nombres, fechas, historia concreta
  > Nidia, Esperanza, Isabel (cocineras nombradas, no genéricas) · 392 páginas · 25 países ·
  > 16 misiones diplomáticas · el evento de Pekín con People's Daily, fecha y fuente
  > verificables.
- [x] **3. Asimetría / ruptura de grid intencional** en sección clave
  > Grids con proporciones no-uniformes confirmadas en múltiples secciones de la home (ver
  > checklist de rechazo arriba).
- [x] **4. Microinteracciones con personalidad de marca** (no el fade de 300ms por defecto)
  > Patrón `reveal` (`IntersectionObserver` + fade/translate) en 31/37 páginas, con curvas
  > `cubic-bezier(.22,1,.36,1)` propias — no `ease`/`linear` de librería.
- [x] **5. Voz con opinión** — una posición que un competidor no firmaría
  > *"Su libro es un acto político disfrazado de recetario"* — está en el sitio, no
  > inventado para este informe.

### 🧪 TEST DEL LOGO

> *"Si le quito el logo, ¿podría ser de cualquier otra empresa del sector?"*

- [ ] Test ejecutado · Resultado: **pendiente de evaluador humano independiente**
  > Quién lo evaluó: — · Fecha: —
  > **No lo ejecuté yo mismo como sustituto válido**: el test pide a alguien que NO haya
  > visto la marca, para simular reconocimiento real — un agente que acaba de auditar todo
  > el sitio no puede simular esa ingenuidad. Mi lectura informada (no el test formal): con
  > los 5 antídotos arriba, especialmente el elemento firma tipográfico y las cifras/nombres
  > propios, es improbable que pase por un competidor genérico — pero eso es una opinión,
  > no el resultado del test. **Pendiente de un evaluador real.**

---

## 1.7 · DESIGN.md y UX.md

> **Por qué:** NN/g (*UX-Context Design*, 24 jul 2026) — cuando la IA genera la interfaz, el
> trabajo de UX se desplaza a curar el contexto que la IA consume. **Sin ese contexto, el modelo
> devuelve el promedio de sus datos de entrenamiento** — que es literalmente la definición del
> problema de "web genérica hecha por IA".

- [x] `DESIGN.md` completo — spec Google Labs, secciones en orden fijo, campos `name` y `colors.primary`
  > ⚠️ El spec está en **alpha**. Se entrega como valor añadido, **no como cláusula contractual**.
  > Confirmado también por `node scripts/gates.mjs 1` (chequeo independiente, no autoevaluación):
  > `✅ DESIGN.md completo`.
- [x] `UX.md` completo — modelo de usuario, estándares de interacción, glosario de dominio
  > Escrito 2026-08-11 con datos reales de Fase 0 (`00-intel.md`, `baseline-citacion.md`) y
  > auditoría del código real — sin research nuevo con usuarios. "Completo" no significa "sin
  > bloqueos": el modelo de usuario (cargo/edad/expertise) queda explícitamente marcado ⛔
  > pendiente de datos reales en vez de inventado. Confirmado por `gates.mjs`: `✅ UX.md completo`.
- [x] Ambos commiteados y referenciados desde `CLAUDE.md`
  > Ya listados en la tabla "Mapa de archivos" de `CLAUDE.md` desde el retrofit inicial. El
  > commit que incluye esta misma edición de `01-uxui.md` es el que los commitea — cierto en
  > el momento en que este archivo llega al repo, no antes.

### Nota de vocabulario comercial

> NN/g (n=604, abr 2026): el 47,8% de los profesionales llama "UX" a este trabajo; solo el 12%
> dice "product". **Pero entre product managers el uso de "product" sube al 38%.**
> Ajustar el vocabulario de la propuesta al cargo de quien firma. Seguir vendiendo "UX".

- [ ] Cargo del firmante identificado → vocabulario ajustado
  > ⚠️ No aplica del mismo modo en esta etapa: este ítem asume una **propuesta comercial
  > nueva** donde calibrar "UX" vs. "product" según el cargo de quien firma importa para
  > cerrar la venta. Aquí el proyecto ya está en ejecución directa con Juan (punto de
  > contacto confirmado durante toda esta fase); no se conoce ni se necesita un "cargo de
  > firmante" formal para este documento. Se usa "UX" por defecto (mayoría NN/g, 47,8%) en
  > todo el protocolo. No se inventa un cargo para poder marcar la casilla.

---

## ✅ CIERRE DE FASE 1

- [ ] `npm run gate:1` → exit 0
  > ⛔ **No se pasa — verificado, no asumido.** Estado real 2026-08-11 (última verificación):
  > **29/43 ítems completos, 14 pendientes** (subió de 0/45 al empezar esta sesión; el total
  > bajó a 43 porque se retiraron 3 ítems de e-commerce que no aplican a este sitio, ver § 1.4).
  > Recorrido real del número en esta sesión: 0 → 29 (auditoría inicial) → 28 (bajé "NO stock
  > photography" a propósito al notar que la imagen de IA seguía en el hero) → **29** (subió
  > de nuevo al resolver el hero con la foto real del chef, decisión del cliente). Un gate que
  > baja porque un ítem estaba mal marcado, y luego sube por trabajo real, vale más que uno
  > que solo sube por inercia.
  > `DESIGN.md` y `UX.md` pasan su chequeo independiente. Cero placeholders sin rellenar.
  > De los 15 pendientes, ninguno quedó así por falta de trabajo — cada uno requiere una de
  > tres cosas que no están disponibles hoy: **(a) decisión de marca/negocio del cliente**
  > (7 decisiones rápidas + 4 que necesitan su palabra, no solo su aprobación — listadas con
  > contexto completo en `.protocolo/INSTRUCCIONES-CLIENTE.md` § D.1–D.2), **(b) usuarios o
  > evaluadores humanos reales** (test de usabilidad NN/g, test del logo — § D.3.1–D.3.2), o
  > **(c) datos que el cliente aún no ha compartido** (export de GSC para el journey real,
  > Tripadvisor sin reclamar — § D.3.3–D.3.4, ya pedidos también en § C).
- [ ] Gate firmado en `gates.md`
  > No se firma — el exit code manda (regla #5 de `CLAUDE.md`), no el volumen de trabajo hecho.
- [x] Fase activa actualizada en `CLAUDE.md`

---

> **Nota de cierre:** "Fase 1 completa" aquí significa auditada con evidencia real contra el
> sitio en producción, con los bugs técnicos de cero-impacto-visual corregidos directamente
> (foco del drawer móvil en ~33 páginas, tap-targets del footer en 35 páginas, contraste de
> la página nueva de arroz putiao), y con cada decisión de marca/diseño/producto real dejada
> explícitamente para el cliente, con contexto claro y concreto, en vez de inventada —
> **no** 43/43 casillas marcadas, porque una parte de ese trabajo estructuralmente no lo
> puede cerrar un agente solo, sin importar cuánto se audite.
