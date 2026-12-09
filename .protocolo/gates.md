# GATES — Rey Guerrero

> Un gate no se firma con criterio, se firma con evidencia. Si `npm run gate:N` no devuelve
> exit 0, este archivo no se toca.

---

## 🚦 GATE 0 → 1 · Inteligencia de sector

**Estado:** ⬜ pendiente
**Fecha:** —
**Firmado por:** —

Requisitos:

- [ ] Intel report completo en `00-intel.md`
- [ ] ≥5 clusters priorizados con su set de queries conversacionales
- [ ] Baseline de citación registrado, **3 ejecuciones por query**
- [ ] Auditoría de entidad con plan de menciones a 6 meses
- [ ] Auditoría técnica con errores priorizados

**Evidencia:**
```
[pegar output de npm run gate:0]
```

---

## 🚦 GATE 1 → 2 · UX/UI + marca

**Estado:** ⬜ pendiente
**Fecha:** —
**Firmado por:** —

Requisitos:

- [ ] Manual de marca aprobado por el cliente (por escrito)
- [ ] `DESIGN.md` y `UX.md` en el repo, con campos requeridos rellenos
- [ ] Prototipo supera el **test del logo**
- [ ] Presupuesto de performance definido
- [ ] WCAG 2.2 AA verificado con método WCAG-EM 2.0 — alcance cerrado y muestreo justificado
- [ ] Mínimo 3 antídotos anti-IA implementados y nombrados

**Evidencia:**
```
[pegar output de npm run gate:1]
```

---

## 🚦 GATE 2 → 3 · SEO + GEO técnico

**Estado:** ⬜ pendiente
**Fecha:** —
**Firmado por:** —

Requisitos:

- [ ] CWV en verde **en campo** (CrUX), no solo lab
- [ ] 0 errores críticos de indexación
- [ ] Auditoría robots vs. noindex limpia
- [ ] Schema validado en Rich Results Test
- [ ] Crawlers de IA permitidos y verificados por logs
- [ ] IndexNow operativo
- [ ] Platform Properties dadas de alta en Search Console
- [ ] `SEO.md` completo en el repo

**Evidencia:**
```
[pegar output de npm run gate:2]
```

---

## 🚦 GATE 3 → LIVE · Contenidos

**Estado:** ⬜ pendiente
**Fecha:** —
**Firmado por:** —

Requisitos:

- [ ] 100% de páginas mapeadas a un cluster y una query
- [ ] Revisión factual firmada por el cliente
- [ ] Plan editorial de 90 días
- [ ] Sistema de medición de las 3 métricas separadas (recuperación · citación · fidelidad) operativo

**Evidencia:**
```
[pegar output de npm run gate:3]
```

---

## 📌 EXCEPCIONES CONCEDIDAS

> Si se pasa un gate con un requisito sin cumplir, se documenta aquí: qué, por qué,
> quién lo autorizó, y cuándo se resuelve. Una excepción sin fecha de resolución es deuda oculta.

> **Nota de contexto (2026-08-11):** Rey Guerrero es un **retrofit** — el sitio ya estaba
> construido y en producción antes de que existiera el protocolo en este repo. Las fases se
> ejecutaron fuera de orden (2 antes que 0). Ningún gate está firmado. Los `⬜ pendiente` de
> abajo son reales, no un formalismo.

| Gate | Requisito omitido | Motivo | Autorizado por | Resolver antes de |
|---|---|---|---|---|
| 0 | GSC + GA4 (§0.1) | Sin acceso delegado a las propiedades del cliente | — pendiente | Antes de firmar gate 0 |
| 0 | Volumen, KD, competidores por dato, backlinks (§0.1, §0.2, §0.5) | Semrush `ERROR 132 :: API UNITS BALANCE IS ZERO` | — pendiente | Al recargar saldo |
| 0 | Baseline de citación + test de memoria del modelo (§0.3, §0.4) | Requiere una persona consultando ChatGPT/Perplexity/Gemini/AI Mode. 120 ejecuciones. Instrumento ya preparado en `baseline-citacion.md` | — pendiente | Antes de cualquier reescritura "para GEO" (regla dura: medir antes) |
| 0 | Business intelligence (§0.6) | Entrevista de 60 min pendiente de agendar | — pendiente | Antes de firmar gate 0 |
| 0 | 20–40 preguntas por cluster (§0.3) | Se entregaron 48 priorizadas en vez de 120–240. **Decisión deliberada:** expandir antes de tener baseline es volumen sin señal | Claude (Opus), 2026-08-11 | Tras la 1.ª ronda del baseline |
| 2 | Verificación en vivo completa (§2.2, §2.4) | El egress de red del entorno de trabajo bloquea `reyguerrero.co` (403 en CONNECT). No es fallo del sitio | — pendiente | Al correr `gate:2` desde red abierta |
| 2 | IndexNow — ping y pipeline (§2.7) | La clave está publicada en el repo pero el ping requiere que el archivo esté servido en producción. `deploy.yml` no se toca por decisión del cliente (es su server de pruebas) | Cliente, 2026-08-11 | Tras el despliegue manual al server del cliente |
| 2 | `dateModified` en 9 páginas (§2.5) | Esas páginas no tienen nodo de página en su schema; crearlo es arquitectura de datos, no un fix mecánico | — pendiente | Cuando se decida la arquitectura de schema |
| 2 | Enlace entrante a `/menu/arroz-putiao/` (§2.1, regla #2 de `SEO.md`) | Enlazar un solo plato en una carta de ~40 ítems no clicables es un parche de diseño. Se prefiere resolverlo de raíz con una página + sección de platos insignia | **Cliente, 2026-08-11** | Al construir la sección de platos insignia |
