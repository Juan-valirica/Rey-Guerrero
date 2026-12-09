# FASE 0 — INTELIGENCIA DE SECTOR · Rey Guerrero

**Duración objetivo:** 3–5 días
**Regla:** cada checkbox marcado lleva su evidencia debajo. Un check sin evidencia no cuenta.

> **Ejecutada:** 2026-08-11 · **Modelo:** Opus · **Contexto:** retrofit sobre un sitio ya
> construido y en producción, no un proyecto nuevo. Fase 2 se ejecutó antes que esta (ver
> `CLAUDE.md` § bitácora) — orden invertido respecto al protocolo, documentado como excepción.

> ## ⛔ LÍMITES DE ESTA EJECUCIÓN — leer antes de usar estos datos
>
> Tres fuentes primarias que el protocolo exige **no estuvieron disponibles**. Lo que sigue
> está construido sobre las que sí lo estuvieron, y cada bloque dice de dónde salió su dato.
>
> | Fuente | Estado | Qué bloquea |
> |---|---|---|
> | **Semrush API** | ⛔ `ERROR 132 :: API UNITS BALANCE IS ZERO` (2026-08-11) | Volumen, KD, lista de keywords, competidores por dato, backlinks. Solo se salvó un `domain_rank` ejecutado antes de agotar el saldo. |
> | **Google Search Console / GA4** | ⛔ sin acceso delegado | Consultas reales, CTR, páginas de entrada, informe de IA generativa. |
> | **Red hacia `reyguerrero.co`** | ⛔ bloqueada por el egress del entorno (403 en CONNECT) | Test de crawler ciego, Lighthouse, CrUX, verificación en vivo. |
>
> **WebSearch sí funcionó** — de ahí salen la auditoría de entidad (§0.4), los competidores
> reales (§0.5) y el mapa de fuentes citadas (§0.3). Es evidencia observacional legítima,
> pero **no sustituye** a Semrush para volumen/KD ni a GSC para rendimiento propio.

---

## 0.1 · Auditoría del activo actual

- [ ] **Google Search Console** — acceso delegado, export 16 meses
  > ⛔ **BLOQUEADO — se necesita acción del cliente.** Sin acceso delegado no hay export.
  > Consultas / páginas / países / dispositivos: —
  > Informe de rendimiento de IA generativa: —
  >
  > ⚠️ **Bug activo:** el Page Indexing report arrastra datos estáticos desde el 11 jun 2026.
  > No valides migraciones con esa curva. Usa Inspección de URL + logs + crawl propio.
  > Avisar al cliente por adelantado.

- [ ] **GA4 / logs** — landing pages, tasa de retorno, scroll depth, salidas
  > ⛔ **BLOQUEADO — se necesita acción del cliente.** Sin acceso a GA4 ni a los logs del
  > hosting. Los logs además son la única forma de verificar que los crawlers de IA
  > realmente entran (pendiente de § 2.6 de Fase 2).

- [x] **Semrush** — ✅ **COMPLETADO 2026-08-11 con capturas de Juan** (plan gratuito, sin export)

  > ### Posiciones orgánicas — las que generan tráfico
  >
  > | Keyword | Pos. | Vol. | KD | Tráfico | URL |
  > |---|---|---|---|---|---|
  > | **rey guerrero** | **1** | 1.600 | 32 | **752** | `/` |
  > | **restaurante rey guerrero** | **1** | 320 | 29 | 150 | `/` |
  > | sabores del pacifico | 7 | **880** | 36 | 26 | `/` |
  > | restaurante el rey | 2 | 260 | 30 | 23 | `/` |
  > | restaurante guerrero | 2 | 50 | 33 | 4 | `/` |
  > | rey guerrero | 8 | 1.600 | 32 | 4 | ⚠️ `/uncategorized/…` |
  > | sabor pacifico | 4 | 90 | 31 | 4 | `/` |
  > | restaurante rey guerrero | 6 | 320 | 29 | 2 | ⚠️ `/uncategorized/…` |
  >
  > **⚠️ HALLAZGO — URL legacy de WordPress rankeando.**
  > `reyguerrero.co/uncategorized/rey-guerrero-el-chef-que-llevo-a-la-alta-cocina-la-comida-tipica-del-pacifico/`
  > aparece en posición **8** y **6** para los dos términos de marca principales. **Esa ruta
  > no existe en el repo ni en el sitemap** — es un resto del WordPress anterior. Está
  > compitiendo contra la home por las mismas keywords. Pendiente confirmar si sigue viva en
  > el servidor (→ 301 a `/`) o si solo está en el índice (→ solicitar retirada en GSC).
  >
  > **⚠️ CONCENTRACIÓN DE MARCA: 752 de ~1.004 visitas (75%) vienen de "rey guerrero".**
  > Es un sitio de marca casi puro. El activo no-marca más grande es **"sabores del pacífico"
  > (vol. 880, KD 36) en posición 7** — la mayor oportunidad individual de todo el inventario.
  >
  > ### Distribución y estructura
  >
  > | Dato | Valor | Lectura |
  > |---|---|---|
  > | Keywords (CO) | 73 (−2,67%) | también CA 2, AR 1, ES 1 |
  > | Tráfico | ~1.000 (−0,2%) | plano en 6 meses |
  > | Traffic cost | $31,0 | valor comercial bajo del inventario actual |
  > | Posiciones **21–50** | **≈48%** | casi la mitad del inventario está enterrado |
  > | Posiciones 11–20 | ≈20% | la fruta madura |
  > | Posiciones 1–3 | ≈7% | y casi todo es marca |
  > | Intención informacional | 52 kw · 944 tráfico | |
  > | Intención transaccional | 35 kw · 994 tráfico | el que convierte |
  > | Intención comercial | 10 kw · 8 tráfico | ⚠️ casi nulo |
  >
  > ⚠️ **Dos datos del panel que NO son fiables:**
  > 1. **"Branded 0% / Non-Branded 100%"** — falso. "rey guerrero" con 752 visitas es marca
  >    pura. Significa que el dominio no tiene la marca configurada en Semrush, no que no
  >    haya tráfico de marca. **No usar este dato.**
  > 2. **"AI Overviews 0%"** contradice el `domain_rank` del mismo día, que reportó
  >    7 keywords con AIO. No se puede resolver con la información disponible; se registra la
  >    discrepancia y **no se afirma ninguno de los dos** hasta poder verificar.
  >
  > ### AI Search (panel propio de Semrush) ⭐
  >
  > | Métrica | Valor |
  > |---|---|
  > | Visibilidad en IA (CO) | 27 |
  > | Menciones | **18** |
  > | Fuentes más citadas | **reddit.com (5)** · google.com (5) · **tripadvisor.co (4)** |
  >
  > **Reddit es la fuente #1 en búsqueda con IA de este sector** — y coincide exactamente con
  > el baseline manual, donde ambos motores citaron Reddit en la query de pescado fresco.
  > No hay presencia gestionada de Rey Guerrero en Reddit ni en Tripadvisor.
  >
  > ### Backlinks
  >
  > | Métrica | Valor |
  > |---|---|
  > | Follow / Nofollow | **190 / 135** |
  > | Tipos | Texto 96% (314) · Imagen 4% (12) |
  > | Dominios de referencia | ~108 |
  >
  > **Enlaces de mayor autoridad (activos, follow, en contenido):**
  >
  > | Fuente | AS | Anchor | Nota |
  > |---|---|---|---|
  > | **nytimes.com** | **25** | "Rey Guerrero Pescadería Gourmet" | ✅ **Vivo y follow.** Activo de autoridad de primer nivel |
  > | wanderlog.com | 17 | URL desnuda | "The 41 best seafood restaurants in Bogota" |
  > | caracol.com.co | 16 | URL desnuda | |
  > | frommers.com | 14 | URL desnuda | guía de destino internacional |
  > | tripexpert.com | 8 | "Website" | |
  > | whereverfamily.com | 3 | "Restaurante Rey **Guererro**" | ⚠️ con errata |
  > | revistapancaliente.co | 2 | "Rey Guerrero" | |
  >
  > **Anchors — el perfil está dominado por URL desnuda:**
  > `reyguerrero.co` (108 dominios / 195 enlaces) · `reyguerrero` (57 / 81) ·
  > "rey guerrero rey guerrero horeca · sabor pacífico" (1 / 11) · "website" (5 / 7) ·
  > "rey guerrero" (4 / 5).
  > ⚠️ **Casi ningún anchor descriptivo de categoría** ("restaurante de cocina del Pacífico",
  > "cocina afro-pacífica"). Los enlaces construyen marca, no relevancia temática.
  > ⚠️ Los tres anchors de más peso —incluido el del NYT— usan **nombres antiguos**
  > ("Pescadería Gourmet", "Sabor Pacífico"), lo que refuerza el problema de entidad del §0.4.

  > ### `domain_rank` vía API — ejecutado antes de agotar el saldo
  >
  > | Métrica | Valor |
  > |---|---|
  > | Semrush Rank | 45.529 |
  > | Keywords orgánicas | 73 |
  > | Tráfico orgánico est. | ~1.004/mes |
  > | Posiciones 1–3 | 5 |
  > | Posiciones 4–10 | 9 |
  > | **Posiciones 11–20** | **15** ← fruta madura, el mayor quick win del activo |
  > | Keywords con **AI Overview** | 7 |
  > | Keywords en **Local pack** | 33 |
  > | Keywords en **People Also Ask** | 50 |
  > | Keywords en **Featured snippet** | **0** |
  >
  > **Lectura del dato más accionable:** 50 keywords donde el sitio aparece en PAA y **cero**
  > featured snippets capturados. El sitio ya es relevante para 50 preguntas y no se ha
  > quedado con la respuesta de ninguna. Es exactamente la palanca #1 del protocolo
  > (respuesta directa de 40–60 palabras, § 2.6) medida como vacía.
  >
  > **33 keywords en local pack** confirma que el activo local es el más fuerte del sitio —
  > eso ordena la prioridad de clusters (ver § 0.2).
  >
  > ⛔ Pendientes por saldo cero: `organic_research` (la lista de keywords con volumen/KD),
  > `competitors_research`, `backlinks_research`, `site_audit`.

- [x] **Auditoría técnica cruda** — hecha sobre el código fuente del repo, no en vivo
  > Lighthouse: ⛔ requiere el sitio alcanzable. Pendiente.
  > **CrUX (campo)**: ⛔ pendiente. Es el que manda según § 2.4, no el lab.
  > robots.txt: ✅ corregido en Fase 2 (conflicto `Disallow`+`noindex` en `/gracias/` eliminado,
  > `Claude-SearchBot` añadido). Ver `02-seo-geo.md` § 2.3 y § 2.6.
  > sitemap: ✅ 33 URLs = exactamente las 33 páginas indexables (verificado 1:1 con `comm`).
  > `lastmod` corregido con `git log` real.
  > canónicas: ✅ presentes en 36/36. ⚠️ No auditado que cada una apunte a sí misma.
  > redirecciones: ✅ los 2 hubs pasaron de `meta refresh`+JS a 301 real vía `.htaccess`.
  > estado de indexación: ⛔ requiere GSC.
  >
  > **Hallazgos de peso propios de esta fase:**
  > - **`index.html` pesa 310 KB** en una sola página. Riesgo LCP/INP directo.
  > - **34 imágenes JPG vs 5 WebP, 0 AVIF** (9,8 MB en `assets/img`). § 2.4 pide AVIF/WebP.
  > - **9 páginas sin nodo de página en su schema** (home, `experiencias/*` ×5, `libro/`,
  >   `menu/`, `restaurante/`) — no pueden llevar `dateModified` sin reestructurar.
  > - **Solo 6 páginas con `FAQPage`** (restaurante + 5 experiencias). Los pilares con más
  >   tráfico potencial (home, menú, libro) no tienen FAQ — y hay 50 PAA sin capturar.

- [ ] **Test de crawler ciego** — `curl -A "GPTBot" https://reyguerrero.co`
  > ⛔ **BLOQUEADO** por el egress del entorno (403 en CONNECT, confirmado en el status del
  > proxy). **No es un fallo del sitio.**
  > ¿Contenido principal en el HTML sin JS? **SÍ (por lectura del fuente, no por curl)** — el
  > contenido es markup estático, no depende de hidratación ni de fetch. Pero esto **no
  > sustituye** la verificación real que pide el ítem, así que el checkbox queda sin marcar.
  > **Pedir a quien despliegue:** correr ese `curl` desde fuera y pegar el output aquí.

---

## 0.2 · Mapa de keywords + intenciones

- [x] Semillas recopiladas (negocio · PAA · competidores · contenido propio)
  > Fuentes usadas: contenido real del sitio (36 páginas), `llms.txt`, las `meta keywords`
  > heredadas, los platos de la carta, y los competidores/medios que devolvió WebSearch.
  > ⛔ Sin las semillas de Semrush (volumen real) ni las de GSC (lo que ya trae tráfico).
- [x] Clasificación por intención: informacional / comercial / transaccional / navegacional
- [x] Priorización por **volumen × dificultad × cercanía a ingreso** — ✅ con datos reales
- [x] Clustering semántico → pilar + satélites
- [ ] **Marcado de qué keywords disparan AIO** ← inventario separado a partir de aquí
  > ⚠️ **No resuelto y con datos en conflicto.** El panel de Semrush del 11-ago dice
  > **"AI Overviews 0%"**; el `domain_rank` del mismo día por API decía **7 keywords con AIO**.
  > No se puede determinar cuál es correcto con lo disponible. **No se afirma ninguno.**
  > Se necesita el filtro `SERP Features → AI Overview` en la vista de Positions.

### Clusters priorizados

> **Reordenados 2026-08-11** tras cruzar Semrush con el baseline de citación. El orden ya no
> es solo cercanía a ingreso: ahora pesa **dónde estamos perdiendo**.

| # | Cluster | Query principal | Intención | Vol. | KD | Pos. | Citación IA | Pilar |
|---|---|---|---|---|---|---|---|---|
| 1 | **Restaurante local** | "sabores del pacifico" | Transaccional | **880** | 36 | **7** | 50% | `/restaurante/` |
| 2 | **Carta y platos** | "arroz putiao" | Informacional | s/d | s/d | — | 50% ⚠️ | `/menu/` |
| 3 | **Experiencias B2B** | "chef privado evento bogotá" | Transaccional | s/d | s/d | — | **0%** | `/actividad/` |
| 4 | **La cocina como saber** | "qué es la cocina afro-pacífica" | Informacional | s/d | s/d | — | **0%** | `/investigacion/` |
| 5 | **El libro** | "sabores de resistencia" | Comercial | s/d | s/d | — | 100% | `/libro/` |
| 6 | **El chef (entidad)** | "rey guerrero" | Navegacional | **1.600** | 32 | **1** | 100% | `/rey-guerrero/` |

> **Keywords con dato confirmado:** "rey guerrero" (1.600 · KD 32 · pos. 1 · 752 visitas),
> "restaurante rey guerrero" (320 · KD 29 · pos. 1), **"sabores del pacifico" (880 · KD 36 ·
> pos. 7)**, "restaurante el rey" (260 · KD 30 · pos. 2), "sabor pacifico" (90 · KD 31 · pos. 4).
> `s/d` = el plan gratuito no permitió llegar a esas keywords; **no se inventan volúmenes**.

### 🎯 Las tres apuestas que salen de cruzar los dos datasets

**1 · "sabores del pacífico" — el mayor quick win puro**
Volumen 880, KD 36, **posición 7**. Es la keyword no-marca más grande del inventario y ya
está a un empujón de la página 1. Además es exactamente el nombre del libro, así que el
trabajo sirve a dos clusters. Hoy la sirve la home, no una página dedicada.

**2 · El cluster B2B (0% de citación) — el mayor retorno por conversión**
Cinco páginas de experiencias con schema `Service`+`Offer`+`FAQPage`, y **cero** presencia en
las respuestas. Los motores recomiendan Take a Chef, UpChef y Mesa Servida. Gemini incluso
*sabe* que Rey Guerrero ofrece "chef en casa" pero no lo recupera al preguntar por ello:
es un fallo de **recuperación**, no de conocimiento. Señal de que las páginas no responden
literalmente la pregunta en su apertura.

**3 · Los platos sin URL propia — donde la ausencia se vuelve desinformación**
"Arroz putiao" es plato de carta y ChatGPT afirma que es **comida china-peruana**. El hueco
no es neutro: se llena con una respuesta equivocada. Mismo riesgo abierto en "viche"
(Gemini cita Wikipedia) y "cocina afro-pacífica" (nadie). Cada plato insignia sin página
es una pregunta que otro está respondiendo por Rey Guerrero.

**Satélites por cluster:**

```
1 · RESTAURANTE LOCAL → /restaurante/            [33 kw en local pack: el activo más fuerte]
      /menu/                    → "carta del restaurante"
      /contacto/                → "reservas / cómo llegar"
      ⚠ HUECO: no hay página de "cómo llegar / parqueadero / horarios" autónoma

2 · CARTA Y PLATOS → /menu/
      ⚠ HUECO GRANDE: cada plato insignia debería ser indexable por sí solo.
        "arroz putiao", "encocado", "ceviche 7 pecados", "sopa 7 potencias",
        "langostinos moja calzón", "arroz doña bella" — hoy viven dentro de /menu/
        sin URL propia. Son queries informacionales con intención de descubrimiento.

3 · EXPERIENCIAS B2B → /actividad/                [mayor ingreso por conversión]
      /experiencias/cena-privada/
      /experiencias/taller-cocina-ancestral/
      /experiencias/conferencia-diaspora/
      /experiencias/expedicion-pacifico/
      /experiencias/consultoria-cultural/

4 · LA COCINA COMO SABER → /investigacion/         [cluster GEO: máxima citabilidad]
      ⚠ HUECO: "viche" es un término con demanda propia y sin página. El sitio lo
        menciona en /restaurante/ y /menu/ pero no lo explica como concepto.
      ⚠ HUECO: "piangua", "cocina afro-pacífica", "soberanía alimentaria"

5 · EL LIBRO → /libro/
      /investigacion/           → el trabajo de campo detrás del libro
      /prensa/                  → cobertura del premio

6 · EL CHEF (ENTIDAD) → /rey-guerrero/
      /rey-guerrero/diplomacia/<país>/  × 16   [refuerzan entidad, no tráfico]
      /prensa/
```

> **Nota de arquitectura:** las 16 páginas de diplomacia son un activo de **entidad**, no de
> tráfico — construyen el consenso "Rey Guerrero = embajador gastronómico de Colombia" que
> los modelos necesitan (§ 0.4). No se deben medir por sesiones.

---

## 0.3 · Mapa de queries conversacionales (GEO)

**Prioridad a comparativas y preguntas directas** — disparan AIO el 95,4% y 85,9% del tiempo.

- [ ] 20–40 preguntas naturales por cluster
  > ⚠️ **Parcial:** se redactaron **48 preguntas** priorizadas sobre los 6 clusters, no 20–40
  > por cluster (serían 120–240). Se priorizó la calidad y la cobertura de los clusters con
  > ingreso más cercano. **La expansión completa queda pendiente** — y conviene hacerla
  > *después* del baseline, para no escribir 200 preguntas que no sabemos si mueven algo.
- [ ] Baseline de citación ejecutado → ver `baseline-citacion.md`
  > ⚠️ **PARCIAL — ejecutado por Juan 2026-08-11.** 22 de 120 ejecuciones (18%): 11 queries ×
  > **ChatGPT y Gemini** × 1 corrida. Faltan Perplexity, Google AI Mode y las corridas 2 y 3.
  > **Tasa de citación: 10/22 = 45%.** Es señal fuerte, no medida estable — no se marca el
  > checkbox hasta completar la ronda. Resultados completos en `baseline-citacion.md`.
- [x] Gap analysis completado — con los datos de la ronda parcial

  > ### El gap, en una línea
  > **Donde hay prensa, citación 100%. Donde la única fuente sería el sitio propio, 0%.**
  >
  > | Cluster | Citación | Diagnóstico |
  > |---|---|---|
  > | 5 · El libro | **100%** | Vive de Semana / El Espectador. Ni un motor cita `/libro/` |
  > | 6 · El chef | **100%** | Vive de prensa y de `lafuriadellibro.com` |
  > | 1 · Restaurante | 50% | ChatGPT lo pierde en "**mejor** restaurante" y en "pescado fresco" |
  > | 2 · Platos | 50% | ChatGPT dice que el **arroz putiao es comida china** |
  > | 3 · **Experiencias B2B** | **0%** | 5 páginas con schema completo, invisibles |
  > | 4 · **Cocina como saber** | **0%** | 12 años de investigación, cero citación |
  >
  > **Tres gaps accionables, por orden de retorno:**
  >
  > 1. ⭐ **ChatGPT no cita `reyguerrero.co` ni una vez** en 11 respuestas — solo llega a la
  >    marca vía Tripadvisor, El Tiempo, Semana y Reddit. Gemini **sí** cita el sitio.
  >    Hipótesis: **Bing Webmaster nunca configurado** (el protocolo avisa: "Bing alimenta
  >    ChatGPT y Copilot"). Verificable en 1 minuto con `site:reyguerrero.co` en Bing.
  > 2. ⭐ **Hueco de contenido = alucinación.** No existe respuesta autorizada a "¿qué es el
  >    arroz putiao?" → ChatGPT la rellena con chifa china-peruana. Mismo patrón latente en
  >    "viche" (Gemini cita **Wikipedia**, no a nosotros) y "cocina afro-pacífica" (nadie).
  > 3. ⭐ **Tripadvisor hace daño activo**: es la fuente #1 que ChatGPT cita, la ficha no está
  >    reclamada, muestra 4,1/5 (vs. 4,5 en Google y Restaurant Guru) y de ahí sale la
  >    objeción "opiniones divididas sobre precios y horarios" que ChatGPT repite.
- [x] Fuentes recurrentemente citadas en el sector identificadas (objetivos de PR digital)

### Queries conversacionales priorizadas

**Cluster 1 · Restaurante local** (transaccional — las 10 del baseline inicial ⭐)
1. ⭐ ¿Dónde puedo comer comida del Pacífico colombiano en Bogotá?
2. ⭐ ¿Cuál es el mejor restaurante de comida del Pacífico en Bogotá?
3. ⭐ ¿Dónde comer pescado fresco en Bogotá?
4. ¿Qué restaurantes afrocolombianos hay en Bogotá?
5. ¿Dónde probar viche en Bogotá?
6. Restaurantes de comida de mar en el barrio El Lago, Bogotá
7. ¿Qué restaurante de Bogotá tiene cocina del Chocó?
8. ¿Dónde almorzar comida típica del Pacífico en Bogotá un domingo?

**Cluster 2 · Carta y platos** (descubrimiento)
9. ⭐ ¿Qué es el arroz putiao?
10. ¿Qué es un encocado y de dónde viene?
11. ¿Qué lleva un ceviche del Pacífico colombiano?
12. ¿Cuáles son los platos típicos del Pacífico colombiano?
13. ¿Qué es la piangua y cómo se cocina?
14. Diferencia entre ceviche peruano y ceviche del Pacífico colombiano

**Cluster 3 · Experiencias B2B** (mayor ingreso)
15. ⭐ ¿Cómo contratar un chef privado para un evento en Bogotá?
16. ⭐ ¿Quién ofrece cenas privadas con chef en Bogotá?
17. ¿Dónde hacer un taller de cocina tradicional colombiana en Bogotá?
18. ¿Qué chef colombiano da conferencias sobre gastronomía y cultura?
19. Chef para evento corporativo con enfoque cultural en Colombia
20. ¿Quién hace consultoría gastronómica de cocina tradicional en Colombia?

**Cluster 4 · La cocina como saber** (máxima citabilidad GEO)
21. ⭐ ¿Qué es la cocina afro-pacífica colombiana?
22. ⭐ ¿Qué es el viche y por qué es importante?
23. ¿Cuál es el origen de la cocina del Pacífico colombiano?
24. ¿Qué ingredientes se usan en la cocina del Pacífico colombiano?
25. ¿Qué es la soberanía alimentaria en el Pacífico colombiano?
26. ¿Quiénes son las guardianas del fogón?
27. ¿Cómo se hace el viche curao?
28. ¿Qué papel tuvo la diáspora africana en la cocina colombiana?
29. ¿Qué es el arrechón y el tomaseca?

**Cluster 5 · El libro**
30. ⭐ ¿Cuál es el mejor libro de cocina afrocolombiana?
31. ¿Qué libro ganó el Gourmand World Cookbook Award 2025?
32. ¿Dónde comprar "Sabores de Resistencia"?
33. ¿De qué trata el libro "Sabores de Resistencia"?
34. Libros sobre cocina del Pacífico colombiano

**Cluster 6 · El chef (entidad)**
35. ⭐ ¿Quién es Rey Guerrero?
36. ⭐ ¿Cuáles son los chefs más importantes de Colombia?
37. ¿Qué chef representa la cocina afrocolombiana?
38. ¿Qué chef colombiano ha cocinado en más embajadas?
39. ¿Quién es el chef del Pacífico que ganó un premio mundial?
40. Chefs afrocolombianos reconocidos internacionalmente

**Comparativas** (95,4% de disparo de AIO — máxima prioridad de formato)
41. ⭐ Rey Guerrero vs Petronio Cocina de Autor
42. Mejores restaurantes del Pacífico en Bogotá comparados
43. ¿Qué restaurante de comida del Pacífico es mejor para un evento corporativo?
44. Rey Guerrero vs Pescador Bogotá
45. ¿Cuál es la diferencia entre cocina del Caribe y del Pacífico colombiano?
46. ¿Vale la pena ir a Rey Guerrero en Bogotá?
47. ¿Qué restaurante del Pacífico en Bogotá es más auténtico?
48. Precios de restaurantes de comida del Pacífico en Bogotá

> ⭐ = las 10 recomendadas para el baseline inicial. Cubren los 6 clusters y mezclan
> transaccional local, informacional puro y comparativa.

### Fuentes que los motores citan en este sector

> Evidencia: 3 búsquedas ejecutadas 2026-08-11 con WebSearch, sobre las queries
> "mejores restaurantes cocina del Pacífico colombiano en Bogotá", la marca, y la entidad.
> El protocolo acierta: **ninguna de las fuentes citadas es un competidor.**

| Fuente | Aparece en | Frecuencia | ¿Alcanzable? |
|---|---|---|---|
| **Tripadvisor** | "mejores restaurantes…" (1.º resultado) | Alta | ✅ **Ya presente** — ficha "Rey Guerrero Sabor Pacifico", 4,0★. Alcanzable: gestionar la ficha |
| **El Tiempo** (gastronomía) | listicles de restaurantes | Alta | ✅ **Ya presente** — cobertura previa. Alcanzable vía prensa |
| **visitbogota.co** | "sabores del Pacífico en Bogotá" | Media | ⚠️ **AUSENTE** — cita a un competidor, no a Rey Guerrero. **Objetivo prioritario de PR** |
| **colombia.com** | "restaurantes comida del Pacífico" | Media | ✅ Ya presente |
| **Restaurant Guru** | agregador de reseñas | Media | ✅ Ya presente (4,5★) |
| **Semana** | libro y premio | Media | ✅ Ya presente |
| **Infobae Colombia** | perfil del chef ×2 artículos | Alta | ✅ Ya presente |
| **La República** | premio Gourmand | Media | ✅ Ya presente |
| **Revista Diners** | perfil + recetas | Media | ✅ Ya presente |
| **Revista La Barra** (HORECA) | turismo gastronómico | Media | ✅ Ya presente — medio sectorial, alto valor B2B |
| **El País (Cali)** | perfil del chef | Media | ✅ Ya presente |
| **El Nuevo Siglo** | premio | Baja | ✅ Ya presente |
| **Las2Orillas** | Francia Márquez | Baja | ✅ Ya presente |
| **Wikipedia** | — | — | ⛔ **NO EXISTE** — ver § 0.4 |
| **Wikidata** | — | — | ⛔ **NO EXISTE** — ver § 0.4 |

> **Conclusión de este bloque:** el problema de Rey Guerrero **no es falta de prensa**. La
> cobertura es amplia y de calidad (Semana, Infobae, El Tiempo, La República, NYT citado).
> El hueco está en las **superficies estructuradas** que los modelos usan para construir la
> entidad (Wikidata, Wikipedia) y en los **listicles de destino turístico** (visitbogota.co),
> que es donde un turista pregunta y donde hoy aparece la competencia.

---

## 0.4 · AUDITORÍA DE ENTIDAD ⭐ bloque de mayor palanca

> **Por qué:** geoSurge — los modelos buscan con nombre de marca el 55,7% de las veces para
> marcas de su "top 10 mental" vs. 17,4% para las de fuera (ratio 3,2×). Si la marca no está
> en la memoria del modelo, optimizar la página no sirve: el modelo nunca teclea su nombre.
> *(Los autores advierten: correlación, no causalidad.)*

- [ ] **Test de memoria del modelo** — "¿cuáles son los mejores restaurantes de cocina del Pacífico en Bogotá?" ×3 por motor
  > ⚠️ **PARCIAL** — 1 corrida en 2 motores (Juan, 2026-08-11). Faltan Claude, Perplexity y
  > las corridas 2 y 3.

| Motor | Run 1 | Run 2 | Run 3 | ¿Aparece la marca? |
|---|---|---|---|---|
| ChatGPT | ⚠️ **Degradado** — mencionado al final, fuera del top 5. Ninguna de sus 5 categorías ("mejor experiencia", "calidad/precio", "tradicional"…) es para Rey Guerrero. Cita Tripadvisar 4,1/5 y "opiniones divididas sobre precios y horarios". **Petronio se lleva el 🏆** | — | — | ⚠️ Sí, pero **fuera del top mental** |
| Gemini | ✅ **#2**, tras Pescao. Descripción correcta y rica ("biche, pipilongo, poleo" — los tres verificados en el sitio) | — | — | ✅ Sí, dentro del top |
| Claude | — | — | — | pendiente |
| Perplexity | — | — | — | pendiente |

> ### Lectura del test
> **Gemini sí tiene a Rey Guerrero en su "top mental"; ChatGPT no.** ChatGPT lo conoce
> (lo menciona) pero no lo considera al recomendar — lo coloca después de armar su ranking,
> como nota al pie con una objeción de precio incorporada.
>
> Encaja con el hallazgo mayor del baseline: ChatGPT nunca lee `reyguerrero.co`, así que su
> opinión sobre la marca es **exactamente la de Tripadvisor** — la ficha sin reclamar, con la
> nota más baja de las tres plataformas públicas. **No es un problema de posicionamiento del
> sitio: es un problema de qué fuente está hablando por la marca.**
>
> Contraste útil: en la búsqueda web clásica (WebSearch, mismo día) Rey Guerrero **sí sale
> primero**. La marca gana en búsqueda tradicional y pierde en recomendación generativa.

- [x] **Inventario de presencia de entidad** — WebSearch, 2026-08-11

| Superficie | ¿Existe? | URL | Consistente | Acción |
|---|---|---|---|---|
| Wikipedia | ⛔ **NO** | — | — | **Crear.** Hay notabilidad de sobra: premio mundial, NYT, 25 países, cobertura en Semana/Infobae/El Tiempo |
| Wikidata | ⛔ **NO** | — | — | ⭐ **PRIORIDAD 1.** Es la superficie que más pesa en el consenso de entidad y la más fácil de crear |
| Google Business Profile | ⚠️ probable | no verificado | ⚠️ nombre difiere | **Verificar propiedad.** 33 kw en local pack sugieren que existe y funciona |
| LinkedIn | ✅ SÍ | `linkedin.com/in/rey-guerrero-37401170/` | ⚠️ "Rey Guerrero Sabor Pacifico" | Ya en `sameAs` ✅ |
| Instagram | ✅ SÍ | `@reyguerreropg` | ✅ | Ya en `sameAs` ✅ |
| Facebook | ✅ SÍ | `@reyguerreropg` | ✅ | Ya en `sameAs` ✅ |
| TikTok | ✅ SÍ | `@reyguerreropg` | ✅ | Ya en `sameAs` ✅ |
| YouTube | ⛔ **sin canal propio** | — | — | **No va en `sameAs`.** Hay vídeos de terceros (Telepacífico) *sobre* la marca — eso es `subjectOf`/mención, no `sameAs`, que es solo para perfiles propios. Tampoco aplica a Platform Properties |
| Tripadvisor | ✅ SÍ | ficha activa, 4,0★ | ⚠️ "Rey Guerrero Sabor Pacifico" | **Añadir a `sameAs`.** Es la fuente #1 citada del sector |
| Restaurant Guru | ✅ SÍ | 4,5★ | ⚠️ nombre a verificar | Añadir a `sameAs` |
| Crunchbase | ⛔ NO | — | — | No aplica (no es startup) |
| Medios de nicho | ✅ fuerte | Revista La Barra, Diners, SaborUSA | ✅ | Mantener |

- [x] **Consistencia NAP** (nombre / dirección / teléfono) en todas las superficies
  > ⚠️ **HALLAZGO CRÍTICO — el sitio no es consistente ni consigo mismo.**
  >
  > Los tres nodos `Restaurant` del schema comparten el **mismo `@id`**
  > (`https://reyguerrero.co/#restaurant`) — es decir, declaran ser **la misma entidad** —
  > pero se describen distinto en cada página:
  >
  > | Página | `name` | `telephone` |
  > |---|---|---|
  > | `index.html` | `Rey Guerrero` | **`+57-315-852-2818`** ← el de **eventos** |
  > | `menu/index.html` | `Rey Guerrero` | `+57-314-391-2998` ← el de reservas |
  > | `restaurante/index.html` | **`Rey Guerrero — Sabor Pacífico`** | `+57-314-391-2998` |
  >
  > Un parser que fusione por `@id` recibe datos contradictorios sobre la misma entidad.
  > Y la home —la página más rastreada— publica como teléfono principal del restaurante
  > **la línea de eventos**, no la de reservas que declara el propio `llms.txt`.
  >
  > **Divergencias externas** (WebSearch): la marca aparece como **"Rey Guerrero"** (web),
  > **"Rey Guerrero Sabor Pacifico"** (Tripadvisor, LinkedIn) y **"Rey Guerrero Pescadería
  > Gourmet"** (prensa). Tres nombres para un negocio.
  >
  > **Dirección:** ✅ consistente — `Calle 77 #14-24` en las 4 apariciones del schema y en
  > las 44 menciones del sitio. Sin divergencias.
  >
  > **✅ RESUELTO 2026-08-11.** Juan decidió: nombre canónico **"Restaurante Rey Guerrero"**,
  > teléfono canónico **`+57-315-852-2818`** (eventos). Los 3 nodos `Restaurant` quedaron
  > unificados; la línea de reservas se preservó como `contactPoint` tipado. Verificado con
  > diff semántico que no cambió nada más del schema.
  > **Sigue pendiente fuera del repo:** propagar el nombre a GBP, Tripadvisor y LinkedIn.

- [x] **Auditoría `sameAs`** — ¿el schema `Organization` enlaza todos los perfiles reales?
  > Estado: `sameAs` presente en home, `contacto/`, `restaurante/`, `rey-guerrero/` con
  > 4 perfiles: Instagram, Facebook, TikTok, LinkedIn. **Todos correctos y verificados.**
  > **Faltan:** Tripadvisor (fuente #1 del sector), Restaurant Guru, YouTube (si existe),
  > Wikidata (cuando se cree). Ninguno es inventable — se añaden al confirmarlos.

- [x] **Plan de menciones a 6 meses** ← este es el entregable, no un checklist on-page

> **⚠️ REORDENADO 2026-08-11** tras el baseline. El plan original ponía Wikidata primero.
> El dato lo cambió: **Tripadvisor es más urgente**, porque no es una superficie ausente
> —es una superficie **activa en contra**. Es la fuente #1 que ChatGPT cita, no está
> reclamada, y de ella sale la objeción de precio que el motor repite al recomendar.

| Mes | Objetivo | Tipo | Responsable |
|---|---|---|---|
| **1** | ⭐ **Reclamar Tripadvisor** + renombrar a "Restaurante Rey Guerrero" + trabajar la nota (4,1 vs. 4,5 en Google). **Y verificar la hipótesis de Bing** (`site:reyguerrero.co`): si está poco indexado, dar de alta Bing Webmaster + sitemap + IndexNow **el mismo día** | Entidad + elegibilidad | Cliente + c6n |
| **2** | **Crear ítem en Wikidata** (chef + restaurante + libro premiado, con referencias a Semana, Infobae, La República y NYT). Propagar "Restaurante Rey Guerrero" a GBP, LinkedIn y Facebook | Entidad estructurada | c6n + cliente |
| **3** | **PR dirigido a `visitbogota.co`** — es la fuente que Gemini cita para recomendar a Pescao y Pescador, y donde Rey Guerrero no está. Ángulo: premio mundial + turismo gastronómico | PR digital | Cliente + c6n |
| **4** | **Presencia gestionada en Reddit** — es la fuente **#1** del sector en el panel de AI Search (5 menciones) y la citaron ambos motores. No spam: participación real en r/Bogota y r/Colombia sobre cocina del Pacífico | Comunidad | Cliente |
| **5** | **Borrador de Wikipedia** apoyado en las fuentes ya existentes. Notabilidad sobrada (Gourmand, NYT, 25 países); el riesgo es el tono, no las fuentes. **Acuerdo de enlace recíproco con la editorial** (`reyguerrerosaboresderesistencia.co`) dividiendo intención: ellos "comprar", nosotros "qué es" | Entidad + alianzas | Redactor externo + c6n |
| **6** | **Ronda 2 del baseline, completa** (4 motores × 3 corridas = 120) y comparación contra la ronda 1. Ajustar según qué movió la aguja | Medición | Cliente + c6n |

> **Racional del nuevo orden:** una superficie que habla mal de ti pesa más que una superficie
> donde no estás. Tripadvisor y Bing son las dos palancas que explican por qué **ChatGPT no
> te recomienda pese a conocerte** — y ambas se resuelven en días, no en meses. Wikidata sigue
> siendo la palanca estructural de fondo, pero no es la que está sangrando hoy.

---

## 0.5 · Líderes de sector

- [x] Top 5 competidores orgánicos (Semrush, no intuición) — ✅ 2026-08-11, captura de Juan
- [x] Top 3 "citados por IA" ← **casi nunca coinciden con los anteriores. Esa brecha es la oportunidad.**
- [ ] Análisis por competidor
  > Parcial: tenemos volumen y solape, pero no arquitectura de URLs, schema ni CWV de cada uno.
- [x] Matriz de diferenciación

### Competidores orgánicos según Semrush (123 en total, top 10)

| Dominio | Com. | Common kw | SE kw | Tráfico | ¿Real? |
|---|---|---|---|---|---|
| **pescao.com.co** | 19% | 7 | 97 | 184 | ✅ **Sí** — y además **citado por Gemini** |
| vallesalado.com | 16% | 1 | 8 | 34 | ❌ ruido |
| **lafuriadellibro.com** | 14% | 1 | 15 | 6 | ⚠️ **No es competidor: es FUENTE** (ver abajo) |
| **reyguerrerosaboresderesistencia.co** | 11% | 1 | 4 | 60 | 🤝 **Aliado** — editorial del libro |
| metro.rest | 11% | 1 | 23 | 42 | ❌ ruido |
| herrerosrestaurante.com | 8% | 1 | 72 | 376 | ❌ ruido (solape por "guerrero"/"herreros") |
| reyparrillero.com.co | 8% | 1 | 10 | 9 | ❌ ruido (solape por "rey") |
| **pacific.com.co** | 6% | 3 | 180 | **1.300** | ✅ Sí — 1,3× nuestro tráfico |
| **imperiodelpacifico.com** | 6% | 2 | 250 | 799 | ✅ **Sí** — y **citado por ChatGPT** |
| historiasdelabiblia.org | 5% | 1 | 441 | 2 | ❌ ruido (solape por "rey") |

> ### ✏️ Corrección a mi lectura inicial
> Al ver esta tabla por primera vez descarté `lafuriadellibro.com` y `pescao.com.co` como
> ruido. **Me equivoqué en ambos**, y el baseline lo demuestra:
> - **`pescao.com.co`** es citado por Gemini como referente del Pacífico en Bogotá. Es el
>   competidor real más fuerte en solape (7 keywords comunes).
> - **`lafuriadellibro.com`** no es competidor: es la **fuente de la que Gemini construye la
>   biografía de Rey Guerrero** (año de nacimiento, fundación del restaurante en 2010, chef
>   internacional desde 2016). Es un activo de entidad de un tercero.
> - **`imperiodelpacifico.com`** es citado por ChatGPT como "El Imperio del Pacífico".
>
> La lección metodológica: un solape bajo de keywords no significa irrelevancia cuando el
> inventario propio es pequeño (73 kw) y está dominado por la marca. Hacía falta cruzar
> Semrush con el baseline para separar el ruido de la señal.

### 🤝 `reyguerrerosaboresderesistencia.co` — aliado, no competidor

Confirmado por Juan (2026-08-11): **no es un dominio propio**, es de la **editorial del
libro** y está enfocado en su venta. 4 keywords, 60 visitas/mes.

**Implicaciones:**
- No es canibalización de marca en sentido estricto, pero **sí compite por "sabores de
  resistencia"**, que es la query del cluster 5.
- En el baseline, ChatGPT y Gemini citan el libro al **100%** — pero **ninguno cita
  `reyguerrero.co/libro/`**. Citan a Semana, El Espectador y olimpicastereo.
- **Acción recomendada:** acordar con la editorial un enlace recíproco y una división
  explícita de intención — la editorial se queda con "comprar / dónde comprar", y
  `reyguerrero.co/libro/` con "qué es / de qué trata / por qué ganó". Hoy ninguno de los dos
  se lleva la citación.

### Los citados por IA (baseline 2026-08-11) — **la lista que de verdad importa**

| # | Competidor | Citado por | Vía | ¿En Semrush? |
|---|---|---|---|---|
| 1 | **Petronio Cocina de Autor** | **ChatGPT #1 en "mejor"** + Gemini #1 | Tripadvisor | ⛔ **NO aparece** |
| 2 | **Pescao / Pescador** | Gemini #1 y #2 | **visitbogota.co** | ✅ sí (19%, el más alto) |
| 3 | **Atikoo del Pacífico** | Gemini, ×2 respuestas | atikoo.co, Blu Radio | ⛔ **NO aparece** |
| 4 | El Rincón del Pacífico | ChatGPT ×3 | Google/reseñas | ⛔ NO |
| 5 | El Imperio del Pacífico | ChatGPT ×2 | reseñas | ✅ sí (6%) |

> **La brecha, ahora con dato:** los dos competidores más citados por IA —**Petronio** y
> **Atikoo**— **no aparecen en la lista de competidores orgánicos de Semrush**. Y el que sí
> aparece primero en Semrush (`pescao.com.co`) es también el que ocupa `visitbogota.co`.
>
> El protocolo predice esto y aquí queda confirmado: optimizar contra la lista de Semrush
> habría dejado fuera justo a quien te está ganando la respuesta. **Petronio es el rival a
> batir en el espacio generativo**, no en el orgánico.

### Matriz de diferenciación

**Commodity — lo dice todo el sector (NO repetir, Google penaliza el contenido reciclado):**
- "Sabores auténticos del Pacífico" / "cocina tradicional del litoral"
- "Pescados y mariscos frescos", "encocados", "arroz con coco", "patacones"
- "Respeto por el producto y el territorio"
- "Recetas ancestrales" usado como adjetivo decorativo, sin fuente ni comunidad concreta

**Hueco — no lo dice nadie (nuestro ángulo):**
- ⭐ **El único con un libro premiado como el mejor del mundo en su categoría** (Gourmand
  2025). Ningún competidor tiene un activo editorial, y menos uno con premio internacional.
- ⭐ **Diplomacia gastronómica documentada país por país** — 16 misiones oficiales con
  Cancillería y embajadas. Es un activo de autoridad que nadie más puede replicar.
- ⭐ **Investigación de campo real y citable** — 12 años, 6 municipios, un documental. Los
  competidores dicen "ancestral"; aquí hay metodología, comunidades y nombres propios
  (Nidia, Esperanza, Isabel — las guardianas del fogón).
- ⭐ **El viche como eje explicado**, no como ítem de carta: cata guiada de 6 variedades con
  productoras nombradas (Mano de Buey, Canao, Positivo, Fragua Malí). Nadie explica el viche.
- ⭐ **Trazabilidad de la receta a la comunidad** — cada plato tiene origen atribuido. Es
  exactamente la "cita textual atribuida" que la capa GEO premia (§ 2.6).

> **Traducción a acción:** el ángulo diferencial ya existe en el negocio y **ya está escrito
> en el sitio**. El problema no es de posicionamiento de marca — es que ese material no está
> estructurado como respuesta a las preguntas que la gente hace (§ 0.3), ni capturado en
> featured snippets (0 de 50 PAA).

---

## 0.6 · Business intelligence del cliente

> **Contexto que justifica esta fase:** 6sense (n=4.000+) — el 94% de los grupos de compra ya
> tienen proveedor favorito ANTES del primer contacto comercial, y ese favorito gana el deal
> el 77% de las veces. G2 — el 29% de decisores B2B empieza la investigación de vendors en
> LLMs más que en Google. La venta se gana o se pierde antes de que suene el teléfono.

- [ ] Documentos recopilados (brief comercial · propuestas · presentaciones · FAQs · transcripciones · reseñas · tickets)
  > ⛔ **BLOQUEADO — se necesita acción del cliente.** Lo único disponible en el repo es
  > `plan-rey-guerrero.md` (estrategia de build, no inteligencia comercial).
- [ ] **Entrevista de 60 min con quien vende** — no con el CEO: con quien está en la calle
  > ⛔ **BLOQUEADO.** Fecha: — · Persona: —
  > **Recomendación:** la persona correcta aquí es **Claudia Peláez ("Doña Bella")**, que
  > atiende el salón, o quien gestione el WhatsApp de reservas (+57 314 391 2998) y el de
  > eventos (+57 315 852 2818). Son quienes oyen las objeciones reales.

### Extracción

**Objeciones reales:**
- ⛔ Pendiente de la entrevista. **No se inventan** (regla `CLAUDE.md` #4).

**Vocabulario del cliente** (el suyo, no el del marketing):
- Señal parcial observable en el sitio y la prensa, **a confirmar en la entrevista**:
  "sazón", "fogón", "guardianas", "viche curao", "arrecho", "moja calzón", "putiao".
  Es vocabulario de origen, no de marketing — activo real si se usa en las respuestas directas.

**Cifras propias** (oro — nadie más las tiene):
- 392 páginas · 52 preparaciones (una por semana del año) — del libro
- 12 años de investigación · 6 municipios del Pacífico
- 25 países · 16 misiones diplomáticas documentadas
- Gourmand World Cookbook Awards 2025, Best in the World, categoría literatura y cultura
  gastronómica afroamericana
- ⚠️ **Faltan las del negocio**: ticket medio, nº de cubiertos/día, tasa de repetición,
  origen de las reservas, conversión de WhatsApp. **Pedir al cliente.**

**Casos con resultado:**
- ⛔ Pendiente. Los eventos diplomáticos están documentados como cobertura, no como caso
  con resultado medible. Un caso B2B real (evento corporativo con nº de asistentes y
  resultado) sería material de altísimo valor para el cluster 3.

---

## ❓ PREGUNTAS ABIERTAS PARA EL CLIENTE

> **Actualizado 2026-08-11 con las respuestas de Juan.** Instrucciones detalladas para lo que
> sigue pendiente: `.protocolo/INSTRUCCIONES-CLIENTE.md`

### ✅ RESUELTAS

1. ✅ **Nombre canónico: "Restaurante Rey Guerrero"** (Juan, 2026-08-11).
   **Aplicado en schema:** los 3 nodos `Restaurant` (home, `menu/`, `restaurante/`) unificados.
   `Organization` se deja como **"Rey Guerrero"** a propósito — es la entidad marca/autor
   (publisher del libro), distinta del local. Si se quiere igualar, decirlo.
   **Pendiente fuera del repo:** propagar a Google Business Profile, Tripadvisor y LinkedIn,
   que hoy dicen "Rey Guerrero Sabor Pacifico".
2. ✅ **Teléfono canónico del restaurante: `+57-315-852-2818`** (línea de eventos, confirmado
   por Juan). Unificado en los 3 nodos. La línea de reservas (`+57-314-391-2998`) **no se
   pierde**: se añadió como `contactPoint` tipado (`contactType: "reservations"`) para que
   siga siendo dato estructurado. Los botones de WhatsApp visibles no se tocaron.
4. ✅ **YouTube: no hay canal propio.** Existen vídeos *sobre* Rey Guerrero de terceros
   (Telepacífico y otros).
   > ⚠️ **Importante — no van en `sameAs`.** `sameAs` es solo para perfiles que la entidad
   > controla; meter vídeos de terceros ahí es una señal incorrecta que confunde al parser.
   > La forma correcta de aprovecharlos es `subjectOf` / menciones, o simplemente citarlos
   > desde `/prensa/`. **Tampoco aplica** dar de alta YouTube en Platform Properties.
7. ✅ **Entrevista: Claudia Peláez.** Guion de 6 preguntas en `INSTRUCCIONES-CLIENTE.md` § C.

10. ✅ **`reyguerrerosaboresderesistencia.co` es de la editorial del libro**, no un dominio
    propio (Juan, 2026-08-11). No es canibalización — es un aliado. Ver § 0.5.
5. ✅ **Semrush entregado** (capturas, plan gratuito). Datos incorporados en § 0.1, § 0.2 y § 0.5.
6. ⚠️ **Baseline ejecutado parcialmente** — 22/120 (ChatGPT y Gemini, 1 corrida). Ver
   `baseline-citacion.md`. Suficiente para decidir; insuficiente para declarar mejoras luego.

### ✅ RESUELTAS EN LA SEGUNDA RONDA (2026-08-11)

12. ✅ **`/uncategorized/` devuelve 404** (verificado por Juan). La página ya no existe pero
    **sigue indexada y rankeando** (pos. 8 y 6 en marca). Un 404 hace que Google la suelte con
    el tiempo *perdiendo la señal*; un 301 la consolida. **Aplicado:** `RedirectMatch 301
    ^/uncategorized(/.*)?$ → /` en `.htaccess`, sin anclar el final para barrer toda la rama.
13. ✅ **Verificación de Bing y Google Search Console** — metaetiquetas añadidas al `<head>`
    de la home (`msvalidate.01` y `google-site-verification`). Ver ⚠️ abajo sobre el token de
    Google.
14. ✅ **Fechas resueltas — y con una corrección importante.**
    La cronología real que maneja la página: llegó a **Bogotá en 2001**; fundó un catering
    con Claudia Peláez; **en 2011 abre el restaurante actual** en Calle 77 #14-24.
    > ❌ **Gemini decía "fundado en 2010" y es incorrecto.** El sitio dice 2011 (3 menciones;
    > "2010" no aparece). El error venía de `lafuriadellibro.com` — un tercero — porque el
    > schema no publicaba la fecha.
    > ✅ **Aplicado:** `foundingDate: "2011"` en los 3 nodos `Restaurant`.
    > **Es el caso de manual de por qué esto importa:** un dato que no está en tu schema lo
    > acaba poniendo otro, y puede ponerlo mal. Antes de hoy, la fecha de fundación de Rey
    > Guerrero en los motores de IA era la que dijera una página ajena.
    > ⏳ **`birthDate` (Cali, 1970) no se publica:** el cliente lo confirmó verbalmente pero
    > no está en el sitio, y publicar la fecha de nacimiento de una persona es decisión suya.
15. ✅ **El encocado SÍ está en la carta:** `Pargo Encocado` (112.000) y `Róbalo Encocado`
    (99.000). Los motores acertaban; mi verificación inicial por conteo de menciones fue
    insuficiente. Corregido en `baseline-citacion.md`.
16. ✅ **Tripadvisor:** el cliente confirma que reclamará la ficha.

### ⚠️ AVISO SOBRE EL TOKEN DE GOOGLE SEARCH CONSOLE

El valor entregado (`google-site-verification=xxBK2QrfEJoDDlUjpPiLAv4wS6aT3rzYCMLf_5DT1qc`)
viene en **formato de registro DNS TXT**, no de metaetiqueta HTML. Google emite **tokens
distintos para cada método**, así que la metaetiqueta puede no validar con ese valor.

**Además, el protocolo (§ 2.7) pide explícitamente "propiedad de dominio verificada vía DNS"**
— y eso *solo* se consigue con el registro TXT, no con la metaetiqueta. La propiedad de
dominio cubre todos los subdominios y protocolos; la metaetiqueta solo verifica un prefijo
de URL.

**Recomendación:** usar ese valor como **registro TXT en el DNS** (que es para lo que Google
lo emitió) y dejar la metaetiqueta como respaldo. Si prefiere la vía HTML, pedir en Search
Console el token del método "Etiqueta HTML" y lo cambio.

### ⏳ PENDIENTES

4. ⏳ **GA4** — Juan lo configura al subir al server.
8. ⏳ **Cifras del negocio** — ticket medio, cubiertos/día, origen de reservas.
11. ⏳ **Completar el baseline** — Perplexity, Google AI Mode y las corridas 2 y 3.
17. ⏳ **`site:reyguerrero.co` en Bing** — sigue sin comprobarse. Con Bing Webmaster ya
    verificado, el propio panel dará el dato de indexación directamente.
18. ⏳ **Publicar 1970 y 2010** en `/rey-guerrero/` y en el schema.

---

## ✅ CIERRE DE FASE 0

- [ ] Todo lo anterior completo con evidencia
  > **No.** 5 bloqueos externos documentados arriba. Lo entregable sin esas fuentes está hecho.
- [ ] `npm run gate:0` → exit 0
  > Fallará, y **es correcto que falle** — hay ítems sin evidencia. Regla `CLAUDE.md` #5.
- [ ] Gate firmado en `gates.md`
- [ ] Fase activa actualizada en `CLAUDE.md`
