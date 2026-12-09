# SEO.md — Rey Guerrero

> Reglas que el agente aplica cada vez que crea o edita una página.
> Derivado de `.protocolo/00-intel.md` y `.protocolo/02-seo-geo.md`.

---

## Configuración

| Campo | Valor |
|---|---|
| Dominio | `https://reyguerrero.co` |
| Idiomas | `es-CO` (único idioma, sin hreflang aún) |
| Mercados | `Colombia (Bogotá)` |
| Stack | `HTML5 + CSS3 + JS vanilla · backend PHP` |

---

## Mapa de clusters

> Derivado de `.protocolo/00-intel.md` § 0.2 (2026-08-11). Orden = cercanía a ingreso.
> ⚠️ `¿Dispara AIO?` sin confirmar por keyword: sabemos que 7 keywords disparan AIO, pero
> no cuáles (requiere `organic_research` de Semrush, saldo en cero). No se rellena a ojo.

```
/restaurante/                → PILAR 1 · RESTAURANTE LOCAL          [activo más fuerte: 33 kw en local pack]
    Query objetivo: "restaurante comida del pacífico bogotá"
    Intención: transaccional · ¿AIO?: sin confirmar
    Satélites:
      /menu/                 → "carta del restaurante Rey Guerrero"
      /contacto/             → "reservas / cómo llegar"
    ⚠ HUECO: sin página autónoma de horarios/cómo llegar/parqueadero

/menu/                       → PILAR 2 · CARTA Y PLATOS
    Query objetivo: "arroz putiao" / "ceviche del pacífico"
    Intención: comercial → transaccional · ¿AIO?: sin confirmar
    ⚠ HUECO GRANDE: los platos insignia no tienen URL propia y son queries
      de descubrimiento por derecho propio:
      "arroz putiao" · "encocado" · "ceviche 7 pecados" · "sopa 7 potencias"
      "langostinos moja calzón" · "arroz doña bella"

/actividad/                  → PILAR 3 · EXPERIENCIAS B2B           [mayor ingreso por conversión]
    Query objetivo: "chef privado para evento bogotá"
    Intención: transaccional · ¿AIO?: sin confirmar
    Satélites:
      /experiencias/cena-privada/            → "cena privada con chef en Bogotá"
      /experiencias/taller-cocina-ancestral/ → "taller de cocina tradicional Bogotá"
      /experiencias/conferencia-diaspora/    → "conferencia gastronomía y cultura"
      /experiencias/expedicion-pacifico/     → "viaje gastronómico al Pacífico"
      /experiencias/consultoria-cultural/    → "consultoría gastronómica cultural"

/investigacion/              → PILAR 4 · LA COCINA COMO SABER       [cluster GEO: máxima citabilidad]
    Query objetivo: "qué es la cocina afro-pacífica colombiana"
    Intención: informacional · ¿AIO?: probable (informacional pura)
    ⚠ HUECO: "viche" tiene demanda propia y no tiene página. Se menciona
      en /restaurante/ y /menu/ pero no se explica como concepto.
    ⚠ HUECO: "piangua" · "soberanía alimentaria" · "guardianas del fogón"

/libro/                      → PILAR 5 · EL LIBRO
    Query objetivo: "sabores de resistencia libro"
    Intención: comercial · ¿AIO?: sin confirmar
    Satélites:
      /investigacion/        → el trabajo de campo detrás del libro
      /prensa/               → cobertura del premio Gourmand 2025

/rey-guerrero/               → PILAR 6 · EL CHEF (ENTIDAD)
    Query objetivo: "quién es rey guerrero chef"
    Intención: navegacional · ¿AIO?: sin confirmar
    Satélites:
      /rey-guerrero/diplomacia/<país>/ × 16  → activo de ENTIDAD, no de tráfico.
        No medir por sesiones: construyen el consenso "embajador gastronómico".
      /prensa/
```

### Keywords con dato confirmado (Semrush CO, 2026-08-11)

| Keyword | Vol. | KD | Pos. | Tráfico | Nota |
|---|---|---|---|---|---|
| rey guerrero | 1.600 | 32 | **1** | **752** | 75% de todo el tráfico del sitio |
| **sabores del pacifico** | **880** | 36 | **7** | 26 | ⭐ mayor oportunidad no-marca |
| restaurante rey guerrero | 320 | 29 | **1** | 150 | |
| restaurante el rey | 260 | 30 | 2 | 23 | |
| sabor pacifico | 90 | 31 | 4 | 4 | |
| restaurante guerrero | 50 | 33 | 2 | 4 | |

> **73 keywords totales · ~1.000 visitas/mes · el 48% del inventario está en posiciones 21–50.**
> El sitio es de marca casi puro: sin "rey guerrero" quedan ~250 visitas.

### Prioridad de trabajo — reordenada tras el baseline de citación

> El baseline (`.protocolo/baseline-citacion.md`) cambió el orden. Lo que sigue no es
> teoría: es dónde se está perdiendo, medido.

1. ⭐ **Verificar Bing e indexación legacy** — dos comprobaciones de un minuto que pueden
   explicar el mayor hallazgo del baseline (ChatGPT no cita el sitio ni una vez):
   `site:reyguerrero.co` en Bing, y si `/uncategorized/…` carga o da 404.
2. ✅ ~~**Página propia para "arroz putiao"**~~ — **PUBLICADA 2026-08-11**:
   `/menu/arroz-putiao/`. Respuesta directa de 43 palabras en el hero, FAQ con
   desambiguación explícita frente al arroz chaufa, cita textual atribuida del chef
   (libro pág. 87), y el dato de Pekín / People's Daily con fecha y fuente.
   Schema: `Article` + `FAQPage` + `BreadcrumbList` + `VideoObject`.
   ⚠️ Sin enlace entrante desde `/menu/` — **excepción aceptada por el cliente**: se
   resolverá con la futura página + sección de platos insignia, no parcheando la carta.
3. ⭐ **Abrir los pilares con respuesta directa de 40–60 palabras** — 50 PAA y **0 featured
   snippets**. Prioridad en los dos clusters con **0% de citación**: B2B (`/actividad/` y las
   5 de `/experiencias/`) y saber (`/investigacion/`).
4. **"sabores del pacífico"** (vol. 880, pos. 7) — merece página propia; hoy la sirve la home.
5. **Página de "viche"** — término con demanda propia; hoy Gemini cita **Wikipedia**.
6. **URL propia para los platos insignia** — Arroz Putiao, Doña Bella, Tumbacatre, Atollao de
   Piangua, Ceviche Siete Pecados, Langostinos Moja Calzón, Sopa 7 Potencias.
7. ✅ ~~Unificar el nombre canónico~~ — hecho 2026-08-11: "Restaurante Rey Guerrero".

---

## Reglas para el agente — no negociables

1. **Title** < 60 caracteres. **Meta description** < 155. **Un solo H1** por página.
2. **Toda página nueva** se añade al sitemap y se enlaza desde su pilar. Bidireccional.
3. **Ninguna página se publica** sin responder literalmente su pregunta objetivo en las
   primeras 60 palabras, **en el lenguaje del usuario**.
   *(Relevancia query–documento es la palanca #1 con mejor soporte empírico.)*
4. **Toda cifra lleva fuente y fecha** entre paréntesis.
5. **Máximo `[n]` menciones** de la keyword objetivo. Prohibido el relleno.
6. ⛔ **Prohibido reescribir contenido existente "para GEO"** sin medir recuperación antes
   y después. Puede costar hasta **−16pp** de presencia en top-10 tras reranking.
7. **Contenido principal en HTML del servidor.** Si `curl` sin JS no lo devuelve, está mal.
8. **Nunca** `Disallow` y `noindex` sobre la misma ruta.
9. Cada H2 debe poder extraerse y seguir teniendo sentido por sí solo.

---

## Schema implementado

> Evidencia: `grep -o '"@type"...' rey-guerrero/**/index.html`, verificado 2026-08-11.

- [x] `Organization` — con `sameAs` completo (IG, FB, TikTok, LinkedIn — home + contacto)
  > ⚠️ Falta Wikidata, YouTube y Google Business Profile en `sameAs` — ver auditoría Fase 0
- [x] `WebSite` + presente en todas las páginas
  > ⚠️ No verificado `SearchAction` — el sitio no tiene buscador interno
- [x] `BreadcrumbList` — presente en 33/36 páginas (faltan `experiencias/`, `menu/`, `rey-guerrero/diplomacia/`)
- [x] `LocalBusiness` (vía `Restaurant`, subtipo válido) — home, restaurante, menú, rey-guerrero
- [x] `Article` / `CreativeWork` — `investigacion/index.html`
- [x] `Person` (equipo) — Rey Guerrero en home, rey-guerrero/, todas las diplomacia/*
- [x] `Product` / `Service` / `Offer` — 5 páginas de `experiencias/*`
- [x] `FAQPage` — 6 páginas (restaurante + 5 experiencias). Pendiente en pilares principales (home, menú, libro)
- [x] `VideoObject` — home, actividad, libro, rey-guerrero/

---

## Inventario AIO — se reporta SIEMPRE separado

> El KPI "posición media" miente en la mitad del inventario. AI Overviews aparecen en el
> **43–48%** de las búsquedas (Similarweb 43% · Semrush Sensor 48%, jul 2026).

| Keyword | ¿AIO? | Posición | CTR | ¿Citados? |
|---|---|---|---|---|
| | | | | |

**CTR con AIO:** `—`
**CTR sin AIO:** `—`
> Nunca se reporta la media de ambos.

---

## Métricas separadas

| Métrica | Fuente | Cadencia | Último valor |
|---|---|---|---|
| **Recuperación** | GSC + logs + crawl | semanal | |
| **Citación** | `baseline-citacion.md` | mensual | |
| **Fidelidad** | revisión manual | mensual | |
