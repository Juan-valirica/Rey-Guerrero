# UX.md — Rey Guerrero

> Investigación convertida en instrucciones accionables para el agente.
> No es un informe para humanos: es contexto que la IA consume al generar.
> Se actualiza **cuando el agente produce algo subóptimo**, no en una revisión trimestral.

> **Ejecutado 2026-08-11 (Sonnet), Fase 1.** Todo lo que sigue está sourced de datos reales ya
> recogidos en Fase 0 (`00-intel.md`, `baseline-citacion.md`) y de una auditoría del código
> real del sitio — no hay research nuevo con usuarios en este documento. Donde no hay dato real,
> queda marcado como bloqueado, no inventado.

---

## Modelo de usuario

**Quién es:**
⛔ Sin datos de audiencia real — GA4 sin acceso (bloqueado desde Fase 0), sin entrevistas de
venta ni encuestas propias. No se inventa cargo/edad/nivel de expertise sin evidencia.

Única señal real disponible (Semrush, Fase 0): el sitio es **"de marca casi pura"** — 752 de
~1.004 visitas (**75%**) llegan buscando literalmente "rey guerrero" o "restaurante rey
guerrero", ya en posición 1. La mayoría de quien llega **ya sabe quién es** antes de buscar
(se lo contaron, lo vio en prensa, alguien lo recomendó) — no es descubrimiento genérico tipo
"restaurante de mariscos Bogotá". Intención informacional (52 kw · 944 tráfico) y transaccional
(35 kw · 994 tráfico) están casi empatadas — la audiencia se reparte entre "quiero aprender o
confirmar algo" y "quiero reservar ya".

**Pendiente:** research con usuarios reales o acceso a GSC/GA4 para definir cargo/edad/expertise
con evidencia, no con intuición.

**Qué le trae aquí:**
Real, no inventado — las 11 queries del estudio de citación IA (`baseline-citacion.md`),
agrupadas en 6 clusters con tasa de citación medida (ronda parcial, 22/120 ejecuciones, señal
no medida estable):

| Cluster | Pregunta real (ejemplo textual) | Citación |
|---|---|---|
| 1 · Restaurante local | "¿Dónde puedo comer comida del Pacífico colombiano en Bogotá?" | 3/6 · 50% |
| 2 · Carta y platos | "¿Qué es el arroz putiao?" | 1/2 · 50% (ya atacado — ver `/menu/arroz-putiao/`) |
| 3 · Experiencias B2B | "¿Cómo contratar un chef privado para un evento en Bogotá?" | **0/4 · 0%** |
| 4 · La cocina como saber | "¿Qué es el viche y por qué es importante?" | **0/4 · 0%** |
| 5 · El libro | "¿Cuál es el mejor libro de cocina afrocolombiana?" | 2/2 · 100% |
| 6 · El chef (entidad) | "¿Quién es Rey Guerrero?" | 2/2 · 100% |

Patrón confirmado con dato, no opinión: donde existe cobertura de prensa, la citación es del
100%; donde la única fuente posible sería el propio sitio, es del 0%. Los clusters 3 y 4 son
los que traen una pregunta real y sin resolver — y son los peor servidos hoy.

**Qué le hace irse:**
⛔ Sin datos reales de abandono — el export de Cobertura/Consultas de GSC no se ha compartido
todavía; GA4 sin acceso. No se afirma una causa de salida sin medirla.

Fricciones candidatas identificadas en la auditoría de Fase 1 (**hipótesis a validar, no
hechos confirmados**): la inconsistencia visual de `/menu/` (paleta/tipografía propias, ver
`DESIGN.md`), la imagen de compartir por defecto probablemente generada por IA (rompe
confianza justo en el momento de compartir el link — ver `DESIGN.md` § hallazgo), y la
ausencia de propuesta de valor explícita (qué cocina, qué ciudad) en los primeros 5s del hero
de home (`.protocolo/01-uxui.md` § 1.4).

---

## Modelo del mundo

**Contexto de uso:**
⛔ Sin datos reales de dispositivo/sesión (GA4 bloqueado). Inferencia razonable, no dato
medido: el canal de reserva confirmado como estándar del sector — y el que usa este sitio
como CTA secundario del hero — es WhatsApp (`wa.me/...`), lo que sugiere que el momento de
decisión final ocurre a menudo en móvil. No se trata como hecho duro.

**Restricciones reales:**
⛔ Sin transcripciones de venta ni información de compliance, presupuesto o jerarquía de
decisión del negocio. No hay base real para completar este campo — se pregunta al cliente en
vez de inventarlo.

---

## Estándares de interacción

- **Confirmación destructiva:** N/A — el sitio no tiene acciones destructivas (sin contenido
  generado por usuario, sin carrito, sin cuentas).
- **Errores en 2ª persona, sin culpar:** verificado contra el JS real de `/contacto/` (script
  inline en `contacto/index.html`). Los errores de campo (nombre, email…) usan
  `form.reportValidity()` — son los **mensajes nativos del navegador**, el sitio no escribe
  copy propio ahí. Los errores de envío sí son copy propio y **pasan el estándar**: *"Tu
  mensaje no pudo enviarse en este momento. Intenta de nuevo en un minuto o escríbenos por
  WhatsApp."* — 2ª persona, no culpa al usuario, ofrece alternativa concreta.
- **Precios siempre visibles. Nunca "consultar".** ⚠️ Mixto, con una excepción real y
  posiblemente legítima. La carta (`/menu/`) sí muestra precio en cada plato (ej. "Pargo
  Encocado 700 g …"). Pero **4 de las 5 páginas de experiencias** (`taller-cocina-ancestral`,
  `conferencia-diaspora`, `expedicion-pacifico`, `cena-privada`) dicen literalmente **"Precio
  a consultar"** / **"Honorarios a consultar"**. Para paquetes B2B verdaderamente a medida
  (grupo, fecha, alcance variables) puede ser una excepción legítima, no un error — pero es
  exactamente el tipo de regla que este archivo existe para fijar explícitamente.
  **Pendiente de decisión del cliente:** ¿se documenta como excepción aceptada, o se
  reemplaza por un rango ("desde $X")?
- **Formularios: mínimo de campos. Dropdown solo si >7 opciones y el usuario conoce el
  conjunto.** Ver `.protocolo/01-uxui.md` § 1.4 — pasa en general (divulgación progresiva
  real vía `data-show-for`, no cosmética), con un hallazgo puntual: 2 `<select>`
  (`experiencia-tipo`: 5 opciones, `prensa-tipo`: 7) por debajo del umbral que pide este mismo
  estándar, mientras el propio formulario ya resuelve esto bien con chips en el switcher de
  arriba.
- **Prueba social: nombre, cara, empresa y cifra.** Ver `.protocolo/01-uxui.md` § 1.4 —
  confirmado ausente en este formato en todo el sitio. Activo real disponible y sin usar:
  4,1/5 en Tripadvisor (Fase 0), sin reclamar.

---

## Glosario de dominio

| Término | Definición | Sinónimos prohibidos / notas |
|---|---|---|
| **Viche** | Bebida espirituosa tradicional del Pacífico colombiano, destilada artesanalmente, a menudo curada con raíces o hierbas. En el sitio: "cata de viche" en el bar del restaurante; "productoras de viche" citadas como parte de la cadena de conocimiento que Rey documenta (`experiencias/expedicion-pacifico/`). ⚠️ El sitio **usa** el término en 4+ páginas pero **nunca lo define en el body** — coincide exactamente con la query 8 del baseline ("¿Qué es el viche y por qué es importante?"), 0% de citación. Hueco de contenido real, no hipotético. | — |
| **Arroz putiao** | Arroz tradicional del Chocó, plato símbolo de Buenaventura: longaniza ahumada, camarones y langostinos. Definición ya publicada y verificada en `/menu/arroz-putiao/`. | No confundir con "chaufa" / comida china-peruana — desambiguación explícita ya publicada, corrige un error real de ChatGPT detectado en el baseline (Hallazgo 2, cluster 2). |
| **Hierbas de azotea** | Hierbas aromáticas cultivadas en la azotea del restaurante; base de los ajíes y pestos de la casa (junto al de pipilongo). Confirmado en `restaurante/index.html` (FAQ + galería, con foto propia). | — |
| **Guardianas** | Mujeres del Pacífico — cocineras, productoras, portadoras de oficio — que sostienen la tradición culinaria y la transmiten. Aparece como "guardianas del fogón" (`experiencias/expedicion-pacifico/`) y "guardianas del sabor" (`rey-guerrero/`). Misma raíz conceptual que el arquetipo de marca "El Guardián con fuego" (`01-uxui.md` § 1.1) — no se inventó para ese análisis, ya vive en el copy real. | — |
| **Pipilongo** | Hierba/especia de la cocina del Pacífico chocoano, usada en los ajíes y pestos de la casa junto a las hierbas de azotea. Confirmado en `restaurante/index.html`. | ⚠️ Solo verificado el uso culinario en el sitio; no se añade detalle botánico sin fuente propia. |

> Los términos salen del copy real ya publicado, no de una sesión de marketing simulada.
> ⛔ La columna de "qué evitar" en el sentido que pide la plantilla (tono de marca — p. ej.
> ¿"exótico"? ¿"gourmet"?) sigue **sin definir formalmente** — ver `.protocolo/01-uxui.md`
> § 1.1 "Sistema verbal". No se decide aquí; es la misma pieza pendiente en ambos documentos.

---

## Hallazgos de investigación

- Los clusters "Experiencias B2B" (chef privado, eventos) y "La cocina como saber" (viche,
  cocina afro-pacífica) tienen 0% de citación **con demanda real medida** (son preguntas que
  de hecho se hacen) → son los próximos 2 candidatos a página satélite tipo
  `/menu/arroz-putiao/`, con prioridad sobre clusters que ya citan al 100%.
- El 75% del tráfico ya es de marca → el sitio gana más ampliando qué preguntas nuevas puede
  responder (contenido/GEO) que optimizando lo que ya rankea #1.
- El propio formulario de contacto ya demuestra el patrón correcto (chips, no dropdown) en el
  switcher de arriba → aplicar el mismo patrón a los 2 `<select>` internos es consistencia
  interna, no un rediseño nuevo.

---

## Correcciones al agente

| Fecha | Qué generó mal | Regla añadida |
|---|---|---|
| 2026-08-11 | Marqué "fundado en 2010" como verificado citando una fuente de IA externa (Gemini) sin confirmarlo contra texto propio del cliente; el dato real, confirmado luego por el cliente, es 2011. | Nunca marcar un dato biográfico/histórico como verificado solo porque una IA externa lo dice — verificar contra copy propio o pregunta directa al cliente antes de escribir "verificado". |
| 2026-08-11 | Descarté el encocado como plato ausente de la carta a partir de un conteo de menciones insuficiente; sí está publicado (Pargo Encocado, Róbalo Encocado). | Un `grep` con pocas coincidencias no es evidencia de ausencia — verificar contra el archivo real completo antes de afirmar que algo "no está". |
