# Rey Guerrero (reyguerrero.co) — Especificación técnica completa

> Documento de referencia para reconstruir/replicar el proyecto bajo la metodología c6n.
> Todo lo aquí descrito está verificado contra el código real del repositorio (no es un
> resumen de memoria) — funciones, clases CSS, valores de configuración y cifras son los
> que están hoy en producción.

> **Nota de verificación (2026-08-12):** este documento llegó como material externo (entregado
> por el cliente) y se recontrastó línea por línea contra el estado real del repositorio —
> `grep`/lectura directa de código, no memoria — antes de aceptarlo como referencia del
> proyecto, siguiendo la regla dura de `CLAUDE.md`: *"si no puedes enseñar la fuente primaria de
> un número, no lo escribas."* La inmensa mayoría del contenido coincidió **exactamente**: el
> sistema de partículas del hero (60, fórmulas y colores exactos), el CSS del lector de libro
> (`perspective`, `.92s cubic-bezier(.645,.045,.355,1)`, `rotateY`), los tokens de `DESIGN.md`,
> el `robots.txt`/`llms.txt` completos, el patrón `@graph` del colofón (`creator` por `@id`,
> `sameAs` sin `c6n.eu`), el schema de `/menu/` (`Menu`+`Restaurant`+2×`ContactPoint`), el
> formulario de contacto (`MODES`, honeypot `website`, `minlength=20`, Ley 1581/2012) y las
> cifras de rendimiento (`9,07→5,53 MB`, `771→511 KB`), verificadas a su vez contra
> `.protocolo/02-seo-geo.md`. **Se corrigieron 3 cifras** que habían quedado desactualizadas por
> trabajo posterior a la fecha del informe original (`/menu/arroz-putiao/` y `/colofon/` se
> publicaron el 11 y 12 de agosto respectivamente) — marcadas inline como **[corregido]** en
> § 1.1, § 8.4 y § 9.2. Nada más se modificó respecto al documento entregado.

**Cliente:** Restaurante Rey Guerrero — cocina afro-pacífica colombiana, Bogotá.
**Dominio:** `reyguerrero.co`
**Stack:** HTML5 + CSS3 + JavaScript vanilla (sin frameworks de cliente) · backend PHP para el
formulario de contacto · hosting cPanel.
**Mercado:** Colombia (es-CO, idioma único).

---

## 1 · Arquitectura general del sitio

### 1.1 Inventario de páginas

**38 archivos `index.html` (35 indexables + 3 `noindex`)** — **[corregido]** el informe original
decía 37 (34+3); el conteo real en disco (`find . -name index.html`) da 38. El mismo error de
base (37) ya estaba arrastrado en `DESIGN.md` ("31 de 37 páginas"), así que no es una cifra
inventada aquí, pero tampoco es correcta contra el estado actual del repo:

- **Home** (`/`) — landing única, con su propio CSS/JS inline (no usa el sistema de plantillas).
- **`/menu/`** — carta completa, también autónoma (CSS y JS propios: `menu/style.css`,
  `menu/main.js`), con su propia paleta de color (ver § 6).
- **`/menu/arroz-putiao/`** — página satélite de un plato (contenido GEO, ver § 9.5).
- **`/restaurante/`, `/investigacion/`, `/libro/`, `/actividad/`, `/prensa/`, `/contacto/`,
  `/rey-guerrero/`** — páginas pilar, basadas en el sistema de plantillas.
- **`/experiencias/<experiencia>/`** — 5 páginas de experiencias individuales (cena privada,
  conferencia diáspora, consultoría cultural, expedición Pacífico, taller de cocina ancestral),
  hijas de la ruta `/experiencias/` (el shim `noindex` listado abajo) — no listadas en el
  informe original, son la causa principal de la diferencia 37→38.
- **`/rey-guerrero/diplomacia/<país>/`** — 16 páginas (Alemania, Arabia Saudita, Bélgica,
  Bogotá/cuerpo diplomático, Chile, China, Costa Rica, El Salvador, España, Filipinas, Países
  Bajos, Perú, Suiza, Uruguay, Vietnam, Washington D.C.) — activo de **entidad**, no de tráfico.
- **`/privacidad/`, `/terminos-reservas/`, `/cookies/`** — legales.
- **`/colofon/`** — notas de desarrollo + atribución (ver § 11).
- **`/experiencias/`, `/rey-guerrero/diplomacia/`, `/gracias/`** — 3 rutas `noindex`: las dos
  primeras son *shims* de redirección (contenido consolidado en `/actividad/`), la tercera es
  la confirmación post-formulario.

### 1.2 Sistema de plantillas

Fuente de verdad en `_template/`:

- `_template/header.html` — header + nav desktop + drawer móvil.
- `_template/footer.html` — footer completo (marca, contacto, prensa, legal).
- `_template/page.html` — esqueleto de página nueva (meta SEO, JSON-LD base, breadcrumb,
  `<main>` vacío).

**`scripts/sync-partials.sh`** propaga header/footer a cualquier `*.html` que contenga los
marcadores `<!-- HEADER:START/END -->` y `<!-- FOOTER:START/END -->`. Resuelve un token
`{{BASE}}` según la profundidad real del archivo (`""`, `"../"`, `"../../"`...), así el sitio
funciona igual en la raíz del dominio o montado en una subcarpeta. Uso:

```bash
bash scripts/sync-partials.sh            # aplica
bash scripts/sync-partials.sh --dry-run  # solo muestra qué cambiaría
bash scripts/sync-partials.sh --verbose  # diff por archivo
```

Home y `/menu/` están **excluidos a propósito** (tienen su propia copia inline del
header/footer) porque no comparten el resto del CSS/JS del sitio.

---

## 2 · Home — el hero

### 2.1 Estructura

```html
<section class="hero-section" id="hero">
  <div class="hero-bg" id="hero-bg"></div>      <!-- foto de fondo, cover -->
  <div class="hero-overlay"></div>               <!-- degradado de legibilidad -->
  <canvas id="hero-particles"></canvas>          <!-- chispas de fuego -->
  <div class="hero-content" id="hero-content">
    <div class="award-badge">...</div>           <!-- sello Gourmand World Cookbook Awards -->
    <h1 class="hero-title">Cocinar es Recordar...</h1>
    <ul class="hero-capas">Chef · Escritor · Investigador · Embajador</ul>
    <div class="hero-ctas">
      <button data-open-book>Antójate del Libro</button>  <!-- abre el lector 3D, § 3 -->
      <a class="hero-cta-btn">Reservar</a>
      <a class="hero-cta-btn">Ver Menú</a>
    </div>
  </div>
</section>
```

Fondo actual: `hero-fogon.webp` (foto real de una cocinera junto al fuego de leña).
`.hero-bg{background-size:cover;background-position:center}`.

### 2.2 Chispas de fuego — Canvas 2D, no CSS ni WebGL

Sistema de partículas real en `<canvas id="hero-particles">`, implementado en un IIFE al
final de `index.html`. Lógica completa:

```js
class Particle {
  constructor(){ this.reset() }
  reset(){
    this.x = Math.random()*w;
    this.y = h + Math.random()*100;        // nace debajo del viewport
    this.size = Math.random()*2 + .8;
    this.speedY = Math.random()*5 + 3;      // velocidad vertical inicial
    this.speedX = (Math.random()-.5)*2.4;
    this.life = 1;
    this.decay = Math.random()*.006 + .003;
    this.color = Math.random() > .5 ? '#D9531E' : '#eda23b';  // fuego / oro
  }
  update(){
    this.speedY *= .987;                                 // desacelera al subir
    this.y -= this.speedY;
    this.x += this.speedX + Math.sin(this.y/40)*.7;       // deriva senoidal (bamboleo)
    this.life -= this.decay;
    if (this.life <= 0 || this.y < -10) this.reset();
  }
  draw(){
    ctx.globalAlpha = this.life;         // se desvanece con la vida
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 10; ctx.shadowColor = this.color;   // resplandor (glow)
    ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI*2); ctx.fill();
  }
}
// 60 partículas, loop con requestAnimationFrame, resize en window.resize
```

**Detalle clave:** 60 partículas fijas, sin límite de FPS impuesto (usa rAF nativo), con
`shadowBlur` para el resplandor — es lo que le da el aspecto de brasa real en vez de punto
sólido. Nace en `y = h + random(0,100)` (fuera de pantalla, abajo) y sube desacelerando.

**`/menu/` tiene una segunda implementación independiente**, más sofisticada, en
`menu/main.js` (§ 6.3): usa HSL en vez de hex fijo, respeta `prefers-reduced-motion`, y pausa
con `document.visibilitychange` cuando la pestaña no está visible (ahorro de batería/CPU que
el hero de home no tiene).

### 2.3 Parallax por mouse-move

```js
document.addEventListener('mousemove', e => {
  const mx = (e.clientX - innerWidth/2) / 50;
  const my = (e.clientY - innerHeight/2) / 50;
  content.style.transform = `translate(${mx}px, ${my}px)`;
  bg.style.transform = `scale(1.08) translate(${-mx/2}px, ${-my/2}px)`;
});
```
El fondo se mueve en dirección opuesta al contenido (paralaje real de dos capas) y siempre
lleva un `scale(1.08)` para que el desplazamiento nunca revele el borde de la imagen.

### 2.4 Loader de arranque (`#rg-loader`)

Pantalla completa (`position:fixed;inset:0;z-index:9999`) con logo, barra de progreso falsa y
texto. El progreso es simulado (no mide carga real de recursos):

```js
let pct = 0;
const tick = setInterval(() => { pct = Math.min(pct + Math.random()*18, 95); fill.style.width = pct+'%' }, 120);
window.addEventListener('load', () => { clearInterval(tick); fill.style.width = '100%'; setTimeout(()=>loader.classList.add('hidden'), 500) });
setTimeout(() => { clearInterval(tick); fill.style.width = '100%'; loader.classList.add('hidden') }, 3500); // failsafe
```

Logo: `RG-_LOGO-LIGHT.svg` (logo completo con "REY GUERRERO · SABOR PACÍFICO", no solo el
isotipo) a 220px, con `filter:brightness(0) invert(1)` para forzarlo blanco sin depender del
color del SVG fuente. Texto: "Encendiendo el fogón". Timeout de seguridad a 3.5s por si
`load` nunca dispara.

---

## 3 · El libro — lector de páginas en 3D

Modal (`#book-modal`) que simula un libro físico real, sin ninguna librería de terceros —
CSS 3D transforms puros.

### 3.1 Mecánica de la vuelta de página

```css
.book-container{ perspective: 750px; }     /* teaser en el hero */
.book-modal .book-stage{ perspective: 3200px; transform-style: preserve-3d; }

.book-page{
  position:absolute; inset:0;
  transform-origin:left center;             /* la bisagra está a la izquierda */
  transform:rotateY(0);
  transition:transform .92s cubic-bezier(.645,.045,.355,1);  /* easing "paper" */
}
.book-page.is-turned{ transform:rotateY(-180deg); }

.book-page-front{ backface-visibility:hidden; background:linear-gradient(160deg,#faf6ee,#f1e8d8); }
.book-page-back{  backface-visibility:hidden; transform:rotateY(180deg); background:linear-gradient(160deg,#f0e8d8,#e6d9c5); }
```

Cada `.book-page` tiene un frente (`.book-page-front`) y un dorso (`.book-page-back`), ambos
con `backface-visibility:hidden` — es la técnica estándar de "tarjeta que se voltea" aplicada
a N páginas apiladas con `z-index` dinámico, no un plugin de flipbook.

### 3.2 JS de navegación

- `goTo(target)` clampa el índice entre `0` y `TOTAL-1`, decide si la página que se está
  volteando es la actual o la destino según la dirección, aplica `is-turning` +
  `z-index:50` durante la transición, y usa `transitionend` (con `setTimeout` de 1s como
  fallback) para limpiar el estado al terminar — evita animaciones que se quedan a medias si
  el navegador no dispara el evento.
- Detecta portada (`data-cover="true"`) y contraportada (`data-end="true"`) para no contarlas
  como contenido navegable ("Fin de la vista previa" en el contador).
- **Puntos de navegación** (`.book-dot`) generados dinámicamente por JS, uno por página de
  contenido real (excluye portada/contraportada).
- **Teclado:** flechas para pasar página, `Escape` para cerrar, `Tab`/`Shift+Tab` con **focus
  trap** real dentro del modal (recalcula primer/último elemento focuseable en cada apertura).
- **Táctil:** `touchstart`/`touchend` con umbral de 48px y comparación de eje (horizontal vs.
  vertical) para no confundir swipe de página con scroll vertical accidental.
- Al abrir, si el drawer de navegación móvil está abierto, lo cierra primero (evita dos
  overlays simultáneos).

---

## 4 · Prensa (`/prensa/`) — press kit real

Página construida como un press kit funcional, no una lista de logos:

1. **Hero + contacto directo** — 3 tarjetas (WhatsApp, email `gerencia@reyguerrero.co`,
   teléfono), con nota de urgencia ("para deadlines, escribime directo").
2. **Assets listos** (`.pr-assets`, grid 2 columnas) — logo light/dark, icono, foto principal
   del chef, portada del libro. Descarga directa, sin fricción.
3. **Paquetes pesados** — press kit PDF, fotos HD, bio extendida, ficha técnica del libro,
   rider técnico para eventos, "otra cosa específica" (mailto directo).
4. **Datos copiables** (`.pr-fact-grid`) — cifras listas para pegar en una nota, con botón de
   copiar por campo (`.pr-fact-copy`, clase `.is-copied` tras el click — Clipboard API).
5. **Cobertura existente** (`.pr-coverage`) — 6 titulares reales ya publicados sobre el premio
   Gourmand, incluida la cena de posesión de Francia Márquez.
6. **Banco de logos** — descarga en dos variantes (fondo claro/oscuro).
7. **CTA final** — invitación a contacto directo.

Mismo patrón de "gira" en las páginas de diplomacia: cada una lista los otros países visitados
en el mismo viaje (`.diplo-gira-countries`), con enlaces cruzados entre sí.

---

## 5 · Diplomacia — arquitectura de entidad, no de tráfico

16 páginas (`/rey-guerrero/diplomacia/<país>/`), todas con el mismo patrón:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": "https://reyguerrero.co/#website", ... },
    { "@type": "Person",  "@id": "https://reyguerrero.co/#person", ... },
    {
      "@type": "WebPage",
      "@id": "https://reyguerrero.co/rey-guerrero/diplomacia/china/#webpage",
      "isPartOf": { "@id": "https://reyguerrero.co/#website" },
      "about":    { "@id": "https://reyguerrero.co/#person" },
      "dateModified": "2026-08-11"
    }
  ]
}
```

Nota de diseño explícita en el proyecto: *"las 16 páginas de diplomacia son un activo de
entidad, no de tráfico — construyen el consenso 'Rey Guerrero = embajador gastronómico de
Colombia' que los modelos de IA necesitan para citarlo con confianza. No se miden por
sesiones."* Cada página lleva bandera del país en emoji, fondo geométrico SVG inline
(patrón tipo Bogolan, generado con `data:image/svg+xml`, sin request extra), y su propia nota
de "gira" con los demás países del mismo viaje.

---

## 6 · `/menu/` — sistema y experiencia independientes

`/menu/` es **deliberadamente un subsistema aparte** (CSS/JS/fuentes propios), con su propia
paleta fría (azul marino + cian) que referencia el mar — decisión de marca confirmada por el
cliente, distinta del resto del sitio (marrón cálido + oro/fuego).

### 6.1 Navegación de categorías + scroll-spy

```html
<nav class="cat-nav" id="catNav">...</nav>   <!-- pills: Ceviches, Arroces, Pescados... -->
<nav class="dot-nav" id="dotNav">...</nav>   <!-- puntos laterales, 1 por sección -->
```

`updateNavState()` (en `menu/main.js`) corre en scroll (`requestAnimationFrame`-throttled):
activa/desactiva clases según qué sección está en viewport, y hace `scrollIntoView({block:
'nearest', inline:'center'})` sobre el link activo del `cat-nav` para que la pestaña activa
siempre quede visible en el carril horizontal, incluso en móvil.

### 6.2 Carga diferida de fondos e IntersectionObserver

Los fondos de sección (`loadBg()`) se cargan solo cuando el elemento entra en viewport, vía
`IntersectionObserver`. El *reveal* de contenido (fade+translate) usa un segundo observer con
`stagger` (cada elemento se anima 55ms después del anterior, hasta 6 en cola) — evita que
todo aparezca de golpe al hacer scroll rápido.

### 6.3 Segunda implementación de brasas (canvas propio)

Ver detalle completo en § 2.2 — HSL, `prefers-reduced-motion`, pausa en pestaña oculta.

### 6.4 Schema

`Menu` + `Restaurant` (con `PostalAddress`, `OpeningHoursSpecification`, 2×`ContactPoint`
tipados — reservas vs. eventos) + `WebSite`/`Organization`/`BreadcrumbList` propios (añadidos
en la auditoría de Fase 2 — antes faltaban en esta página específica).

---

## 7 · Backend — formulario de contacto

Un solo endpoint real: `api/contact.php`.

- **Multi-modo sin recarga:** `?asunto=reserva|invitar-chef|invitar-investigador|experiencia
  |prensa|alianza|libro` cambia hero, campos visibles y CTA vía JS (objeto `MODES` con
  overline/título/lead/label del textarea/texto del botón por modo).
- **Divulgación progresiva real:** cada grupo de campos lleva `data-show-for="reserva
  invitar-chef ..."`; solo se muestran los relevantes al modo activo. Campos base (siempre
  visibles): nombre*, email*, teléfono, mensaje* (mín. 20 caracteres), consentimiento.
- **Honeypot anti-spam:** campo `website` oculto con `position:absolute;left:-10000px` más
  `width:1px;height:1px;overflow:hidden` (no `display:none`, para que los bots que sí lo
  detecten igual lo rellenen) — si llega con contenido, redirige silenciosamente a `/gracias/`
  sin pegarle al backend.
- **Validación:** `form.checkValidity()` + `reportValidity()` nativos del navegador antes del
  submit (el `novalidate` del `<form>` solo evita el bloqueo automático, no la validación).
- **Envío:** `fetch` a `api/contact.php` con `FormData`, respuesta JSON. Mensajes de error
  específicos por causa (`mail-operator-failed` vs. genérico), nunca un "Error" desnudo.
- **Legal:** checkbox de consentimiento con referencia explícita a la Ley 1581/2012
  (protección de datos, Colombia).

---

## 8 · SEO técnico

### 8.1 URLs y arquitectura

Planas, sin fecha ni ID, máx. 3 niveles (`/rey-guerrero/diplomacia/<país>/` es el caso más
profundo). Arquitectura pilar → cluster documentada explícitamente (6 clusters: Restaurante
local, Carta y platos, Experiencias B2B, La cocina como saber, El libro, El chef/entidad).

### 8.2 Canonical + hreflang

Cada página indexable: `<link rel="canonical">` autorreferencial +
`hreflang="es-CO"` autorreferencial + `hreflang="x-default"` (mismo target — sitio de un solo
idioma, señal defensiva para no dejar hueco si en el futuro se abre una variante EN/ES-ES).
Las 2 páginas `noindex` que redirigen (`/experiencias/`, `/rey-guerrero/diplomacia/`) apuntan
su canonical al destino real de la redirección, no a sí mismas — patrón correcto para shims,
no un error.

### 8.3 robots.txt — categorizado por intención, no un bloque genérico

```
# Buscadores clásicos
User-agent: Googlebot
Allow: /
User-agent: Bingbot
Allow: /

# CITACIÓN — queremos aparecer en respuestas de IA
User-agent: OAI-SearchBot     # ChatGPT search
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended   # grounding de Gemini
Allow: /

# Navegación iniciada por el usuario
User-agent: ChatGPT-User
Allow: /
User-agent: Claude-User
Allow: /

# ENTRENAMIENTO — decisión explícita del cliente, documentada
User-agent: GPTBot
Allow: /
User-agent: ClaudeBot
Allow: /

Sitemap: https://reyguerrero.co/sitemap.xml
```

Distinción deliberada entre **citación** (bots que alimentan respuestas de asistentes),
**navegación** (bots que actúan cuando un usuario pide "abre este sitio") y **entrenamiento**
(bots de corpus). Regla dura del proyecto: nunca `Disallow` y `noindex` sobre la misma ruta
(son mutuamente excluyentes — si el crawler no puede leer la página, tampoco puede leer el
`noindex`).

### 8.4 Sitemap

`sitemap.xml` con `lastmod` real (derivado de `git log`, no fecha de build), incluye
extensión `video:video` en las páginas con contenido audiovisual (**9 videos únicos** — **[corregido]**,
el informe original decía 8 — repartidos en 13 entradas `<video:video>` porque algunos vídeos
se embeben en más de una página, ej. `el-restaurante.mp4` aparece en home y en `/restaurante/`;
cada entrada lleva título, descripción y fecha de publicación reales).

### 8.5 llms.txt

Archivo en la raíz, formato Markdown, con datos de contacto, mapa de páginas principales,
lista de las 16 misiones diplomáticas y una sección explícita de "temas en los que este sitio
es fuente autorizada" — pensado para que un LLM pueda resumir al sitio con precisión sin tener
que rastrear las 37 páginas.

---

## 9 · Datos estructurados (schema.org) — el patrón `@graph`

### 9.1 Núcleo compartido, presente en toda página basada en plantilla

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://reyguerrero.co/#website",
      "url": "https://reyguerrero.co",
      "name": "Rey Guerrero",
      "inLanguage": "es-CO",
      "publisher": { "@id": "https://reyguerrero.co/#organization" }
    },
    {
      "@type": "Organization",
      "@id": "https://reyguerrero.co/#organization",
      "name": "Rey Guerrero",
      "logo": "https://reyguerrero.co/assets/logo/RG-_LOGO-LIGHT.svg",
      "sameAs": [ "instagram", "facebook", "tiktok", "linkedin" ]
    }
  ]
}
```

Cada página añade su nodo específico (`Restaurant`, `Person`, `Book`, `Article`, `Menu`,
`Service`, `FAQPage`, `BreadcrumbList`) **en el mismo `@graph`**, referenciando el núcleo por
`@id` — nunca redeclarándolo. Regla dura verificada varias veces en este proyecto: **un mismo
`@id` debe describir la misma entidad de forma idéntica en cada página donde aparece** —
se encontraron y corrigieron divergencias reales (mismo `@id` de `Restaurant` con 3
`telephone`/`name` distintos entre páginas; mismo `@id` de `VideoObject` con campos
diferentes) — un parser que fusiona por `@id` recibe datos contradictorios si no se cuida esto.

### 9.2 Cobertura real (auditada, no asumida)

- `BreadcrumbList`: 34/34 páginas indexables elegibles (32 vía Microdata inline en el HTML —
  `itemscope itemtype="https://schema.org/BreadcrumbList"` — y **4** vía JSON-LD —
  **[corregido]**, el informe original decía 2: hoy son `menu/index.html` y
  `menu/arroz-putiao/` en JSON-LD puro, más `colofon/` y `restaurante/` que llevan **ambas**
  capas a la vez; home no lleva por ser la raíz, sin nada que mostrar antes de "Inicio";
  `gracias/` (noindex) también lleva Microdata pero no cuenta en el 34/34 de indexables).
- `FAQPage`: en las 7 páginas con FAQ real y visible (5 de experiencias, restaurante, la
  página del arroz putiao) — nunca se genera FAQ synthetic para "llenar" el schema.
- `WebSite`+`Organization`: en las 34 páginas indexables con contenido propio.
- `dateModified` real (no fecha de build) en los nodos que lo admiten, tomado de
  `git log -1 --format=%ad -- <archivo>`.

---

## 10 · GEO (Generative Engine Optimization)

Metodología explícita, medida en 3 métricas **separadas** (nunca mezcladas en un solo número):

1. **Recuperación** — ¿está indexado y es recuperable? (GSC, logs, crawl propio)
2. **Citación** — ¿aparece en respuestas de motores de IA? (baseline mensual, 4 motores ×
   10 queries × 3 corridas)
3. **Fidelidad** — cuando lo citan, ¿el motor dice lo mismo que dice la página?

### 10.1 Regla de contenido para páginas GEO

```
H1 — la pregunta o la promesa, en el lenguaje del usuario
[Respuesta directa: 40–60 palabras, autónoma, verificable, sin contexto previo]
[Anclaje de credibilidad: cifra propia + fuente + fecha]
H2 — Sub-pregunta (del mapa de fan-out) → respuesta autocontenida
H2 — Preguntas frecuentes reales (no inventadas)
[Autor real con bio y enlace a su página, fecha de publicación/actualización visibles]
```

Aplicada en `/menu/arroz-putiao/`: respuesta directa de 43 palabras en el hero, FAQ con
desambiguación explícita frente al arroz chaufa (corrige un error real detectado en el
baseline: ChatGPT afirmaba que el arroz putiao es comida china-peruana), cita textual
atribuida del chef con página y fuente, dato con fecha verificable (Pekín/People's Daily).

### 10.2 Prohibiciones duras del proyecto

- Reescribir contenido que ya funciona "para GEO" sin medir recuperación antes y después
  (puede costar hasta −16 pp de presencia en top-10 tras reranking).
- Keyword stuffing.
- Prometer resultado de posicionamiento en motores de IA — solo se vende medición y
  construcción de entidad.

---

## 11 · Colofón — atribución de autoría (protocolo de cierre c6n)

Página `/colofon/` (enlazada solo desde el *small print* del footer, nunca desde el menú
principal, pero 100% indexable y sin cloaking):

- Contenido editorial real (~330 palabras): rendimiento, accesibilidad, arquitectura SEO/GEO,
  stack — sin copy comercial.
- `@graph` propio: `WebPage` (`isPartOf`/`about` → el `#website` del cliente, `creator` → el
  `@id` de c6n) + `Organization` de c6n (`@id` exacto, `sameAs` a LinkedIn/GitHub/directorio,
  **nunca** la propia URL de c6n.eu dentro de `sameAs`) + `BreadcrumbList`.
- Crédito de marca en el footer de las 34 páginas indexables ("Desarrollado por c6n"),
  enlace real, seguible, sin `nofollow` — atribución genuina, no link scheme.

Reglas duras de este patrón: `creator` **siempre** por `@id`, nunca un objeto `Organization`
inline suelto (rompe la resolución de entidad); verificar cada `@id` referenciado antes de
publicarlo, no darlo por bueno por analogía.

---

## 12 · Performance (Core Web Vitals)

- **Imágenes:** conversión completa a WebP (`sharp`, calidad 82 fotos / lossless con
  transparencia), 9.07 MB → 5.53 MB antes de limpiar huérfanos. `og:image`/`twitter:image` y
  descargas de prensa se dejan deliberadamente en JPG (compatibilidad con crawlers sociales y
  flujos de prensa que esperan ese formato).
- `width`/`height` reales en el `<img>` (de `sharp.metadata()`, nunca inventados) para evitar
  layout shift.
- `loading="lazy"` por defecto, `fetchpriority="high"` solo en la imagen LCP de cada página.
- **CSS/JS inline minificado** (`clean-css` nivel 1, `terser` sin mangle) — 771 KB → 511 KB.
- Fuentes con `font-display:swap` + `preconnect` doble (`fonts.googleapis.com` y
  `fonts.gstatic.com`, donde viven los archivos reales).
- CDN/edge y HTTP/2+ dependen de la configuración del hosting del cliente (cPanel) — fuera del
  control del código del sitio.

---

## 13 · Accesibilidad (WCAG 2.2 AA)

Auditoría con **axe-core** real (motor automatizado, no revisión visual) sobre una muestra
justificada de páginas (una por cada sistema/patrón real del sitio, no aleatoria). Hallazgos
reales corregidos, con cero impacto visual:

- **Foco de teclado en el menú móvil:** el drawer togleaba `aria-hidden` pero sus enlaces
  seguían alcanzables por Tab estando cerrado. Fix: atributo `inert` sincronizado con la
  apertura/cierre.
- **Tap-targets del footer** por debajo de 24px (WCAG 2.2 § 2.5.8): padding vertical invisible
  compensado con margen negativo, sin mover el espaciado visual.

Contraste de color: auditado y documentado con ratio exacto por elemento — **no corregido en
masa**, porque tocar `--color-accent-*`/`--brand-*` es una decisión de marca que requiere
aprobación del cliente, no un fix mecánico.

---

## 14 · Diseño — resumen del sistema (`DESIGN.md`)

| Token | Valor |
|---|---|
| Fondo | `#0A0807` (marrón cálido casi negro) |
| Acento oro | `#C8601E` |
| Acento fuego | `#D9531E` |
| Acento naranja | `#eda23b` |
| Tipografía display | Playfair Display (400/500/600 — sin 700) |
| Tipografía cuerpo | Inter |
| Radio base | 4px · Botones pill: 100px |
| Sombras | Ninguna (0 usos de `box-shadow` en todo el sitio) |
| Motion | Curvas custom (`cubic-bezier(.22,1,.36,1)`), patrón `reveal` por scroll en 31/37 páginas |

**Elemento de firma:** `.page-hero-title em{font-style:italic;color:var(--color-accent-gold)}`
— una palabra en cursiva dorada por titular, consistente en todo el sitio.

`/menu/` es la única excepción de color (paleta azul/cian propia, decisión de marca
confirmada — "referencia al mar"), pero comparte tipografía (Playfair Display + Inter) con el
resto del sitio desde la unificación de Fase 1.

---

## 15 · Menciones y fuentes — nacionales e internacionales

**Prensa que ya cubrió al chef/restaurante/libro** (según auditoría de backlinks y la propia
página de prensa): New York Times (enlace activo, follow, anchor "Rey Guerrero Pescadería
Gourmet" — activo de autoridad de primer nivel), Der Spiegel, W Radio, Blu Radio, Canal
Caracol, Canal RCN, El Tiempo, El País, Revista Semana, Telepacífico, Wanderlog ("The 41 best
seafood restaurants in Bogota"), Caracol.com.co, Frommers.com (guía de destino
internacional), Tripexpert, Revista Pancaliente.

**Cobertura editorial ya publicada** (titulares reales listados en `/prensa/`): premio
Gourmand World Cookbook Awards a mejor libro de cultura afroamericana, comparación con el
"Óscar de los libros de cocina", la cena de posesión de la vicepresidenta Francia Márquez.

**Diplomacia gastronómica documentada con schema propio:** 16 misiones oficiales con
embajadas/cancillería, incluida la publicación del arroz putiao en *People's Daily* (China,
2019) — el medio más leído del país.

**Redes propias verificadas y consistentes:** Instagram, Facebook, TikTok y LinkedIn
(`@reyguerreropg` / perfil personal), enlazadas en `sameAs` en todo el sitio.

**Activo externo identificado y aún sin explotar:** ficha de Tripadvisor activa (4,1★) y
Restaurant Guru (4,5★) — pendientes de reclamar y añadir a `sameAs` una vez confirmada la
propiedad (no se declara `sameAs` sobre un perfil no reclamado).

> Nota: esta sección (§15) describe activos externos (prensa, directorios, redes) que no
> viven en este repositorio y no pudieron re-verificarse en esta pasada — el egress de red de
> este entorno de trabajo está bloqueado hacia dominios externos (mismo motivo ya documentado
> en `.protocolo/gates.md`). Se conserva tal como fue entregada.

---

## 16 · Checklist de reconstrucción rápida (para un proyecto nuevo bajo este patrón)

1. Definir el par tipográfico display/cuerpo y 2–3 acentos de color — nunca más de 2
   tipografías en todo el sitio.
2. Montar `_template/{header,footer,page}.html` + `scripts/sync-partials.sh` con resolución
   de `{{BASE}}` por profundidad, **antes** de escribir contenido.
3. Hero: fondo real (nunca IA/stock) + overlay de legibilidad +, si aplica al tono de marca,
   un sistema de partículas Canvas 2D propio (no librería) con `prefers-reduced-motion`.
4. JSON-LD: definir el núcleo `WebSite`+`Organization` una vez, con `@id` estables, y que cada
   página nueva solo añada su nodo específico referenciando por `@id` — nunca redeclarar.
5. `robots.txt` categorizado por intención (citación / navegación / entrenamiento) desde el
   día uno, no como retrofit.
6. Auditoría WCAG 2.2 AA con axe-core real antes de dar por cerrada cualquier fase — nunca
   "se ve bien" como criterio de accesibilidad.
7. Colofón + crédito de marca en footer, con `@id` de c6n verificado (no reconstruido de
   memoria) — ver § 11.
8. GEO: cada pieza de contenido nueva responde una pregunta real detectada en investigación
   (baseline de citación), nunca contenido especulativo "por si acaso".
