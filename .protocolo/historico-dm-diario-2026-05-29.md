> **Histórico.** Sección «Rey Guerrero» del archivo `PROMPTS.md` del repositorio de agencia AA-Agent (commit 9b74b06), copiada aquí al trasladar el proyecto a su repositorio propio el 2026-12-09. Las rutas y ramas que menciona son las de entonces; el estado vigente está en `CLAUDE.md`.

# 🦁 DM DIARIO — REY GUERRERO · Sesión 2026-05-29

> **Documento de Misión** listo para pegar al inicio de cada sesión sobre este cliente.
> Contiene estado real del repo, inventario de assets y fases pendientes.

---

## PROMPT DE APERTURA — REY GUERRERO (versión completa)

```
CONTEXTO DE TRABAJO — VALÍRICA / REY GUERRERO
Fecha: 2026-05-29
Branch activo: feature/rey-guerrero-2026-05-29 (ya creado desde main)
Repo local: ~/Documents/AA-Agent/
Carpeta del cliente: ~/Documents/AA-Agent/Rey Guerrero/

═══════════════════════════════════════════════
QUIÉN ES EL CLIENTE
═══════════════════════════════════════════════
Rey Guerrero — Chef e investigador gastronómico del Pacífico colombiano.
- Restaurante: Calle 77 #14-24, Bogotá (Ma–Vi 12-22h · Sá 12-23h · Do 12-18h)
- Premio: Gourmand World Cookbook Awards 2025 — Best in the World
- Libro: "Sabores de Resistencia" (391 pp.)
- Contacto: +57-315-852-2818
- Web objetivo: reyguerrero.co
- Redes: @reyguerreropg (IG, FB, TikTok)

═══════════════════════════════════════════════
ESTADO ACTUAL DEL PROYECTO
═══════════════════════════════════════════════

ARCHIVOS PRESENTES:
  Rey Guerrero/
  ├── index.html              ← Landing principal (7 057 líneas — MUY avanzado)
  ├── plan-rey-guerrero.md    ← Estrategia completa (6 fases)
  ├── assets.zip              ← Backup comprimido de assets
  ├── menu/
  │   ├── index.html          ← Menú en HTML puro (1 431 líneas)
  │   └── style.css           ← Estilos del menú (1 530 líneas)
  └── assets/
      ├── img/
      │   ├── hero-fogon.png          ← Hero principal (fogón)
      │   ├── AI-cangrejo-fogon.png   ← OG image / Social
      │   ├── Libro-portada.jpg       ← Portada del libro
      │   ├── libro.jpg.webp          ← Versión webp del libro
      │   ├── reyguerrero.png         ← Foto del chef
      │   ├── plato-negro.jpg         ← Plato premium oscuro
      │   ├── guardiana-1.png         ← Cocinera tradicional 1
      │   ├── guardiana-2.png         ← Cocinera tradicional 2
      │   ├── guardiana-3.png         ← Cocinera tradicional 3
      │   ├── cangrejo.jpg / pulpo.jpg / pescado.jpg / langostinos.jpg
      │   ├── aborrajado.jpg / patacon.jpg / ceviches.jpg / entradas.jpg
      │   ├── arroces.jpg / arroz-caamrones.jpg / sancochos.jpg / sopas.jpg
      │   ├── carnes.jpg / filetes.jpg / pescados-enteros.jpg
      │   ├── bebidas-jugos.jpg / postres.jpg
      ├── logo/
      │   ├── RG-_LOGO-DARK.svg   ← Logo completo fondo oscuro
      │   ├── RG-_LOGO-LIGHT.svg  ← Logo completo fondo claro
      │   ├── RG-_ICON-DARK.svg   ← Isotipo fondo oscuro
      │   └── RG-_ICON-LIGHT.svg  ← Isotipo fondo claro
      └── medios/
          ├── blu radio.svg / wradio.svg
          ├── canal caracol.svg / canal rcn.svg / telepacífico.svg
          ├── el tiempo.svg / el pais.svg / revista semana.svg
          └── derspiegel.svg      ← Cobertura internacional

DESIGN SYSTEM (variables en index.html):
  --color-bg-dark:       #0A0807   (fondo fogón)
  --color-text-light:    #F5F1EB   (crema)
  --color-accent-fire:   #D9531E   (brasa)
  --color-accent-gold:   #C8601E   (tierra quemada)
  --color-accent-orange: #eda23b   (llama)
  --font-display:        'Playfair Display', serif
  --font-sans:           'Inter', sans-serif

═══════════════════════════════════════════════
ESTADO POR FASES (plan-rey-guerrero.md)
═══════════════════════════════════════════════
  ✅ FASE 1 — Fundación y Design System
  ✅ FASE 2 — Hero inmersivo + sello Gourmand
  ✅ FASE 3 — Manifiesto narrativo con scroll
  ✅ FASE 4 — Ecosistema: libro, menú HTML, guardians
  ✅ FASE 5 — Motor de conversión (modal contacto + WhatsApp dinámico)
  ✅ FASE 6 — SEO avanzado (JSON-LD Restaurant + Book + Person)
  ⚙️  PENDIENTE — Verificar en browser real + optimizaciones pendientes

═══════════════════════════════════════════════
STACK TÉCNICO
═══════════════════════════════════════════════
- HTML5 semántico · CSS3 Vanilla (Custom Properties) · JS Puro
- Sin frameworks — máximo rendimiento (<1.5s load)
- Deploy destino: reyguerrero.co (cPanel/FTP o GitHub Actions)
- Menú separado en /menu/ como sub-página HTML indexable

═══════════════════════════════════════════════
CONTEXTO ESTRATÉGICO
═══════════════════════════════════════════════
El sitio es un "Documental Interactivo Transaccional":
  → Narrativa cultural afro-pacífica (scroll storytelling)
  → SEO técnico con Schema.org (Restaurant + Book + Person)
  → Motor de conversión: reservas, prensa, eventos corporativos
  → Medios cubiertos: El Tiempo, El País, Revista Semana, Der Spiegel,
    Canal Caracol, Canal RCN, Telepacífico, Blu Radio, W Radio

═══════════════════════════════════════════════
REGLAS DE SESIÓN
═══════════════════════════════════════════════
- Trabaja ÚNICAMENTE en /Rey Guerrero/
- No toques /Cobs/, /Remio/, /Valírica/ ni ningún otro cliente
- Commits incrementales en español con prefijo "feat(rg):" / "fix(rg):"
- Si necesitas verificar algo en browser, usa preview local
- Pausa antes de cualquier destructivo (borrar sección, refactor masivo)

¿Listo? Confirma branch activo y espera mis instrucciones.
```

---

## PROMPT DE APERTURA — REY GUERRERO (versión rápida)

```
Sesión Rey Guerrero · 2026-05-29
Branch: feature/rey-guerrero-2026-05-29 (ya activo)
Carpeta: ~/Documents/AA-Agent/Rey Guerrero/
Landing de 7 057 líneas — todas las 6 fases del plan completadas.
No toques otras carpetas. Confirma estado y espera instrucciones.
```

---

## NOTAS DE CONTINUIDAD — REY GUERRERO

| Item | Estado |
|---|---|
| Landing `index.html` | ✅ Construido (7 057 ln) — revisar en browser |
| Menú `/menu/` | ✅ HTML puro indexable (1 431 ln) |
| SEO JSON-LD | ✅ Restaurant + Book + Person |
| Assets imágenes | ✅ Inventario completo (platos, guardianas, libro, chef) |
| Logos SVG | ✅ 4 variantes (dark/light · logo/icon) |
| Medios SVG | ✅ 9 outlets (CO + internacional) |
| Deploy a reyguerrero.co | ⏳ Pendiente configurar |
| Google Analytics / eventos | ⏳ Pendiente |
| Optimización `.webp` masiva | ⏳ Pendiente |

