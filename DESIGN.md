---
name: "Rey Guerrero"
colors:
  primary: "#0A0807"
  accent: "#C8601E"
  neutral:
    bg: "#0A0807"
    fg: "#F5F1EB"
    muted: "rgba(245, 241, 235, 0.55)"
  semantic:
    success: "#0F9D58"
    warning: "#F4B400"
    error: "#DB4437"
typography:
  display:
    family: "Playfair Display"
    weight: 600
    scale: null
  body:
    family: "Inter"
    weight: 400
    size: 16
    lineHeight: 1.6
  mono:
    family: null
layout:
  spaceBase: 8
  scale: [20, 64, 80, 160]
  maxWidth: 1200
elevation:
  none: "none"
  raised: "none"
  overlay: "none"
shapes:
  radius: 4
  radiusPill: 100
motion:
  default: "320ms cubic-bezier(.22,1,.36,1)"
---

# DESIGN.md — Rey Guerrero

> ⚠️ **Estado del spec:** el formato `DESIGN.md` de Google Labs está en **alpha** y la sección
> Components sigue moviéndose. Este archivo se entrega como **valor añadido**, no como cláusula
> contractual. *(Fuente: NN/g, UX-Context Design, 24 jul 2026.)*

> **Nota de procedencia (2026-08-11):** este archivo **no inventa marca nueva**. Es la
> extracción y sistematización de lo que ya está construido en `assets/css/global.css`, en las
> páginas del sitio y en su copy real. Cada valor de este archivo es verificable con `grep`
> contra el repo. Donde el sitio no había decidido algo (p. ej. escala tipográfica modular
> fija), se deja en blanco en vez de inventarlo — ver § "Lo que este archivo NO decide" al final.

---

## Overview

Rey Guerrero no se presenta como restaurante — se presenta como **archivo vivo**. El sitio lo
dice de su propio libro: *"Su libro es un acto político disfrazado de recetario"* (home,
sección crítica). Esa misma lógica gobierna el diseño: cada pantalla es una superficie oscura,
casi de fogón apagado, sobre la que el color (oro, fuego) aparece dosificado y con intención —
nunca decorativo. La tipografía serif de los titulares no es "elegante" en el sentido genérico:
es la voz de alguien que cuenta una historia con nombre propio (Nidia, Esperanza, Isabel), no
la de una marca sin rostro.

**Arquetipo dominante:** El Guardián / El Sabio con fuego — no El Bufón ni El Seductor. La
autoridad no se afirma, se documenta (12 años de investigación, 6 municipios, un libro
premiado). El tono nunca vende; testifica.

**Promesa implícita del sitio (leída de su propio copy, no formulada antes):** *"Lo que comes
aquí tiene nombre, origen y una persona que lo sostuvo antes que tú."*

**Enemigo declarado** (el sitio lo nombra indirectamente, en `investigacion/` y en el
manifiesto): la cocina del Pacífico reducida a folclor decorativo o a "ingrediente exótico" sin
comunidad ni autoría detrás. La resistencia del propio nombre del libro es, literalmente,
resistencia a ese borrado.

---

## Colors

| Token | Valor | Uso |
|---|---|---|
| `--color-bg-dark` | `#0A0807` | Fondo base de casi toda página |
| `--color-bg-deeper` | `#050403` | Fondo de secciones que necesitan más contraste interno (header en scroll) |
| `--color-text-light` | `#F5F1EB` | Texto principal sobre fondo oscuro |
| `--color-text-muted` | `rgba(245,241,235,.55)` | Texto secundario |
| `--color-text-faint` | `rgba(245,241,235,.62)` | Overlines, numeración — **antes era 0.30 (~2.4:1) y no pasaba contraste; se subió a 0.62 (~6.9:1)**. Esto ya está documentado como fix de accesibilidad en el propio CSS |
| `--color-accent-fire` | `#D9531E` | Rojo-naranja de fuego. El acento "caliente" |
| `--color-accent-gold` | `#C8601E` | El acento principal — CTAs, la palabra enfatizada en cada H1 |
| `--color-accent-orange` | `#eda23b` | Acento terciario, más claro — detalles pequeños |
| `--color-glass` / `--color-glass-border` | `rgba(10,8,7,.40)` / `rgba(255,255,255,.08)` | Superficies "vidrio esmerilado" (header) |

**No hay paleta clara/light mode.** El sitio es monocromático oscuro por diseño — es el fogón,
no la sobremesa. No se introduce un modo claro sin que sea una decisión de marca explícita.

**Regla de uso verificada en el código:** el acento oro (`--color-accent-gold`) se reserva casi
exclusivamente para **una palabra por titular** (ver § Typography) y para CTAs primarios. No se
usa como color de fondo de secciones grandes — eso rompería la jerarquía que hoy existe.

---

## Typography

- **Display / titulares:** `Playfair Display` (serif). Es la única fuente con peso emocional —
  se usa en H1, H2 y en las citas del chef.
- **Cuerpo / UI:** `Inter` (sans). Todo lo funcional: nav, botones, párrafos largos, formularios.
  > ✅ **Sin excepciones desde 2026-08-11.** `/menu/` cargaba `Montserrat` + `Rancho` +
  > Playfair Display (tres familias, no dos); se unificó a Playfair Display + Inter por
  > decisión del cliente. **Dos familias en todo el sitio, sin excepción.** Ver § Hallazgo
  > mayor abajo — la paleta de color de `/menu/` sí sigue siendo propia, a propósito.
- **Pesos verificados en `global.css`:** 400, 500, 600. **No hay 700** en el sistema
  compartido — el peso máximo es 600, lo que da un titular con presencia pero sin gritar.
- **Escala fluida, no modular fija:** los tamaños de H1/H2/H3 usan `clamp()`, no una razón
  matemática fija (1.25, 1.333, etc.):
  - H1: `clamp(2.8rem, 9vw, 6.5rem)`
  - H2: `clamp(2.5rem, 5vw, 4.5rem)`
  - H3: `clamp(1.2rem, 2.5vw, 1.8rem)`

  Esto es una decisión válida (responsive-first) pero es distinta a la "escala modular" que
  pide el spec. Se documenta tal cual es, no se fuerza un `scale` que no existe.

**Regla verificada — el elemento firma tipográfico:**
```css
.page-hero-title em { font-style: italic; color: var(--color-accent-gold); }
```
Una palabra por titular, en cursiva y en oro. Confirmado en 4 páginas distintas con 4–9 usos
cada una (home, `/rey-guerrero/`, `/restaurante/`, `/libro/`). **No es un accidente de copy: es
una regla sistematizada en el CSS compartido.**

---

## Layout

| Token | Valor |
|---|---|
| `--section-padding` | `clamp(80px, 12vw, 160px)` — el "respiro" entre secciones grandes |
| `--container-max-width` | `1200px` |
| `--content-max-width` | `720px` — ancho de lectura para texto corrido (prosa) |
| `--page-pad` | `clamp(20px, 5vw, 64px)` — margen lateral en páginas internas |

**Grids verificados como asimétricos**, no la rejilla uniforme de 3 columnas iguales que delata
una web genérica: `1.08fr 1fr`, `1.15fr 1fr`, `1.2fr 1fr 1fr 0.8fr`. La proporción varía por
sección — es intencional, no automatizado por defecto de framework.

---

## Elevation

**No hay sistema de sombras.** `grep -c box-shadow assets/css/global.css` devuelve 0. El sitio
es deliberadamente plano — la profundidad la da el contraste tonal (fondo oscuro / texto claro
/ overlay de imagen), no `box-shadow`. Cualquier componente nuevo debe seguir esta regla: **no
añadir sombras** salvo que se decida romper el patrón a propósito.

---

## Shapes

- **Radio base: 4px.** Es el valor más frecuente en el CSS compartido (5 usos), con variantes
  puntuales de 2px, 3px y 6px según el componente.
- **Botones tipo píldora: `border-radius: 100px`** — usado en CTAs y badges (confirmado en
  `.dish-btn` de la página de arroz putiao, siguiendo el patrón ya presente en el resto del
  sitio).
- Nada de esquinas muy redondeadas en tarjetas/paneles grandes — el radio se reserva para
  botones y etiquetas pequeñas.

---

## Motion

| Token | Valor | Uso |
|---|---|---|
| `--transition-smooth` | `all 0.6s cubic-bezier(0.16, 1, 0.3, 1)` | Transiciones grandes (header al hacer scroll) |
| `--ease-out` | `cubic-bezier(.22, 1, .36, 1)` | Curva por defecto para microinteracciones |
| `--t-fast` | `180ms` | Hover, estados pequeños |
| `--t-base` | `320ms` | Transiciones estándar |

**Ninguna es la curva por defecto de una librería** (`ease`, `ease-in-out`, `300ms linear`) —
son curvas custom con overshoot leve (`cubic-bezier(.22,1,.36,1)`), lo que da una sensación más
"orgánica" que el fade genérico. Esto cuenta como uno de los antídotos anti-IA
(§1.6 del protocolo, antídoto #4).

**Patrón de scroll-reveal:** presente en 31 de 37 páginas (`IntersectionObserver` +
`transform: translateY(...); opacity: 0` → visible al entrar en viewport). Es el mecanismo que
hace que el contenido "aparezca" al hacer scroll en vez de estar todo cargado de golpe.

---

## Components

> Sección en movimiento en el spec de Google Labs — se mantiene simple a propósito.

- **Botón primario:** píldora (`border-radius: 100px`), fondo `--color-accent-gold`, hover a
  `--color-accent-fire`.
- **Botón secundario / ghost:** borde `--color-glass-border`, fondo transparente, hover con
  borde `--color-accent-gold`.
- **FAQ (`<details>`):** patrón nativo HTML, sin JS de librería. Ver `experiencias.css` para la
  implementación de referencia (`.exp-faq-item`).
- **Header:** fijo, con `backdrop-filter: blur(20px)` y comportamiento de auto-ocultado al
  hacer scroll hacia abajo (`.nav-hidden`), reaparece al subir.

---

## Do's and Don'ts

**DO**
- Reservar `--color-accent-gold` para una sola palabra por titular y para CTAs — no para
  bloques grandes.
- Usar cifras y nombres propios en vez de superlativos ("12 años de investigación en 6
  municipios", no "amplia experiencia").
- Mantener la asimetría de los grids existentes al añadir secciones nuevas.
- Aplicar el patrón `reveal` (scroll-based) a contenido nuevo de página larga, para
  consistencia de ritmo con el resto del sitio.

**DON'T**
- NUNCA gradientes multicolor. Los que existen son de un solo eje tonal (oro→fuego, o negro de
  legibilidad sobre foto) — nunca arcoíris ni violeta/azul.
- NUNCA hero centrado — el patrón dominante del sitio es alineación a la izquierda con
  jerarquía tipográfica, no bloques centrados simétricos.
- NUNCA más de 2 familias tipográficas (Playfair Display + Inter). No introducir una tercera
  sin actualizar este archivo.
- NUNCA stock photography. **Y — hallazgo de esta auditoría — tampoco fotografía generada por
  IA.** Ver § ⚠️ Hallazgo abajo: hay una excepción activa que hay que resolver.
- NUNCA emojis como iconografía funcional (sí se usan banderas como identificador de país en
  páginas de diplomacia, con matices — ver hallazgo abajo).
- NUNCA `box-shadow` para dar profundidad — el sitio no tiene sistema de elevación.

**ELEMENTO FIRMA**
- La palabra enfatizada en oro cursivo dentro de cada H1/H2 principal (`.page-hero-title em`).
  Es el detalle que, quitado el logo, sigue identificando una página como de Rey Guerrero.

---

## 🟡 Hallazgo mayor — `/menu/` corría un sistema paralelo · **resuelto a medias por decisión del cliente (2026-08-11)**

**Cómo estaba:** no era una variación de tono, eran una paleta **y** una tipografía distintas,
verificado en `menu/style.css` (el sitio no usa un solo `global.css`+CSS de página: `/menu/`
tiene su propio archivo de tokens):

| | Resto del sitio (`global.css`) | `/menu/` — antes | `/menu/` — ahora |
|---|---|---|---|
| Fondo base | `#0A0807` marrón cálido | `#07111a` azul marino | `#07111a` ✅ **se conserva** |
| Fondo profundo | `#050403` | `#050a0d` | `#050a0d` ✅ **se conserva** |
| Acento principal | `#C8601E` oro/fuego | `#2abecc` cian | `#2abecc` ✅ **se conserva** |
| Tipografía display | Playfair Display | **Rancho** (script) | **Playfair Display** ✅ unificada |
| Tipografía de cuerpo | Inter | **Montserrat** | **Inter** ✅ unificada |

**Decisión del cliente (Juan, 2026-08-11), aplicada:** *"conserva los colores pues hace
referencia al mar, pero unifica tipografías con las que usamos en el resto del sitio web."*
El azul/cian **sí era intencional** — responde la pregunta abierta que dejaba esta auditoría:
es una decisión de marca (la carta es el mar), no deuda de build.

**Qué se cambió exactamente:** en `menu/style.css`, `'Rancho', cursive` → `'Playfair Display',
serif` (22 reglas: `h1,h2`, `.hero-title`, `.sec-title`, `.sec-num`, `.group-title`,
`.drink-cat-title`, `.viches-title`, `.vp-name`, `.vf-title`, `.servicios-title`, `.srv-name`,
`.galeria-title`, `.footer-section-title`, y los `h4` del footer) y `'Montserrat', sans-serif`
→ `'Inter', sans-serif` (7 reglas). El `<link>` de Google Fonts de `menu/index.html` pasó a
pedir el mismo par que el resto del sitio. **Ni un solo valor de color tocado** — verificado
con `grep`: cero hexadecimales modificados.

**Verificado, no asumido:** render con Chromium y las webfonts reales cargadas (Playfair
Display + Inter confirmadas activas vía `document.fonts`), y **axe-core repetido sobre `/menu/`
tras el cambio: 44 contraste + 16 target-size — exactamente el mismo resultado que antes.**
El cambio tipográfico no introdujo ni eliminó ninguna violación, que es justo lo que debía
pasar en un cambio que solo toca la familia tipográfica. Pesos y tamaños se dejaron como
estaban (`font-weight: 400` en display), para no meter una segunda decisión de diseño dentro
de la primera.

**Lo que sigue abierto:** los 44 fallos de contraste **siguen ahí** y siguen siendo de la
paleta azul de `/menu/` — los grises azulados (`#546878`, `#3c4c58`, `#40515d` sobre
`#050a0d`/`#0c1b26`) fallan AA de forma sistemática porque nunca pasaron por la revisión de
contraste que sí tuvo `global.css` (el propio código de `global.css` documenta el ajuste de
`--color-text-faint` de 0.30 a 0.62 de opacidad *por accesibilidad*; `/menu/` no tuvo ese
trabajo). Conservar el azul **no** obliga a conservar esos grises: se pueden aclarar dentro de
la misma familia azul hasta pasar AA sin perder la referencia al mar. **Pendiente de
decisión** — ver `INSTRUCCIONES-CLIENTE.md` § D.2.4.

`experiencias.css` y `legal.css` (las otras hojas page-specific) **sí** reutilizan los tokens
de `global.css` correctamente — no tienen su propia paleta hexadecimal. `/menu/` era la única
excepción.

---

## ⚠️ Hallazgo de esta auditoría — imagen generada por IA · **resuelto a medias (2026-08-11)**

**`assets/img/AI-cangrejo-fogon.jpg`** es, por nombre de archivo y por el **ícono de "destello"
(✦) visible en la esquina inferior derecha** —marca de agua típica de generador de imágenes—,
**una imagen generada por IA**. Es exactamente lo que prohíbe la regla "NUNCA stock
photography", con el agravante de ser sintética y no solo genérica.

> ### 🔴 Corrección a la primera versión de este informe (histórico — ver resolución abajo)
> La versión inicial de este documento afirmaba que la imagen **"no es visible a un visitante
> navegando el sitio"**. **Eso era falso, y el error era mío.** Al ejecutar el reemplazo se
> verificó que `AI-cangrejo-fogon.webp` es el **fondo del hero de la home** —
> `.hero-bg{background-image:url('assets/img/AI-cangrejo-fogon.webp')}`, en el CSS inline de
> `index.html`— es decir, **la primera imagen y la más grande que ve cualquier visitante**, y
> por eso está precargada con `fetchpriority`. La conclusión de fondo no cambia (hay que
> sustituirla); lo que cambia es el alcance: no era solo metadatos, es el hero.
> Causa del error: verifiqué `<img>` y fondos en el `<body>`, pero no los `background-image`
> declarados dentro del `<style>` inline del `<head>`.

**Resuelto — decisión del cliente (Juan, 2026-08-11): usar `restaurante.jpg`.** Aplicado en
todo lo que **no** es el hero:

| Dónde | Antes | Ahora |
|---|---|---|
| `og:image` + `twitter:image` en home, contacto, cookies, términos-reservas, privacidad | `AI-cangrejo-fogon.jpg` | `restaurante.jpg` |
| `_template/page.html` (la hereda toda página nueva) | `AI-cangrejo-fogon.jpg` | `restaurante.jpg` |
| JSON-LD `Restaurant.image` (home) | `AI-cangrejo-fogon.webp` | `restaurante.webp` |
| `og:image:width/height` (home) | `1200×900` ⚠️ **falso** (el archivo medía 1376×768) | `1200×783` ✅ real |

`restaurante.jpg` estaba borrado del repo — lo eliminé yo en el commit de rendimiento
(`d5ba0a4`) por quedar huérfano tras la conversión a WebP. Se recuperó del historial de git y
se **redimensionó** a 1200×783 (117 KB) — **redimensionado, no recortado**: se conserva el
encuadre completo, no hay ninguna decisión sobre qué parte de la foto se ve. Es la foto real
del salón con la pared de recortes de prensa: contenido irreproducible y prueba de autoridad
en la misma imagen, mucho mejor activo de compartir que un plato sintético.

**El hero — resuelto 2026-08-12, versión final.** Pasó por 2 iteraciones reales:

1. **2026-08-11:** el cliente pidió la foto del chef (`reyguerrero.jpg`). Se aplicó con
   `background-position: center 35%`, elegido probando crops directos del archivo (no a ojo),
   y verificado en 4 anchos de pantalla. Funcionaba bien en la mayoría, con una salvedad
   documentada: en ventanas angostas y bajas el título tapaba la cara — límite real de un
   retrato vertical de acción como fondo panorámico, no un error de recorte.
2. **2026-08-12:** el cliente aclaró que había un malentendido — quería **"la anterior que
   teníamos, del fogón ardiendo"**. Se interpretó como `hero-fogon.webp` (foto real de una
   cocinera junto al fuego de leña, **no** `AI-cangrejo-fogon.webp`, que es la imagen generada
   por IA que se retiró de todo el sitio esta misma auditoría — reintroducirla habría
   contradicho la regla `❌ Stock photography genérica` de `CLAUDE.md` y el trabajo del punto
   anterior). Es una imagen **ya aprobada y en uso real** como hero de
   `experiencias/expedicion-pacifico/` — aquí se reutiliza, no se duplica trabajo. Aplicado con
   `background-position: center` (sin ajuste necesario — el encuadre horizontal ya deja el
   título perfectamente legible en los 4 anchos probados, sin la tensión cara-vs-texto del
   retrato del chef).

**Verificado en 4 anchos de pantalla reales** (1920, 1280, 834, 390 px) y con axe-core: home
mantiene exactamente 25 `color-contrast` + 3 `target-size`, idéntico a las dos versiones
anteriores — el cambio de foto de fondo nunca tocó accesibilidad, solo la imagen.

`AI-cangrejo-fogon.jpg`/`.webp` sigue en cero referencias en todo el repositorio — confirmado
con `grep` sitewide. El caso queda cerrado con `hero-fogon.webp` como versión final.

---

## Lo que este archivo NO decide (y por qué)

- **`typography.display.scale`** — el sitio usa `clamp()` fluido, no una razón modular. Se deja
  `null` en vez de inventar un valor que no está implementado.
- **`typography.mono`** — no existe fuente monoespaciada en el sistema. No se inventa una.
- **Paleta semántica completa** (success/warning/error) — el sitio no tiene estados de sistema
  (no hay checkout, dashboard ni formularios con validación compleja más allá de
  `contacto/`). Los valores del bloque YAML son los defaults del spec, sin verificar contra
  implementación real porque no hay implementación real que auditar todavía.
