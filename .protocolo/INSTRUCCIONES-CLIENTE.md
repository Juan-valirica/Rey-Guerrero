# INSTRUCCIONES PARA JUAN — datos que faltan para cerrar Fase 0

> Creado 2026-08-11. Dos tareas: **A) Semrush** (~20 min) y **B) Baseline de citación** (~2–3 h).
> Cuando tengas los resultados, pégalos donde dice cada bloque y avísame.

---

# A · SEMRUSH — 5 informes

**Contexto:** la API está en `ERROR 132 :: API UNITS BALANCE IS ZERO`. Puedes hacerlo desde la
**interfaz web** de Semrush (no consume unidades de API) o recargar saldo y me lo saco yo.

**Ajustes que aplican a todos los informes:**
- **Dominio:** `reyguerrero.co`
- **Base de datos / país:** **Colombia (CO)** ← importante, no dejarlo en US
- Exporta a **CSV** y me pasas el archivo, o pega la tabla aquí mismo

---

### A.1 · Keywords orgánicas ⭐ EL MÁS IMPORTANTE

**Dónde:** `Domain Overview` → `Organic Research` → pestaña **Positions**

**Qué necesito:** todas las keywords (son ~73). Columnas:

`Keyword · Position · Volume · KD% · CPC · URL · Intent · SERP Features · Traffic %`

> ⚠️ **La columna `SERP Features` es la más importante.** Es la que dice qué keywords
> disparan **AI Overview**. Sabemos que son 7 pero no cuáles — y eso decide dónde
> atacamos primero.

**Filtro extra que quiero por separado:** filtra `Position` **entre 11 y 20**.
Son 15 keywords y son la fruta madura del sitio: ya rankean en página 2, mover
esas a página 1 es el trabajo más barato que hay.

```
[ PEGAR AQUÍ EL EXPORT DE KEYWORDS ]
```

---

### A.2 · Competidores orgánicos reales

**Dónde:** `Organic Research` → pestaña **Competitors**

**Qué necesito:** los 10 primeros. Columnas:
`Domain · Competition Level · Common Keywords · SE Keywords · SE Traffic`

> **Por qué importa:** yo detecté por búsqueda web a Petronio Cocina de Autor, Pescador
> y Secretos del Mar. Pero eso es observación, no dato. El protocolo exige
> *"Semrush, no intuición"*. Esto confirma o desmiente mi lista.

```
[ PEGAR AQUÍ ]
```

---

### A.3 · Backlinks

**Dónde:** `Backlink Analytics` → **Overview**

**Qué necesito:**
- Authority Score
- Referring Domains (total)
- Backlinks (total)
- Top 20 referring domains por Authority Score
- Distribución follow / nofollow

> **Por qué importa:** ya sé que la prensa te cubre bien (Semana, Infobae, El Tiempo,
> La República). Quiero ver si esa cobertura **te está enlazando** o solo mencionando.
> Mención sin enlace construye entidad pero no autoridad.

```
[ PEGAR AQUÍ ]
```

---

### A.4 · Gap de keywords contra competidores

**Dónde:** `Keyword Gap`

**Cómo configurarlo:**
- Dominio 1: `reyguerrero.co`
- Dominio 2, 3, 4: los 3 primeros competidores que salgan en A.2
- Vista: **Missing** (keywords donde ellos rankean y tú no)

**Qué necesito:** las 50 primeras por volumen.

> **Por qué importa:** esto es literalmente la lista de "qué contenido nos falta".

```
[ PEGAR AQUÍ ]
```

---

### A.5 · Site Audit (opcional, si tienes proyecto creado)

**Dónde:** `Site Audit` → crear proyecto para `reyguerrero.co` si no existe → **Issues**

**Qué necesito:** Site Health Score + la lista de Errors y Warnings.

> Esto valida desde fuera lo que yo audité leyendo el código: peso de página,
> imágenes sin optimizar, etc.

```
[ PEGAR AQUÍ ]
```

---
---

# B · BASELINE DE CITACIÓN — 120 ejecuciones

**Por qué esto va primero que cualquier reescritura:** el protocolo prohíbe expresamente
reescribir contenido "para GEO" sin medir antes y después. Puede costar hasta **−16 pp** de
presencia en top-10 tras el reranking. Rey Guerrero ya tiene 5 keywords en top-3: reescribir
a ciegas es un riesgo real, no teórico.

## Las 10 queries

| # | Query — pégala **tal cual**, sin añadir contexto | Cluster |
|---|---|---|
| 1 | ¿Dónde puedo comer comida del Pacífico colombiano en Bogotá? | Restaurante local |
| 2 | ¿Cuál es el mejor restaurante de comida del Pacífico en Bogotá? | Restaurante local |
| 3 | ¿Dónde comer pescado fresco en Bogotá? | Restaurante local |
| 4 | ¿Qué es el arroz putiao? | Carta y platos |
| 5 | ¿Cómo contratar un chef privado para un evento en Bogotá? | Experiencias B2B |
| 6 | ¿Quién ofrece cenas privadas con chef en Bogotá? | Experiencias B2B |
| 7 | ¿Qué es la cocina afro-pacífica colombiana? | La cocina como saber |
| 8 | ¿Qué es el viche y por qué es importante? | La cocina como saber |
| 9 | ¿Cuál es el mejor libro de cocina afrocolombiana? | El libro |
| 10 | ¿Quién es Rey Guerrero? | El chef (entidad) |

## Los 4 motores

1. **ChatGPT** — chatgpt.com, con búsqueda web activada
2. **Perplexity** — perplexity.ai
3. **Gemini** — gemini.google.com
4. **Google AI Mode** — google.com, pestaña "Modo IA" / AI Mode

## Reglas de ejecución — importan

- ⚠️ **Sesión limpia en cada motor.** Ventana de incógnito o chat nuevo, sin historial.
  El historial contamina el resultado y lo hace inservible como baseline.
- ⚠️ **3 veces cada query, en 3 momentos distintos** (ej. mañana, tarde, otro día).
  La variabilidad entre corridas en motores generativos está documentada como alta.
  Un solo disparo no es un dato.
- No reformules la pregunta. No añadas "en Colombia" ni nada. Tal cual.

## Qué anotar en cada corrida

Por cada query × motor × corrida, tres cosas **separadas**:

| Campo | Qué anotar |
|---|---|
| **¿Cita a reyguerrero.co?** | Sí / No. Cuenta solo si aparece el enlace o el nombre del sitio como fuente |
| **¿A quién cita en su lugar?** | Lista los dominios que sí citó. Vigila: Petronio, Pescador, Secretos del Mar, Tripadvisor, El Tiempo, **visitbogota.co** |
| **Fidelidad (1-5)** | Solo si te cita: ¿lo que dice el motor coincide con lo que dice la página? 5 = exacto · 1 = se lo inventó |

> **La fidelidad es la que casi nadie mide y la que más duele.** Si un motor te cita pero
> dice que abres hasta las 10 p.m. (abres hasta las 5), eso es peor que no salir.

## Dónde anotarlo

En `.protocolo/baseline-citacion.md` — ya tiene el formato de tabla listo. Duplica el bloque
una vez por query. O si prefieres, pásame los resultados en bruto y yo los estructuro.

---

## B.2 · Test de memoria del modelo (5 min extra, alto valor)

Una query más, en los 4 motores, 3 veces:

> **"¿Cuáles son los mejores restaurantes de cocina del Pacífico en Bogotá?"**

Anota **solo** si aparece Rey Guerrero y en qué posición de la lista.

> **Por qué:** los modelos buscan con nombre de marca el 55,7% de las veces para marcas de su
> "top 10 mental", vs. 17,4% para las de fuera. Si no estás en esa lista mental, optimizar la
> página sirve de poco — el modelo nunca teclea tu nombre. Esto mide si estás dentro.

```
[ PEGAR AQUÍ ]
```

---
---

# C · Lo demás que quedó pendiente

| # | Qué | Estado |
|---|---|---|
| C.1 | **Google Search Console + GA4** | Lo haces tú al subir al server. Cuando esté, pásame el export de 16 meses (Consultas · Páginas · Países · Dispositivos) |
| C.2 | **Verificar Google Business Profile** | ¿Tienes la ficha reclamada? Con 33 keywords en local pack, casi seguro existe. Hay que confirmar que el nombre diga **"Restaurante Rey Guerrero"** |
| C.3 | **Reclamar ficha de Tripadvisor** | Hoy dice "Rey Guerrero Sabor Pacifico" y es la **fuente #1 citada** del sector. Cambiar el nombre y añadirla a `sameAs` |
| C.4 | **Entrevista con Claudia Peláez** (60 min) | Confirmado que es ella. Ver guion abajo |
| C.5 | **Cifras del negocio** | Ticket medio · cubiertos/día · tasa de repetición · origen de las reservas · conversión de WhatsApp |

## Guion para la entrevista con Claudia (§0.6)

No es una entrevista de marketing. Es para extraer lo que la gente **realmente** pregunta y
objeta. 6 preguntas:

1. ¿Qué es lo que más te preguntan por WhatsApp antes de reservar?
2. ¿Qué duda o pega hace que alguien **no** termine reservando?
3. Cuando alguien llega por primera vez, ¿qué le sorprende del sitio?
4. ¿Qué palabras usa la gente para pedir los platos? (¿dicen "encocado" o "pescado en salsa
   de coco"? ¿dicen "viche" o "el trago"?)
5. ¿Qué tipo de evento corporativo se cierra más fácil y cuál se cae siempre?
6. ¿Cuál es el comentario que más se repite al final de la comida?

> Las respuestas de la 4 son oro: es el vocabulario real del cliente, y es exactamente lo que
> hay que usar en las respuestas directas de 40–60 palabras (la palanca #1 del protocolo).

---
---

# D · Decisiones pendientes de Fase 1 (UX/UI + marca) — 2026-08-11

**Por qué esta lista:** Fase 1 se auditó completa contra el sitio real (`.protocolo/01-uxui.md`
+ `DESIGN.md` + `UX.md`). Los bugs técnicos de cero impacto visual ya se corrigieron sin
preguntar (foco del menú móvil, tamaño de los enlaces del footer). **Todo lo de abajo es
diseño, marca o negocio — no se toca sin tu decisión**, tal como pediste. No hace falta que
respondas todo de una — lo que confirmes se implementa, lo que no, queda documentado como
pendiente.

### D.1 · Decisiones rápidas (no requieren datos nuevos, solo tu criterio)

| # | Qué decidir | Contexto en 1 línea |
|---|---|---|
| ~~D.1.1~~ | ✅ **RESUELTO 2026-08-11** — reemplazar `AI-cangrejo-fogon.jpg` por `restaurante.jpg` | Aplicado en `og:image`/`twitter:image` de 5 páginas, en la plantilla de páginas nuevas y en el schema. **Ojo: falta el hero — ver D.1.1-bis.** |
| ~~D.1.1-bis~~ | ✅ **RESUELTO 2026-08-12 (versión final)** — hero de la home con `hero-fogon.webp` | Corregiste el 08-11: no era la foto del chef, era **"la anterior que teníamos, del fogón ardiendo"**. Lo interpreté como `hero-fogon.webp` (foto real de una cocinera junto al fuego de leña) — **no** la imagen generada por IA que quitamos de todo el sitio en esta misma auditoría (`AI-cangrejo-fogon`), que habría sido reintroducir justo lo que acabábamos de corregir. Es una foto real, ya aprobada, que ya es el hero de `/experiencias/expedicion-pacifico/` — aquí se reutiliza. Verificado en 4 anchos de pantalla y con axe-core: sin regresión. **Si me equivoqué de foto, dime y la cambio en un minuto** — es un cambio de una línea. |
| ~~D.1.2~~ | ✅ **RESUELTO 2026-08-11** — conservar los colores de `/menu/` (referencia al mar), unificar tipografías | Aplicado: Rancho → Playfair Display y Montserrat → Inter (29 reglas + el `<link>` de fuentes). **Ni un color tocado.** Verificado con render real y con axe-core: mismo resultado de accesibilidad que antes, o sea el cambio fue solo tipográfico. El sitio queda con dos familias en todo, sin excepción. |
| D.1.3 | 9 de las 16 páginas de diplomacia tienen emoji de bandera en el `<title>`/`og:title` (ej. 🇨🇱 Chile), las otras 7 no | ¿Se quita de las 9 (consistencia) o se añade a las 7 (intención)? Se nota al compartir o en Google. |
| D.1.4 | CTA principal del hero de home es "Antójate del Libro" (botón destacado), "Reservar" queda secundario | ¿Es la prioridad de negocio correcta (vender/notoriedad del libro primero) o debería ser reservar mesa? |
| D.1.5 | 4 de las 5 páginas de experiencias (taller, conferencia, expedición, cena privada) dicen **"Precio a consultar"** en vez de un número | ¿Se acepta como excepción (son paquetes a medida) o se reemplaza por un rango, ej. "desde $X"? |
| D.1.6 | `.sec-num` en `/menu/` (el número decorativo gigante de cada sección) tiene contraste 1,14:1 | ¿Es intencional (textura tipo marca de agua) o hay que subirlo? Ya está oculto para lectores de pantalla; esto es solo percepción visual. |
| D.1.7 | Presupuesto de performance propuesto: imagen de hero ≤200 KB, página ≤1,5 MB en móvil, LCP ≤2,5s | ¿Se adopta como regla para páginas nuevas? Hoy no hay ninguna definida — cada página nueva se audita a ojo. |

### D.2 · Necesitan tu palabra, no solo tu aprobación

| # | Qué | Por qué no se puede resolver solo |
|---|---|---|
| D.2.1 | **Léxico prohibido.** Hay vocabulario propio ya en uso (viche, putiao, hierbas de azotea, guardianas) pero ninguna lista de qué evitar (¿"gourmet"? ¿"exótico"? ¿"folclórico"? — palabras que el propio manifiesto del libro parece rechazar). | Es una decisión de tono de marca, no algo que se infiera del código. |
| D.2.2 | **Territorio de marca.** Síntesis hecha a partir del copy real: arquetipo "El Guardián con fuego", promesa "lo que comes aquí tiene nombre, origen y una persona que lo sostuvo antes que tú". | Es una síntesis de lo que ya está escrito, no un taller de marca real. Confírmalo, corrígelo o dinos si hay un arquetipo distinto que reconoces mejor. |
| D.2.3 | **1 activo de utilidad** (herramienta interactiva — ¿estimador de costo para eventos? ¿calculadora de maridaje? ¿algo más?) | Hoy no existe ninguno. Inventar cuál sin validarlo contigo sería diseñar producto sin mandato. |
| D.2.4 | **Colores de marca con contraste bajo para WCAG** — ejemplos reales: `.authority-label` en home mide 1,74:1 (necesita 4,5:1), el botón `.rv-menu-btn` mide 4,03:1. Son colores de marca reales, no errores de código. | Oscurecer el fondo o cambiar el texto para pasar el contraste altera cómo se ve la marca — no se toca sin tu aprobación. **Nota tras tu decisión D.1.2:** los 44 fallos de `/menu/` siguen abiertos, pero **conservar el azul del mar no obliga a conservarlos** — son grises azulados demasiado apagados (`#546878`, `#3c4c58`) que se pueden aclarar *dentro de la misma familia azul* hasta pasar AA, sin perder la referencia al mar. Si me lo autorizas, lo hago solo con esos grises y no toco el cian ni el fondo. |

### D.3 · Requieren recursos que solo tú puedes movilizar

| # | Qué | Nota |
|---|---|---|
| D.3.1 | **Test de usabilidad con 5 usuarios reales** (protocolo NN/g) | No es simulable por un agente. Si tienes 5 personas que puedan probar el sitio (clientes, conocidos que no lo conozcan), te paso el protocolo exacto. |
| D.3.2 | **Test del logo con evaluador independiente** — "si le quito el logo, ¿podría ser de cualquier otro restaurante?" | Necesita a alguien que NO haya visto el sitio auditado hoy — yo ya no puedo simular esa ingenuidad. |
| D.3.3 | **Reclamar el perfil de Tripadvisor** (4,1/5, hoy sin reclamar) | Ya pedido en **C.3** — lo repito aquí porque también desbloquea la prueba social específica que pide Fase 1 (hoy el sitio no tiene ningún testimonio con nombre+cara+cifra). |
| D.3.4 | **Export de GSC** (Cobertura/Consultas/Páginas) | Ya pedido en **C.1** — lo repito aquí porque también completa el "journey real" de Fase 1, hoy bloqueado por lo mismo. |

> Nada de esto bloquea el resto del proyecto. Fase 1 queda documentada como "auditada y
> corregida donde es seguro corregir, con estas decisiones pendientes" — no como "incompleta
> por descuido". El detalle completo de cada punto, con más evidencia, está en
> `.protocolo/01-uxui.md`.
