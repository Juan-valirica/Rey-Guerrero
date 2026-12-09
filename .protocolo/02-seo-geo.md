# FASE 2 — SEO + GEO (ESTRUCTURA Y BACKEND) · Rey Guerrero

> ⚠️ **Nota permanente sobre `npm run gate:2` en este entorno (verificado 2026-08-12):** las
> comprobaciones en vivo del gate (H1, longitud de texto, canonical, robots.txt, sitemap.xml,
> JSON-LD) fallan **no porque el sitio esté mal, sino porque el proxy de salida de este
> entorno devuelve 403 a cualquier intento de conectar a `reyguerrero.co`** (confirmado con
> `curl` directo: `CONNECT tunnel failed, response 403`, igual que a `www.google.com` — es
> política del entorno, no del sitio). El gate interpreta esa página de error del proxy como
> si fuera la respuesta real del sitio. **Verificado por lectura directa del código fuente en
> el mismo momento:** `robots.txt` (2.329 B) y `sitemap.xml` (15.247 B) existen, `index.html`
> tiene exactamente 1 `<h1>`, un `<link rel="canonical">` autorreferencial real, 2 bloques
> JSON-LD válidos y **13.981 caracteres de texto real** en el HTML servido (no 101, no
> depende de JS). **Antes de asumir que algo de esta sección está roto, re-correr `gate:2`
> desde una red sin este bloqueo** (o pedirle al cliente que confirme con un `curl` simple
> desde afuera) — no volver a auditar esto a mano cada vez.

**Duración objetivo:** 5–10 días, en paralelo al build
**Regla dura:** el contenido principal debe existir en el **HTML del servidor**.
Si desactivas JS y el texto desaparece, esta fase no se cierra.

---

## 2.1 · Arquitectura de información

- [x] URLs planas, legibles, sin fechas, sin IDs, sin parámetros indexables. Máx. 3 niveles
  > Verificado 2026-08-12 sobre las 37 rutas reales del repo: todas planas (`/segmento/` o
  > `/segmento/sub/`), sin fecha, sin ID numérico, sin query string indexable. Máximo real:
  > 3 niveles (`/rey-guerrero/diplomacia/<país>/`, 16 páginas) — dentro del límite.
- [x] Arquitectura pilar → cluster derivada de `00-intel.md` § 0.2 — auditada contra el sitio real
  > Los 6 pilares y sus satélites (tabla de `00-intel.md` § 0.2) existen todos como URLs
  > reales, verificado 2026-08-12: `/restaurante/` (+ `/menu/`, `/contacto/`), `/menu/`,
  > `/actividad/` (+ 5 `/experiencias/*`), `/investigacion/`, `/libro/` (+ `/investigacion/`,
  > `/prensa/`), `/rey-guerrero/` (+ 16 `/rey-guerrero/diplomacia/<país>/`, `/prensa/`).
  > **Un satélite cambió de estado desde que se escribió el mapa:** "arroz putiao" ya no es
  > un hueco — tiene URL propia (`/menu/arroz-putiao/`, Fase 3, 2026-08-11). Los otros huecos
  > listados en `00-intel.md` § 0.2 (encocado, ceviche 7 pecados, sopa 7 potencias, langostinos
  > moja calzón, arroz doña bella, "viche" como concepto, piangua, soberanía alimentaria)
  > siguen abiertos — son contenido nuevo (Fase 3), no arquitectura.
- [ ] Enlazado interno con anchors descriptivos. Ninguna página a más de 3 clics de home
  > ⚠️ **Excepción vigente y aceptada por el cliente (2026-08-11).**
  > `/menu/arroz-putiao/` está publicada y en el sitemap, pero **es la única página huérfana
  > del sitio**: sin enlace entrante desde `/menu/`. Verificado con un barrido de enlaces
  > internos — el resto de páginas indexables sí tienen entrantes.
  > **Decisión del cliente:** se deja así por ahora; más adelante se hará una **página de
  > platos insignia y una sección propia** que resolverá el enlazado de todos los platos a la
  > vez, en vez de parchear la carta plato por plato.
  > **Consecuencia mientras tanto, para que no se olvide:** la página es descubrible vía
  > sitemap y `llms.txt`, pero **no recibe PageRank interno ni contexto de proximidad**. Es
  > la diferencia entre "Google la encuentra" y "Google entiende que es importante".
  > **Se resuelve sola** cuando exista la sección de platos insignia.
- [x] Breadcrumbs reales (HTML + `BreadcrumbList`) — auditado 2026-08-12, ver § 2.5 para el detalle completo
  > Nav visual real (no decorativo) en 33/37 páginas, con Microdata o JSON-LD `BreadcrumbList`
  > enlazado — mismo trabajo documentado en § 2.5, no se repite la evidencia aquí.
- [x] Multi-idioma: `hreflang` + auto-referencia + `x-default` — 2026-08-11
  > Estrategia elegida: el sitio tiene **una sola versión** (es-CO, sin variante ES-ES ni
  > inglés) — no hay duplicado que resolver hoy. Se añadió `hreflang="es-CO"` autorreferencial
  > + `hreflang="x-default"` en las 33 páginas indexables, ambos apuntando a la misma URL que
  > su propio `canonical` (reutilizado, ningún dato inventado). Es la señal defensiva correcta
  > para un sitio de un solo idioma con alcance internacional (16 páginas de diplomacia en
  > países no hispanohablantes). Si en el futuro se crea una versión ES-ES o EN, esta base ya
  > está lista — solo hay que añadir el `hreflang` de la variante nueva a ambos lados.

---

## 2.2 · Fundamentos técnicos — elegibilidad para AI features

> Google: la página debe estar **indexada**, ser **elegible para snippet**, cumplir requisitos
> técnicos y no estar excluida de las AI features.

- [ ] Contenido principal en HTML del servidor — verificado con `curl` sin JS
  > ⚠️ Bloqueado hoy: el egress de red de este entorno rechaza `reyguerrero.co` (403 en el
  > proxy de salida, confirmado). Pendiente correr desde red abierta o pedir confirmación
  > manual al cliente. Por lectura directa del HTML fuente en el repo, el contenido principal
  > **está** en markup estático (no depende de fetch/hidratación JS) — pero esto no sustituye
  > la verificación con curl real que pide este ítem.
- [x] `robots.txt` correcto + sitemap declarado, con `lastmod` **real** (no fecha de build) — 2026-08-11
  > robots.txt corregido (ver § 2.3 y § 2.6), Sitemap declarado en robots.txt.
  > Cobertura del sitemap verificada 1:1 contra el inventario real de páginas: `comm` entre
  > las 33 páginas indexables (36 `index.html` − 3 con `noindex`) y las 33 `<loc>` del
  > sitemap.xml → cero páginas ausentes, cero URLs de más. Ya estaba completo.
  > `lastmod` corregido con la fuente primaria real: `git log -1 --format=%ad -- <archivo>`
  > por cada una de las 33 páginas. Las fechas previas (2026-07-14 / 2026-08-03) no
  > coincidían con git. Las 33 quedan en `2026-08-11` porque la sesión de hoy tocó
  > efectivamente las 33 (hreflang en todas + dateModified en 21) — es un patrón uniforme
  > pero **verídico**, no una fecha de build falsa: es la fecha real del último commit que
  > tocó cada archivo. La próxima vez que se edite una página individualmente, su fecha se
  > despegará del resto de forma natural — vale la pena revisar esto en la primera auditoría
  > mensual para confirmar que efectivamente se despega y no quedó un script fijando la
  > fecha de hoy en cada build.
  > No segmentado (un solo `sitemap.xml`): no hace falta a este volumen — el límite técnico
  > de segmentar sitemaps es 50.000 URLs o 50MB; con 33 URLs sería sobre-ingeniería.
- [x] Canónicas autorreferenciales en todas las indexables — auditadas 1 por 1, 2026-08-12
  > Script real (`node`, no lectura manual) sobre las 37 páginas: compara el `href` del
  > `<link rel="canonical">` contra la URL real derivada de la ruta del archivo.
  > **35/37 autorreferenciales exactas.** Las otras 2 (`experiencias/index.html`,
  > `rey-guerrero/diplomacia/index.html`) apuntan a `https://reyguerrero.co/actividad/` en vez
  > de a sí mismas — **revisado y es correcto, no un bug**: son shims `noindex` con
  > meta-refresh que redirigen a distintas pestañas de `/actividad/` (verificado leyendo
  > ambos archivos); su canonical señala la página real de destino, que es el patrón correcto
  > para consolidar señal en una redirección, no el autorreferencial que pide este ítem para
  > contenido indexable. **37/37 correctos para lo que cada uno es.**
- [x] **Sin `noindex` / `nosnippet` / `max-snippet:0` / `data-nosnippet`** en contenido que queremos citado
  > Verificado 2026-08-11: `noindex` solo en las 3 rutas que deben tenerlo (`/gracias/`,
  > `/experiencias/`, `/rey-guerrero/diplomacia/` — los tres son hubs de redirección, no
  > contenido). `nosnippet` / `max-snippet:0` / `data-nosnippet`: cero coincidencias en el sitio.
- [ ] HTTPS + HSTS · 301 en cadena única · sin bucles · sin 404 enlazados
  > Parcial: `/experiencias/` y `/rey-guerrero/diplomacia/` pasaron hoy de meta-refresh+JS a
  > 301 real vía `.htaccess` (`RedirectMatch`, anclado exacto para no tocar sus sub-páginas).
  > HSTS y auditoría completa de cadenas de redirección: no verificado — requiere red abierta
  > o el sitio ya desplegado con este `.htaccess`.
- [ ] Paginación y facetas controladas (nada de crawl budget quemado en filtros)
  > No aplica — el sitio no tiene paginación ni filtros facetados.
- [ ] 404 útil, con búsqueda y enlaces
  > No verificado hoy — fuera del alcance de este fix.

---

## 2.3 · Micro-auditoría robots.txt vs. noindex ⏱️ 30 min

> **Caso de referencia (jul 2026):** cientos de chats compartidos de Claude quedaron indexables
> vía `site:claude.ai/share` en Google y Bing, con contenido personal sobre salud y política.
> **Causa raíz: `Disallow` en robots.txt Y etiqueta `noindex` a la vez.**
>
> La documentación de Google es explícita: **si la página está bloqueada por robots.txt, el
> crawler nunca llega a leer el `noindex`.** Son mutuamente excluyentes.

- [x] Buscadas rutas con `Disallow` **y** `noindex` simultáneos — auditoría 2026-08-11
  > Conflictos encontrados: `/gracias/` tenía `Disallow: /gracias/` en robots.txt **y**
  > `<meta name="robots" content="noindex, nofollow">` inline a la vez. `/experiencias/` y
  > `/rey-guerrero/diplomacia/` tienen noindex inline pero NUNCA estuvieron en el Disallow —
  > esas dos ya eran correctas.
- [x] Para desindexar de verdad: **permitir rastreo + servir `noindex`**, o cabecera `X-Robots-Tag`
  > Resuelto: se quitó `Disallow: /gracias/` de robots.txt. El `noindex, nofollow` inline
  > queda como único mecanismo — ahora el crawler sí puede leerlo. Commit pendiente de push.
- [ ] Revisadas específicamente: portales de usuario · buscadores internos · URLs de "compartir" · staging
  > Estado: no aplica portal de usuario ni buscador interno en este sitio. Sin ambiente de
  > staging público detectado en el repo. Pendiente confirmar con el cliente si existe un
  > staging fuera de este repo.

---

## 2.4 · Core Web Vitals — presupuesto duro

| Métrica | Objetivo c6n (p75 campo) | Umbral oficial | Medido | ✅/❌ |
|---|---|---|---|---|
| **LCP** | < 2,0s | 2,5s | | |
| **INP** | < 150ms | 200ms | | |
| **CLS** | < 0,05 | 0,1 | | |
| **TTFB** | < 400ms | — | | |

- [x] Imágenes AVIF/WebP con `width`/`height`, `loading=lazy` salvo LCP (`fetchpriority=high`) — 2026-08-11
  > **WebP** (no AVIF): 35 imágenes convertidas con `sharp`, calidad 82 para fotos y
  > lossless para el sello con transparencia. 9,07 MB → 5,53 MB (-39%) antes de limpiar
  > huérfanos; **8,5 MB en `assets/img` tras borrar los 27 JPG/PNG que ya nadie referenciaba**
  > (se conservan en el historial de git). `og:image`/`twitter:image` (39 referencias) y los
  > enlaces de descarga de prensa (`<a download>`, 34) se **dejaron deliberadamente en JPG** —
  > compatibilidad con crawlers sociales y flujos de prensa que esperan ese formato.
  > `width`/`height` reales añadidos a 46 `<img>` que no los tenían (vía `sharp.metadata()`,
  > no inventados). `loading=lazy` ya cubría 61/62 fotos de antes; `fetchpriority="high"` ya
  > estaba en el hero de 9 páginas. AVIF no se usó: el salto de compresión adicional sobre
  > WebP era marginal frente al riesgo de complejizar el `<picture>` en 35 imágenes sin poder
  > hacer QA visual exhaustivo de cada una.
  > **Verificado, no solo aplicado:** capturas de pantalla con Chromium headless en 7 páginas
  > (home, restaurante, menú, libro, actividad, antes y después de cada cambio) + 0 errores
  > de consola atribuibles al cambio (el único error de red es Google Fonts, bloqueado por el
  > egress de este entorno, no por el cambio) + verificación programática de que las 102
  > referencias a `assets/img/` en las 36 páginas apuntan a archivos que existen.
- [x] Fuentes con `font-display:swap` + preload del subset — ya estaba correcto, verificado
  > `&display=swap` en la URL de Google Fonts (34 páginas), `preconnect` a `fonts.googleapis.com`
  > **y** `fonts.gstatic.com` (donde viven los archivos reales) en todas las páginas de
  > contenido. No se tocó nada — ya cumplía.
- [x] CSS crítico inline · JS diferido e islas — **parcial, minificación únicamente**
  > Se minificaron los bloques `<style>` y `<script>` inline (sin `type="application/ld+json"`)
  > de las 36 páginas con `clean-css` (nivel 1: solo espacios/comentarios, no fusiona reglas)
  > y `terser` (`compress:false, mangle:false`: solo quita comentarios, no toca lógica).
  > 771 KB → 511 KB de CSS+JS inline (-34%). `index.html` completo: 310 KB → 224 KB.
  > **No se hizo** extracción/diferido de CSS ni JS: el CSS de home (154 KB) es único de esa
  > página, no compartido con las demás, así que externizarlo no ganaría caché entre páginas
  > y sí arriesgaba un FOUC en una landing con animaciones de scroll que no se puede
  > verificar visualmente con suficiente rigor en este entorno. Se documenta como decisión,
  > no como omisión.
- [ ] CDN / edge · HTTP/2+
  > No es un cambio de archivo — depende de la configuración del hosting del cliente.
  > Verificar al desplegar.
- [ ] **Medido con CrUX (campo)**, no solo Lighthouse (lab)
  > Requiere el sitio en producción con tráfico real. Pendiente tras el despliegue.

---

## 2.5 · Datos estructurados

> **Honestidad:** Google dice que **no son requisito para AI features**. Se implementan por
> **rich results clásicos** y porque dan estructura inequívoca a cualquier parser.
> Ese es el argumento real ante el cliente, no el humo GEO.

- [ ] `Organization` con **`sameAs` a todos los perfiles** (crítico para entidad — ver `00-intel.md` § 0.4)
  > Sigue sin poder cerrarse — no por falta de trabajo, por falta de perfiles confirmados.
  > `sameAs` real hoy (Instagram, Facebook, TikTok, LinkedIn) es correcto y consistente en las
  > páginas que lo llevan — 2026-08-12 se completó la cobertura del nodo `Organization` en
  > `menu/index.html`, que no lo tenía (ver ítem `WebSite` abajo). Pero **no se puede añadir
  > Tripadvisor ni Restaurant Guru a `sameAs` todavía**: `00-intel.md` § 0.4 los marca como
  > perfiles reales pero **sin reclamar** — declarar `sameAs` sobre una ficha no reclamada
  > sería afirmar una propiedad que no está confirmada. Se añaden en cuanto el cliente los
  > reclame (`INSTRUCCIONES-CLIENTE.md` § D.3.3).
- [ ] `LocalBusiness` + NAP consistente (si hay presencia física)
- [x] `WebSite` — auditado y completado 2026-08-12 · `SearchAction` — correctamente omitido
  > `WebSite` ya estaba en 33/37 páginas (vía `_template/page.html`). Auditado el resto:
  > `experiencias/index.html` y `rey-guerrero/diplomacia/index.html` son shims de redirección
  > sin contenido propio (no necesitan schema); `gracias/index.html` es `noindex` (confirmación
  > post-formulario, tampoco lo necesita); **`menu/index.html` sí era un hueco real** — página
  > indexable importante sin `WebSite` ni `Organization`. Añadidos ambos nodos, con el mismo
  > `@id` y los mismos 4 `sameAs` que usa el resto del sitio (copiados de `_template/page.html`,
  > no reinventados). Verificado con `JSON.parse` real tras el cambio: JSON válido.
  > `SearchAction` — **no añadido a propósito**: requiere una URL de búsqueda real
  > (`?q={search_term_string}`) y el sitio no tiene buscador interno. Añadirlo sin esa función
  > real sería declarar una funcionalidad que no existe.
- [x] `BreadcrumbList` en todas — auditado y completado 2026-08-12
  > El sitio ya tenía **33/37** con `BreadcrumbList` válido — 32 vía Microdata inline
  > (`itemtype="https://schema.org/BreadcrumbList"`, patrón consistente en las páginas basadas
  > en `_template/`) + 2 vía JSON-LD (`menu/arroz-putiao/`, `restaurante/` con ambos formatos).
  > La primera pasada de auditoría solo buscó el patrón JSON-LD y reportó un falso hueco de 35
  > páginas — Microdata es un formato igual de válido para Google y no se detectó a la
  > primera. **Huecos reales, verificados:** `index.html` (home) y `menu/index.html`. Home
  > **no lleva breadcrumb a propósito** — es la raíz, no hay nada que mostrar antes de "Inicio"
  > y es la convención estándar (Google tampoco lo exige en la home). `menu/index.html` sí era
  > un hueco real: añadido como JSON-LD puro (Inicio → Menú, con las URLs reales), **sin tocar
  > el HTML visible** — es dato estructurado invisible, no un cambio de diseño.
- [x] `FAQPage` donde aplique legítimamente — auditado 2026-08-12, sin huecos
  > Las 7 páginas con FAQ real y visible en el `<body>` (5 `/experiencias/*`, `/restaurante/`,
  > `/menu/arroz-putiao/`) **ya tienen `FAQPage`** — 0 huecos. Verificado también que las 4
  > páginas pilar sin FAQ (`/menu/`, `/libro/`, `/investigacion/`, `/actividad/`) no tienen
  > ningún encabezado en formato pregunta sin marcar — no hay FAQ "oculta" que rescatar.
  > Añadir FAQ a esas 4 es **contenido nuevo que no existe todavía** (Fase 3), no un schema
  > que falte sobre algo ya publicado — no se inventan preguntas para poder marcar esta casilla.
- [x] `Article` / `BlogPosting` / `WebPage` con `dateModified` — 2026-08-11 (parcial, ver nota)
  > `dateModified` añadido a los 21 nodos `WebPage`/`CollectionPage`/`ContactPage`/`ProfilePage`/
  > `Article` que ya existían en el schema (validado con `JSON.parse` real, no regex — los 24
  > bloques ld+json de las páginas tocadas siguen siendo JSON válido). Valor: fecha real de
  > git log del commit de hoy.
  > ⚠️ Pendiente: **9 páginas no tienen ningún nodo de página en su schema** (home, las 5 de
  > `experiencias/*`, `libro/`, `menu/`, `restaurante/`) — no se les puede añadir `dateModified`
  > sin antes crear ese nodo, que es una decisión de arquitectura de datos, no un fix mecánico.
  > `datePublished` no se tocó en ninguna página — requiere la fecha real de publicación
  > original, que no está en git (el repo empieza en un commit de "primera subida", no
  > refleja cuándo se escribió el contenido por primera vez). Sin esa fuente primaria, no se
  > escribe (regla `CLAUDE.md` #4). `author` en `Article`/`investigacion/`: verificado con
  > `JSON.parse` — ya está correctamente enlazado (`"author": {"@id": ".../#person"}`, entidad
  > real con página propia en `/rey-guerrero/`). Este campo ya cumplía, no fue necesario tocarlo.
- [ ] `Product` / `Service` / `Offer` según modelo
- [ ] `Person` para el equipo → entidad + E-E-A-T
- [ ] `VideoObject` si hay archivo de vídeo
- [ ] Validado en Rich Results Test + Schema.org validator
  > Output:

---

## 2.6 · Capa GEO — acceso de agentes

- [x] `robots.txt` permite explícitamente los crawlers de IA — actualizado 2026-08-11
  > Se añadieron `Googlebot`, `Bingbot` (buscadores clásicos, antes solo cubiertos por el
  > `User-agent: *` genérico) y **`Claude-SearchBot`**, que faltaba por completo — sin él,
  > ClaudeBot solo cubre entrenamiento, no citación en respuestas de Claude. Se agrupó por
  > categoría (citación / navegación de usuario / entrenamiento) siguiendo la plantilla de
  > abajo. Pendiente: verificar por logs del servidor que los crawlers realmente están
  > entrando (requiere acceso al hosting del cliente, fuera del alcance de este repo).

```
# Buscadores clásicos
User-agent: Googlebot
Allow: /
User-agent: Bingbot
Allow: /

# CITACIÓN — queremos aparecer
User-agent: OAI-SearchBot     # ChatGPT search. Bloquearlo = no salir en ChatGPT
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

# ENTRENAMIENTO — decisión del cliente, se documenta y se firma
User-agent: GPTBot
Allow: /
User-agent: ClaudeBot
Allow: /

Sitemap: https://[dominio]/sitemap.xml
```

- [ ] **Decisión del cliente sobre entrenamiento documentada y firmada**
  > Decisión: · Firmado por: · Fecha:
  > ⚠️ OpenAI advierte que en peticiones iniciadas por usuario "las reglas de robots.txt pueden
  > no aplicar". Explicárselo al cliente.

- [x] `llms.txt` en raíz — ya existía, verificado y vigente 2026-08-12
  > ⚠️ **Google lo ignora explícitamente.** Coste marginal cero, se incluye gratis.
  > **Nunca como línea de factura ni entregable estrella.**
  > Creado 2026-08-11 (sesión de `/menu/arroz-putiao/`), 3.833 bytes: datos de contacto reales,
  > las 10 páginas principales, las 16 de diplomacia, y la desambiguación del arroz putiao vs.
  > chaufa. Releído 2026-08-12: sigue exacto, todas las URLs apuntan a `reyguerrero.co` real.
  > El aviso de `gate:2` ("Sin llms.txt") es el mismo falso negativo de red documentado arriba
  > — el archivo existe y es correcto, el gate no pudo leerlo del dominio bloqueado.

- [ ] **Firma de contenido recuperable** — lo que la evidencia sí soporta:
  - [ ] **Relevancia query–documento explícita** ← palanca #1 medida. La página responde
        literalmente la pregunta, en el lenguaje del usuario
  - [ ] Cada pilar abre con **respuesta directa de 40–60 palabras**, autónoma
  - [ ] Estadísticas con fuente y fecha
  - [ ] Citas textuales atribuidas
  - [ ] Enlaces salientes a fuentes de autoridad
  - [ ] ⛔ Cero keyword stuffing (mide por debajo del baseline)
  - [ ] ⛔ Cero reescrituras masivas "para citación" (hasta −16pp de presencia en top-10 tras reranking)

- [ ] **Consistencia de entidad** — mismo nombre, dirección, descripción en web, GBP, LinkedIn,
      Wikidata y directorios. Los modelos construyen la entidad por **consenso entre fuentes**

---

## 2.7 · Indexación, submission y medición

- [ ] **Google Search Console** — propiedad de dominio verificada vía DNS
  > ⚠️ **Parcial.** Metaetiqueta `google-site-verification` añadida al `<head>` de la home
  > (2026-08-11). Pero el token entregado venía en **formato DNS TXT**, y Google emite tokens
  > distintos por método — la metaetiqueta puede no validar. **Este ítem pide propiedad de
  > *dominio*, que solo se consigue vía DNS.** Recomendado: crear el registro TXT.
  > No se marca hasta confirmar la verificación en el panel.
- [ ] Sitemap enviado
- [ ] 10 URLs prioritarias inspeccionadas + indexación solicitada
- [ ] Cobertura revisada a las 72h

- [ ] ⭐ **Platform Properties** — despliegue global completado el 29 jul 2026
  > Da de alta IG / TikTok / X / YouTube del cliente. Muestra impresiones y clics que el
  > contenido social genera **dentro de Google Search**, sin verificar dominio de terceros.
  > **Ventana de ventaja de primer movidor: semanas.** Casi nadie lo ha conectado.
  > Plataformas dadas de alta:

- [ ] **Bing Webmaster Tools** verificado + sitemap *(Bing alimenta ChatGPT y Copilot: no es opcional)*
  > ⚠️ **En curso.** Metaetiqueta `msvalidate.01` añadida al `<head>` de la home (2026-08-11).
  > Falta desplegar, confirmar la verificación y **enviar el sitemap**.
  > ⭐ **Este ítem dejó de ser rutina y pasó a ser el más urgente de la fase.** El baseline
  > (`baseline-citacion.md`) muestra que **ChatGPT no cita `reyguerrero.co` ni una sola vez**
  > en 11 respuestas, mientras Gemini sí lo hace. La hipótesis principal es precisamente que
  > el dominio nunca estuvo en Bing Webmaster. Al verificar, **comprobar cuántas páginas tiene
  > Bing indexadas** — eso confirma o descarta la hipótesis y decide el siguiente paso.
- [ ] **IndexNow** — clave generada, publicada en `/{key}.txt`, ping integrado en el pipeline
  > Un ping notifica a Bing, Yandex, Naver y Seznam.
  > Clave: `78d0e5bd095a164099461ea4c43f54bd` — generada y publicada en
  > `/78d0e5bd095a164099461ea4c43f54bd.txt` el 2026-08-11.
  > Pendiente (no hecho hoy, requiere que el archivo esté servido en producción primero):
  > 1) desplegar al server del cliente, 2) confirmar que `/{key}.txt` resuelve en
  > `https://reyguerrero.co/`, 3) disparar el primer ping a `api.indexnow.org`,
  > 4) integrar el ping en el pipeline de deploy (`.github/workflows/deploy.yml`) — esto
  > último es un cambio de CI/CD, se pide confirmación antes de tocarlo.
- [ ] **Google Business Profile** completo y verificado (si hay local)

### Medición — tres métricas SEPARADAS

> Recomendación explícita de Martinez. **No se mezclan nunca en una métrica única.**

- [ ] **1. Recuperación** — ¿está indexado y es recuperable? (GSC · logs · crawl propio)
- [ ] **2. Citación** — ¿aparece en respuestas de IA? (`baseline-citacion.md`, mensual)
- [ ] **3. Fidelidad** — cuando lo citan, ¿dice lo que la página dice?
- [ ] **CTR reportado con AIO y sin AIO por separado. Jamás una media.**

---

## 2.8 · Protocolo de volatilidad — no-pánico

> Cuando los trackers marcan pico y Google no confirma nada (como el 24 jul 2026).

- [ ] **Documentar, no tocar.** Un update sin confirmar y sin patrón no se "arregla" —
      cada cambio reactivo contamina el diagnóstico del siguiente core update
- [ ] GSC exportado por país y tipo de página en la ventana del evento
- [ ] **Aislado si la caída es de impresiones (SERP) o de CTR (AIO comiéndose el clic)** —
      son problemas distintos con soluciones distintas
- [ ] Snapshot guardado
- [ ] Si el cliente cayó fuerte: **email proactivo hoy > informe perfecto el viernes**

---

## ✅ CIERRE DE FASE 2

- [ ] `npm run gate:2` → exit 0
- [ ] Gate firmado en `gates.md`
- [ ] Fase activa actualizada en `CLAUDE.md`
