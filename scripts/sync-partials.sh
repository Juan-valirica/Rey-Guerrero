#!/usr/bin/env bash
# ═══════════════════════════════════════════════════════════════════
# REY GUERRERO · sync-partials.sh
# Propaga _template/header.html y _template/footer.html a cualquier
# archivo *.html que contenga los markers correspondientes.
#
# Uso:
#   bash scripts/sync-partials.sh            # aplica cambios
#   bash scripts/sync-partials.sh --dry-run  # solo muestra qué cambiaría
#   bash scripts/sync-partials.sh --verbose  # muestra diff por archivo
#
# Markers esperados en cada página interna:
#   <!-- HEADER:START -->
#   ...contenido reemplazable...
#   <!-- HEADER:END -->
#
#   <!-- FOOTER:START -->
#   ...contenido reemplazable...
#   <!-- FOOTER:END -->
#
# Archivos SIN markers se ignoran (landing y /menu/ quedan intactos).
# ═══════════════════════════════════════════════════════════════════

set -euo pipefail

# ── Resolución de paths ───────────────────────────────────────────
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
HEADER_FILE="$ROOT_DIR/_template/header.html"
FOOTER_FILE="$ROOT_DIR/_template/footer.html"

# ── Flags ─────────────────────────────────────────────────────────
DRY_RUN=0
VERBOSE=0
for arg in "$@"; do
  case "$arg" in
    --dry-run) DRY_RUN=1 ;;
    --verbose) VERBOSE=1 ;;
    -h|--help)
      sed -n '2,25p' "$0"
      exit 0
      ;;
    *)
      echo "✗ flag desconocida: $arg" >&2
      exit 2
      ;;
  esac
done

# ── Validaciones ──────────────────────────────────────────────────
[[ -f "$HEADER_FILE" ]] || { echo "✗ no existe $HEADER_FILE" >&2; exit 1; }
[[ -f "$FOOTER_FILE" ]] || { echo "✗ no existe $FOOTER_FILE" >&2; exit 1; }

# ── Función de reemplazo entre markers ────────────────────────────
# Args: $1=marker_name (HEADER|FOOTER)  $2=partial_file  $3=target_file
replace_block() {
  local marker="$1"
  local partial="$2"
  local target="$3"
  local start_tag="<!-- ${marker}:START -->"
  local end_tag="<!-- ${marker}:END -->"

  awk -v start="$start_tag" -v end="$end_tag" -v partial="$partial" '
    BEGIN { in_block = 0 }
    {
      if (index($0, start) > 0) {
        print
        in_block = 1
        # Inserta contenido del partial sin trailing newline duplicado
        while ((getline line < partial) > 0) print line
        close(partial)
        next
      }
      if (index($0, end) > 0) {
        in_block = 0
        print
        next
      }
      if (!in_block) print
    }
  ' "$target"
}

# ── Descubrir targets ─────────────────────────────────────────────
# Cualquier *.html bajo ROOT_DIR que contenga al menos un marker.
TARGETS=()
while IFS= read -r f; do
  if grep -qE '<!-- (HEADER|FOOTER):START -->' "$f" 2>/dev/null; then
    TARGETS+=("$f")
  fi
done < <(find "$ROOT_DIR" -name '*.html' \
              -not -path "$ROOT_DIR/_template/*" \
              -not -path "*/node_modules/*" \
              -not -path "*/.git/*")

if [[ ${#TARGETS[@]} -eq 0 ]]; then
  echo "ℹ  Sin targets: ningún *.html bajo $ROOT_DIR tiene markers HEADER/FOOTER."
  echo "   Tip: añadí markers <!-- HEADER:START --> ... <!-- HEADER:END --> a tu página."
  exit 0
fi

echo "┌─ Sync partials"
echo "│  header source: ${HEADER_FILE#$ROOT_DIR/}"
echo "│  footer source: ${FOOTER_FILE#$ROOT_DIR/}"
echo "│  targets: ${#TARGETS[@]}"
[[ $DRY_RUN -eq 1 ]] && echo "│  MODO: dry-run (sin cambios)"
echo "└─"
echo

# ── Procesar cada target ──────────────────────────────────────────
UPDATED=0
SKIPPED=0

for target in "${TARGETS[@]}"; do
  rel="${target#$ROOT_DIR/}"
  has_header=0; has_footer=0
  grep -q '<!-- HEADER:START -->' "$target" && has_header=1
  grep -q '<!-- FOOTER:START -->' "$target" && has_footer=1

  tmp="$(mktemp)"
  cp "$target" "$tmp"

  if [[ $has_header -eq 1 ]]; then
    replace_block HEADER "$HEADER_FILE" "$tmp" > "${tmp}.new" && mv "${tmp}.new" "$tmp"
  fi
  if [[ $has_footer -eq 1 ]]; then
    replace_block FOOTER "$FOOTER_FILE" "$tmp" > "${tmp}.new" && mv "${tmp}.new" "$tmp"
  fi

  # ── Resolver {{BASE}} según profundidad de la página ──────────────
  # Home (raíz) = "" · 1 nivel = "../" · 2 niveles = "../../" · etc.
  # Así los enlaces internos funcionan tanto en la raíz del dominio
  # (reyguerrero.co) como en un subpath (/proyectos/rey-guerrero/).
  dir="$(dirname "$rel")"
  prefix=""
  if [[ "$dir" != "." ]]; then
    depth="$(awk -F'/' '{print NF}' <<< "$dir")"
    for ((d = 0; d < depth; d++)); do prefix+="../"; done
  fi
  sed "s|{{BASE}}|${prefix}|g" "$tmp" > "${tmp}.b" && mv "${tmp}.b" "$tmp"

  if cmp -s "$target" "$tmp"; then
    echo "  · $rel  (sin cambios)"
    SKIPPED=$((SKIPPED + 1))
    rm "$tmp"
    continue
  fi

  if [[ $VERBOSE -eq 1 ]]; then
    echo "  ✎ $rel  (diff):"
    diff -u "$target" "$tmp" | sed 's/^/      /' || true
  fi

  if [[ $DRY_RUN -eq 1 ]]; then
    echo "  ✎ $rel  (cambiaría)"
  else
    mv "$tmp" "$target"
    echo "  ✓ $rel"
  fi
  UPDATED=$((UPDATED + 1))
  [[ -f "$tmp" ]] && rm -f "$tmp"
done

echo
if [[ $DRY_RUN -eq 1 ]]; then
  echo "→ Dry-run: $UPDATED cambiaría(n), $SKIPPED sin cambios."
else
  echo "→ Hecho: $UPDATED actualizado(s), $SKIPPED sin cambios."
fi
