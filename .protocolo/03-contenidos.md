# FASE 3 — CONTENIDOS · [CLIENTE]

**Duración:** continua
**Estrategia adoptada (Martinez, arXiv 2607.14035):** producir una página **relevante,
exhaustiva, verificable, claramente estructurada y técnicamente recuperable**; después
**medir recuperación, citación y fidelidad por separado**. Nada de maximizar citación
como métrica única.

---

## 3.1 · Extracción y conversión de materia prima

- [ ] **Inventario y auditoría del contenido existente**
  > 30 páginas excelentes rinden más que 200 mediocres. **No se migra basura.**

| URL | Tráfico | Conv. | Calidad | Decisión | Destino 301 |
|---|---|---|---|---|---|
| | | | | mantener / fusionar / reescribir / eliminar | |

- [ ] **Mapeo contenido → cluster → query conversacional**
  > Si una pieza no responde a ninguna pregunta identificada en `00-intel.md` § 0.3, **no se escribe.**

| Pieza | Cluster | Query objetivo | ¿Dispara AIO? | Estado |
|---|---|---|---|---|
| | | | | |

- [ ] **Extracción de activos únicos** — lo único que la competencia no puede copiar
  > Cifras propias:
  > Metodologías:
  > Casos con resultados:
  > Opiniones del fundador:
  > Errores aprendidos:

---

## 3.2 · Estructura de página estándar

```
H1 — la pregunta o la promesa, en el lenguaje del usuario
[Respuesta directa: 40-60 palabras. Autónoma, verificable, sin contexto previo]
[Anclaje de credibilidad: cifra propia + fuente + fecha]
[Si el tema dispara AIO: toma posición frente a lo que la IA ya resumió — no lo repitas]
H2 — Sub-pregunta 1 (del mapa de fan-out)
   [respuesta autocontenida · dato · cita atribuida]
H2 — Sub-pregunta 2
   ...
H2 — Preguntas frecuentes (las reales de comercial, no inventadas)
[CTA contextual, no genérico]
[Autor real con bio, credenciales y enlace a su página]
[Fecha de publicación y de última actualización — visibles]
```

- [ ] Plantilla implementada en el CMS / sistema de contenido

---

## 3.3 · Reglas de redacción — checklist por pieza

Copiar este bloque por cada pieza publicada:

- [ ] **Alineación explícita con la pregunta del usuario** ← palanca #1 con mejor soporte
      empírico. Los modelos la priorizan **incluso por encima** de señales de credibilidad
- [ ] Respuesta directa autónoma en las primeras 40–60 palabras
- [ ] Una cifra o dato verificable cada ~200 palabras, **con fuente y fecha**
- [ ] Al menos una cita textual atribuida (si es pieza larga)
- [ ] 2–4 enlaces salientes a fuentes de autoridad
- [ ] **Autocontención por sección** — cada H2 debe poder extraerse y seguir teniendo sentido
      *(esto no es "chunking artificial" —que Google desmiente— es buena escritura que además
      sobrevive a la extracción)*
- [ ] Lenguaje tomado de transcripciones de ventas y reseñas, no del marketing
- [ ] **Perspectiva y opinión.** El contenido neutro no se cita ni se recuerda
- [ ] Autor real con bio y página propia
- [ ] `dateModified` real

### ⛔ Prohibiciones

- [ ] ✅ NO es contenido generado en masa por variantes *(scaled content abuse)*
- [ ] ✅ NO recicla lo que ya dice todo el sector
- [ ] ✅ NO tiene keyword stuffing
- [ ] ✅ NO es una reescritura "para GEO" de contenido que ya funcionaba sin medir
      recuperación antes y después

---

## 3.4 · Uso de IA en producción — política honesta

> Google lo permite si cumple sus estándares de calidad.

| Hace la IA | Aporta el humano |
|---|---|
| Estructuración | Cifras propias |
| Primeros borradores | Opinión y posición |
| Expansión de outlines | Casos reales |
| Variantes de meta tags | Revisión factual |
| Traducción | La voz |

- [ ] **Todo contenido pasa por experto del cliente antes de publicar. Sin firma, no se publica.**
  > Responsable de firma en el cliente:

---

## 3.5 · Calendario y mantenimiento

- [ ] Cadencia definida: **2–4 piezas/mes bien hechas** > 20 mediocres
  > Cadencia acordada:
- [ ] **Refresh trimestral** de piezas top: actualizar cifras, `dateModified` real, añadir
      sub-preguntas nuevas detectadas en el loop
  > Próximo refresh:
- [ ] **Plan de distribución** — LinkedIn del fundador · newsletter · comunidades · directorios
  > ⚠️ El contenido sin distribución no genera las señales de consenso que construyen la
  > entidad. Y sin entidad, el modelo no busca la marca *(ver `00-intel.md` § 0.4)*.
  > Plan:

### Plan editorial 90 días

| Semana | Pieza | Cluster | Query | Tipo | Estado |
|---|---|---|---|---|---|
| | | | | | |

---

## 3.6 · 💡 Producto empaquetable: subtitulado SEO de archivo de vídeo

> OpenAI lanzó (28 jul 2026) **GPT Transcribe** (archivo) y **GPT Live Transcribe** (streaming).
> La pieza que casi nadie lee: aceptan **keyword hints** → puedes inyectar el glosario de marca
> del cliente para que no destroce nombres de producto.

**Pipeline:** vídeo del cliente → transcripción limpia con glosario → páginas indexables +
`VideoObject` schema → contenido nuevo sin producción nueva.

- [ ] ¿Aplica a este cliente? SÍ / NO
- [ ] Glosario de marca preparado para keyword hints
- [ ] Piezas generadas:

---

## ✅ CIERRE DE FASE 3 → LIVE

- [ ] 100% de páginas mapeadas a un cluster y una query
- [ ] Revisión factual firmada por el cliente
- [ ] Plan editorial de 90 días aprobado
- [ ] Sistema de medición de las 3 métricas separadas operativo
- [ ] `npm run gate:3` → exit 0
- [ ] Gate firmado en `gates.md`
