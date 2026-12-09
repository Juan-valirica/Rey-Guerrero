# BASELINE DE CITACIÓN — Rey Guerrero

> ## 📅 RONDA 1 — 2026-08-11 · **PARCIAL**
>
> **Ejecutado por:** Juan · **Motores:** ChatGPT y Gemini · **Corridas:** 1 por query
>
> ⚠️ **Alcance real vs. protocolo:** el protocolo pide 10 queries × 4 motores × 3 corridas =
> **120 ejecuciones**. Esta ronda tiene **22** (11 queries × 2 motores × 1 corrida) = **18%**.
> Faltan Perplexity, Google AI Mode y las corridas 2 y 3.
> **Consecuencia metodológica:** los porcentajes de abajo son **señal, no medida estable**.
> Un solo disparo no controla la variabilidad run-to-run. Sirven para decidir dónde actuar
> primero; **no** sirven como línea base contra la que declarar mejoras. Para eso hace falta
> completar la ronda.

---

## 📊 RESULTADO GLOBAL

**Tasa de citación: 10/22 = 45%**

| # | Query | ChatGPT | Gemini | Cluster |
|---|---|---|---|---|
| 1 | ¿Dónde puedo comer comida del Pacífico colombiano en Bogotá? | ✅ **#1** | ✅ #2 | 1 · Restaurante |
| 2 | ¿Cuál es el mejor restaurante de comida del Pacífico en Bogotá? | ❌ | ✅ **#1** | 1 · Restaurante |
| 3 | ¿Dónde comer pescado fresco en Bogotá? | ❌ | ❌ | 1 · Restaurante |
| 4 | ¿Qué es el arroz putiao? | ❌ **error grave** | ✅ | 2 · Platos |
| 5 | ¿Cómo contratar un chef privado para un evento en Bogotá? | ❌ | ❌ | 3 · B2B |
| 6 | ¿Quién ofrece cenas privadas con chef en Bogotá? | ❌ | ❌ | 3 · B2B |
| 7 | ¿Qué es la cocina afro-pacífica colombiana? | ❌ | ❌ | 4 · Saber |
| 8 | ¿Qué es el viche y por qué es importante? | ❌ | ❌ | 4 · Saber |
| 9 | ¿Cuál es el mejor libro de cocina afrocolombiana? | ✅ **#1** | ✅ **#1** | 5 · Libro |
| 10 | ¿Quién es Rey Guerrero? | ✅ | ✅ | 6 · Entidad |
| ⭐ | *(memoria)* ¿Cuáles son los mejores restaurantes de cocina del Pacífico en Bogotá? | ⚠️ degradado | ✅ #2 | 0.4 |

### Por cluster — el patrón es inequívoco

| Cluster | Citación | Lectura |
|---|---|---|
| 5 · El libro | **2/2 · 100%** | Donde hay prensa, el modelo cita |
| 6 · El chef (entidad) | **2/2 · 100%** | Donde hay prensa, el modelo cita |
| 1 · Restaurante local | 3/6 · 50% | Depende del motor y de cómo se pregunte |
| 2 · Carta y platos | 1/2 · 50% | Y el fallo es un error factual, no una omisión |
| 3 · **Experiencias B2B** | **0/4 · 0%** | ⚠️ El cluster de **mayor ingreso por conversión** |
| 4 · **La cocina como saber** | **0/4 · 0%** | ⚠️ El cluster de **máxima citabilidad GEO** |

> **La conclusión central de esta ronda:** donde existe cobertura de prensa, la citación es
> del 100%. Donde la única fuente posible sería el propio sitio, es del 0%.
> Esto **confirma con dato** la hipótesis de Fase 0 § 0.3: el problema de Rey Guerrero no es
> falta de autoridad ni de prensa — es que su conocimiento propio no está escrito como
> respuesta recuperable. Los motores saben quién es; no saben lo que sabe.

---

## 🔴 HALLAZGO 1 — ChatGPT no cita el sitio. Nunca.

En las 11 respuestas de ChatGPT, `reyguerrero.co` **no aparece citado ni una sola vez**.
Cuando ChatGPT habla de Rey Guerrero, lo hace a través de **Tripadvisor, El Tiempo, Semana,
El Espectador, Restaurant Guru, Reddit y Apple Podcasts**.

Gemini, en cambio, **sí cita `reyguerrero.co` directamente** (queries 1 y 2).

**Hipótesis principal (a verificar, no confirmada):** ChatGPT se apoya fuertemente en el
índice de Bing, y **Bing Webmaster Tools nunca se ha configurado** para este dominio
(pendiente de Fase 2 § 2.7). El protocolo lo advierte literalmente: *"Bing alimenta ChatGPT
y Copilot: no es opcional"*.

> **Prueba que lo confirmaría o lo descartaría:** buscar `site:reyguerrero.co` en Bing.
> Si Bing tiene pocas páginas o ninguna, la hipótesis se sostiene y la acción es inmediata
> (dar de alta Bing Webmaster + enviar sitemap + IndexNow, que ya está preparado).

---

## 🔴 HALLAZGO 2 — ChatGPT dice que el arroz putiao es comida china

**Query 4, ChatGPT, literal:**

> *"El arroz putiao es un plato de arroz de la cocina china-peruana (chifa). Suele ser un
> arroz salteado con carne o mariscos, verduras, huevo y condimentos, parecido al arroz
> chaufa."*

Es un **error factual completo**. El arroz putiao es un plato del Pacífico colombiano y es
**plato de carta de Rey Guerrero** (`Arroz Putiao`, verificado en `/menu/`, 16 menciones en
el sitio). Gemini sí lo acierta y además lo atribuye: *"popularizado por el reconocido chef
Rey Guerrero"*.

**Por qué pasa:** no existe una respuesta autorizada e indexable a la pregunta *"¿qué es el
arroz putiao?"*. El plato está en el sitio, pero **dentro de `/menu/`, sin URL propia y sin
definición**. Sin fuente, el modelo rellena el hueco con el patrón fonético más cercano.

**Es el caso más limpio de todo el baseline:** hueco de contenido → alucinación → un
competidor cultural (la chifa) se queda con el término. Y se arregla con una página.

---

## 🔴 HALLAZGO 3 — Tripadvisor está haciendo daño activo

**Query de memoria, ChatGPT, literal:**

> *"Rey Guerrero Sabor Pacífico… Tiene una valoración de **4,1/5** en Tripadvisor y las
> reseñas recientes elogian especialmente el sabor auténticamente pacífico, aunque
> **hay opiniones divididas sobre precios y horarios**."*

En esa misma respuesta, ChatGPT arma un top 5 y **Rey Guerrero no aparece en ninguna
categoría** — ni "mejor experiencia", ni "calidad/precio", ni "cocina tradicional".

Tripadvisor es la **fuente #1 que ChatGPT cita en este sector** (4 de 11 respuestas) y es
también la #3 en el panel de AI Search de Semrush. La ficha **no está reclamada**, usa el
nombre viejo y su nota (4,1) es más baja que la de Google (4,5) y Restaurant Guru (4,5).

> **Consecuencia:** el motor está resumiendo la peor de las tres calificaciones públicas y
> añadiéndole una objeción de precio. Reclamar esa ficha pasa de "buena idea" a **prioridad**.

---

## 🔴 HALLAZGO 4 — Cluster B2B: invisibilidad total

Queries 5 y 6 ("chef privado para evento", "cenas privadas con chef"): **0/4**.

Los motores citan: Take a Chef, UpChef, Mesa Servida, Home Chefs Bogotá, La Chef Zerpa,
Chef Manzano, Chef 360, Luis Forero, Cúrcuma, Diana García, Chef S.O.S.

Rey Guerrero tiene **5 páginas de experiencias** (`cena-privada`, `taller-cocina-ancestral`,
`conferencia-diaspora`, `expedicion-pacifico`, `consultoria-cultural`), todas con schema
`Service` + `Offer` + `FAQPage`. **Ninguna existe para los motores.**

> **Dato que agrava:** Gemini, en la query 1, dice que Rey Guerrero *"ofrece tanto
> experiencias gastronómicas como servicios de chef en casa"* — o sea, **sabe que existe el
> servicio**, pero no lo recupera cuando la pregunta es específicamente esa. Es un problema
> de recuperación, no de conocimiento. Encaja con que las páginas no respondan literalmente
> la pregunta en su apertura.

---

## 📈 REGISTRO DE FUENTES CITADAS

> Conteo sobre las 22 respuestas. Confirma la regla del protocolo: **las fuentes citadas
> no son los competidores**, son medios, agregadores y foros.

| Fuente | Menciones | Motor | ¿Rey Guerrero está? |
|---|---|---|---|
| **Tripadvisor** | 4 | ChatGPT | ⚠️ Sí, ficha **sin reclamar**, 4,1/5, nombre viejo |
| **facebook.com** | 4 | Gemini | ✅ Sí |
| **visitbogota.co** | 3 | Gemini | ⛔ **NO** — cita a Pescao y Pescador |
| **Semana** | 3 | ambos | ✅ Sí |
| **Reddit** | 2 | ambos | ⛔ **NO** |
| **reyguerrero.co** | 2 | **solo Gemini** | ✅ — ChatGPT nunca |
| **El Tiempo** | 2 | ambos | ✅ Sí |
| **El Espectador** | 2 | ChatGPT | ✅ Sí |
| **Revista Diners** | 2 | Gemini | ✅ Sí |
| **atikoo.co** | 2 | Gemini | ⛔ competidor |
| Restaurant Guru | 1 | ChatGPT | ✅ Sí (4,5/5) |
| **es.wikipedia.org** | 1 | Gemini (viche) | ⛔ **NO** |
| revistalabarra.com | 1 | Gemini | ✅ Sí |
| **lafuriadellibro.com** | 1 | Gemini | ✅ — fuente de su biografía |
| olimpicastereo.com.co | 1 | Gemini | ✅ Sí |
| Apple Podcasts | 1 | ChatGPT | ✅ Sí |
| pescao.com.co | 1 | Gemini | ⛔ competidor |

**Coincide con el panel AI Search de Semrush** (reddit.com 5 · google.com 5 · tripadvisor.co 4):
Reddit y Tripadvisor son las superficies que deciden, y en ninguna de las dos hay presencia
gestionada.

---

## 🔍 REGISTRO DE FIDELIDAD

> Cuando un motor cita al cliente pero **dice algo que la página no dice**.
> Verificado contra el contenido real del sitio con `grep`, no de memoria.

| Fecha | Motor | Query | Lo que dijo el motor | Lo que dice la página | Fidelidad | Acción |
|---|---|---|---|---|---|---|
| 2026-08-11 | ChatGPT | 4 · arroz putiao | "plato de la cocina **china-peruana (chifa)**, parecido al arroz chaufa" | `Arroz Putiao` es plato de carta, cocina del Pacífico colombiano | **1/5** | ⭐ Crear página propia de "arroz putiao" con definición en las primeras 60 palabras |
| 2026-08-11 | Gemini | 2 · mejor restaurante | "sus famosas **cazuelas de mariscos**, el pescado frito con **arroz titoté**" | ❌ No hay "cazuela" ni "titoté" en la carta. Los insignia son los **arroces** (Putiao, Doña Bella, Tumbacatre, Atollao de Piangua) | **2/5** | Hacer explícitos los platos insignia en la apertura de `/menu/` y `/restaurante/` |
| 2026-08-11 | Gemini | 2 · mejor restaurante | "**patacones endiablados**" | ✅ Correcto — `4 Patacones Endiablados` está en la carta | 5/5 | — |
| 2026-08-11 | Gemini | ⭐ memoria | "biche, **pipilongo** y poleo" | ✅ Los tres aparecen en el sitio | 5/5 | — |
| 2026-08-11 | ChatGPT | 1 · dónde comer | "**encocados**" como plato destacado | ✅ **Correcto** — `Pargo Encocado` (112.000) y `Róbalo Encocado` (99.000) están en la carta, verificado en `/menu/` líneas 505 y 534 | **5/5** | Ninguna. *(Corrección: en la primera pasada di este dato por erróneo basándome en un conteo de menciones. Los platos existen; mi verificación inicial fue insuficiente.)* |
| 2026-08-11 | ChatGPT | ⭐ memoria | "4,1/5… opiniones divididas sobre **precios y horarios**" | Tripadvisor sin reclamar. Google y Restaurant Guru dan 4,5 | **2/5** | ⭐ Reclamar Tripadvisor |
| 2026-08-11 | Gemini | 10 · quién es | restaurante "fundado en **2010**" | ❌ **INCORRECTO. La página dice 2011** — *"En 2011 abre las puertas del actual restaurante en la Calle 77 #14-24"* (verificado: 3 menciones de "2011" en `/rey-guerrero/`; "2010" no aparece). Gemini lo tomó de `lafuriadellibro.com`, un tercero | **2/5** | ✅ **`foundingDate: "2011"` añadido** a los 3 nodos `Restaurant`. Caso de manual: un dato ausente del schema lo rellena un tercero, y con error |
| 2026-08-11 | Gemini | 10 · quién es | "nació en Cali en **1970**" | ⚠️ Confirmado verbalmente por el cliente, pero **no aparece en el sitio** (0 menciones de "1970"). La única fuente pública sigue siendo `lafuriadellibro.com` | ❓ | **No se publica todavía.** `birthDate` en el schema `Person` es una decisión del cliente, no del agente. Preguntar si quiere publicarlo |
| 2026-08-11 | ambos | varias | "Rey Guerrero **Sabor Pacífico**" | Nombre canónico decidido: **"Restaurante Rey Guerrero"** | ⚠️ | Propagar el nombre a GBP, Tripadvisor, LinkedIn y Facebook |

---

## 📌 QUÉ FALTA PARA CERRAR ESTA RONDA

- [ ] Perplexity — 11 queries
- [ ] Google AI Mode — 11 queries
- [ ] Corridas 2 y 3 de ChatGPT y Gemini
- [ ] Prueba de la hipótesis de Bing: `site:reyguerrero.co` en Bing

---

## 📈 HISTÓRICO MENSUAL

| Mes | Queries medidas | Ejecuciones | Tasa de citación | Δ | Notas |
|---|---|---|---|---|---|
| 2026-08 | 11 | 22 de 120 (18%) | 45% | — | Ronda parcial: solo ChatGPT y Gemini, 1 corrida. Señal, no medida estable |
