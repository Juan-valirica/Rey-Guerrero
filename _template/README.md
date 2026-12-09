# Rey Guerrero · Template System

Sistema de plantillas para páginas internas. Mantiene el chrome (header, footer, drawer) consistente entre todas las URLs sin depender de PHP/SSI/build pipeline.

---

## 📂 Estructura

```
ReyGuerrero/
├── assets/
│   ├── css/global.css        ← Design system + chrome shared
│   └── js/global.js          ← Header behaviour + drawer + active-nav
├── _template/
│   ├── header.html           ← FUENTE ÚNICA del header
│   ├── footer.html           ← FUENTE ÚNICA del footer
│   ├── page.html             ← Skeleton para nuevas páginas
│   └── README.md             ← Este archivo
└── scripts/
    └── sync-partials.sh      ← Propagador a páginas reales
```

---

## 🆕 Crear una nueva página interna

1. **Copia el skeleton** al directorio destino:
   ```bash
   mkdir -p ReyGuerrero/mi-pagina
   cp ReyGuerrero/_template/page.html ReyGuerrero/mi-pagina/index.html
   ```

2. **Reemplaza placeholders** del skeleton:
   - `{{PAGE_TITLE}}` → título de la página (SEO)
   - `{{PAGE_DESCRIPTION}}` → meta description (140-160 chars)
   - `{{PAGE_PATH}}` → ruta absoluta, ej. `/mi-pagina/`
   - `{{BREADCRUMB_CURRENT}}` → nombre del breadcrumb
   - `{{HERO_OVERLINE}}` / `{{HERO_TITLE}}` / `{{HERO_LEAD}}` → hero copy
   - `{{HEADER_PLACEHOLDER}}` → **dejalo vacío**, el sync script lo rellena
   - `{{FOOTER_PLACEHOLDER}}` → **dejalo vacío**, el sync script lo rellena

3. **Asegúrate de mantener los markers** intactos:
   ```html
   <!-- HEADER:START -->
   <!-- HEADER:END -->
   <!-- FOOTER:START -->
   <!-- FOOTER:END -->
   ```

4. **Corre el sync** para inyectar header/footer:
   ```bash
   bash ReyGuerrero/scripts/sync-partials.sh
   ```

5. Listo. Tu página ya tiene el chrome global.

---

## 🔁 Cambiar el header o footer

Cuando quieras editar el nav, logo, footer, etc. **en todas las páginas a la vez**:

1. Edita SOLO `_template/header.html` o `_template/footer.html`.
2. Corre el sync:
   ```bash
   bash ReyGuerrero/scripts/sync-partials.sh
   ```
3. El script encuentra todas las páginas con markers y reemplaza el contenido entre `:START` y `:END`.

### Comandos útiles

```bash
# Vista previa sin escribir cambios
bash ReyGuerrero/scripts/sync-partials.sh --dry-run

# Muestra el diff de cada archivo
bash ReyGuerrero/scripts/sync-partials.sh --verbose

# Ayuda
bash ReyGuerrero/scripts/sync-partials.sh --help
```

---

## 🛡️ Qué páginas son ignoradas

El sync script **solo toca archivos que tienen los markers**. Por eso:

- ✅ Páginas internas (con markers) → sí se sincronizan
- ❌ `ReyGuerrero/index.html` (landing) → ignorado (CSS/JS inline propio)
- ❌ `ReyGuerrero/menu/index.html` → ignorado (chrome propio del menú)
- ❌ Cualquier `*.html` sin markers → ignorado

Esto es intencional: el landing y el menú tienen estilos/markup propios. Los markers actúan como opt-in explícito.

---

## 🎨 Design tokens compartidos

Los tokens (colores, fuentes, spacing, easing) viven en `assets/css/global.css :root`.

Si cambias un token, considera actualizar también el `<style>` interno del landing (`ReyGuerrero/index.html` línea ~112). Por ahora son dos copias paralelas (estrategia C1); una futura Fase 12.5 podría extraerlas al global.

---

## ⚙️ Workflow recomendado por sesión

```bash
# 1. Editar el template
vim ReyGuerrero/_template/header.html

# 2. Preview
bash ReyGuerrero/scripts/sync-partials.sh --dry-run

# 3. Aplicar
bash ReyGuerrero/scripts/sync-partials.sh

# 4. Verificar visualmente
open http://localhost:8765/

# 5. Commit (incluye template + páginas actualizadas)
git add ReyGuerrero/_template ReyGuerrero/**/index.html
git commit -m "refine(rg): nav actualizado y sincronizado a todas las internas"
```

---

## 🚨 Reglas

- Nunca edites el contenido entre `<!-- HEADER:START -->` y `<!-- HEADER:END -->` directamente en una página interna — se sobrescribirá al próximo sync.
- Si necesitas que una página tenga un nav distinto, **no incluyas los markers** y manejá tu propio header inline.
- El sync **no toca** estilos page-specific ni el contenido del `<main>`. Es seguro correrlo cuantas veces quieras.
