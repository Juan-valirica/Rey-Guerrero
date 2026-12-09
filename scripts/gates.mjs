#!/usr/bin/env node
/**
 * c6n · GATES — verificación de fases del Protocolo Web
 *
 * Uso:  node scripts/gates.mjs <0|1|2|3|all>
 *
 * Exit 0 = gate superado. Exit 1 = no se pasa de fase.
 * Sin dependencias externas: Node 18+ (fetch nativo).
 */

import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const arg = (process.argv[2] || 'all').toLowerCase()

// ─────────────────────────────── UI ───────────────────────────────
const C = {
  reset: '\x1b[0m', dim: '\x1b[2m', bold: '\x1b[1m',
  red: '\x1b[31m', green: '\x1b[32m', yellow: '\x1b[33m', cyan: '\x1b[36m',
}
const results = []
const ok    = (m, d) => { results.push({ s: 'ok', m }); console.log(`  ${C.green}✅${C.reset} ${m}${d ? `\n     ${C.dim}${d}${C.reset}` : ''}`) }
const fail  = (m, d) => { results.push({ s: 'fail', m }); console.log(`  ${C.red}🔴${C.reset} ${m}${d ? `\n     ${C.dim}${d}${C.reset}` : ''}`) }
const warn  = (m, d) => { results.push({ s: 'warn', m }); console.log(`  ${C.yellow}⚠️${C.reset}  ${m}${d ? `\n     ${C.dim}${d}${C.reset}` : ''}`) }
const head  = (t)    => console.log(`\n${C.bold}${C.cyan}${t}${C.reset}\n${C.dim}${'─'.repeat(t.length)}${C.reset}`)

// ────────────────────────── Config del proyecto ──────────────────────────
function readConfig () {
  const p = join(ROOT, '.protocolo', 'config.json')
  if (existsSync(p)) return JSON.parse(readFileSync(p, 'utf8'))
  // fallback: extraer dominio de CLAUDE.md
  const claude = existsSync(join(ROOT, 'CLAUDE.md')) ? readFileSync(join(ROOT, 'CLAUDE.md'), 'utf8') : ''
  const m = claude.match(/\*\*Dominio\*\*\s*\|\s*`?(https?:\/\/[^\s`|]+)`?/)
  return { domain: m ? m[1].replace(/\/+$/, '') : null }
}

// ───────────────── Verificador genérico de checklist ─────────────────
const PLACEHOLDER = /\[(CLIENTE|NOMBRE|dominio|\.\.\.|n)\]|\[https:\/\/ejemplo\.com\]/i

function checkList (file, label) {
  const path = join(ROOT, '.protocolo', file)
  if (!existsSync(path)) return fail(`${label}: falta ${file}`)

  const txt = readFileSync(path, 'utf8')
  const lines = txt.split('\n')

  // Solo cuentan los checkboxes fuera de bloques de código
  let inCode = false
  const boxes = []
  for (const l of lines) {
    if (l.trim().startsWith('```')) { inCode = !inCode; continue }
    if (inCode) continue
    const m = l.match(/^\s*-\s*\[( |x|X)\]\s*(.+)$/)
    if (m) boxes.push({ done: m[1].toLowerCase() === 'x', text: m[2].trim() })
  }

  const pending = boxes.filter(b => !b.done)
  if (boxes.length === 0) return fail(`${label}: sin checkboxes detectados en ${file}`)

  if (pending.length === 0) {
    ok(`${label}: ${boxes.length}/${boxes.length} ítems completos`)
  } else {
    fail(
      `${label}: ${boxes.length - pending.length}/${boxes.length} completos — ${pending.length} pendientes`,
      pending.slice(0, 6).map(p => `· ${p.text.slice(0, 84)}`).join('\n     ') +
        (pending.length > 6 ? `\n     · …y ${pending.length - 6} más` : '')
    )
  }

  const holders = lines.filter(l => PLACEHOLDER.test(l) && !l.trim().startsWith('>')).length
  if (holders > 0) warn(`${label}: ${holders} línea(s) con placeholders sin rellenar`)
}

// ───────────────── Verificación de gates.md ─────────────────
function checkGateSigned (n) {
  const p = join(ROOT, '.protocolo', 'gates.md')
  if (!existsSync(p)) return warn('gates.md no encontrado')
  const txt = readFileSync(p, 'utf8')
  const block = txt.split(/^## /m).find(b => b.startsWith(`🚦 GATE ${n}`))
  if (!block) return warn(`gates.md: no hay bloque para el gate ${n}`)
  if (/\*\*Estado:\*\*\s*⬜/.test(block)) warn(`gate ${n} aún no firmado en gates.md (fírmalo al pasar)`)
}

// ═══════════════════ GATE 2 — verificación técnica en vivo ═══════════════════

const AI_CRAWLERS_CITATION = ['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended']

async function get (url, ua = 'Mozilla/5.0 (compatible; c6n-gate/2.0)') {
  try {
    const r = await fetch(url, { headers: { 'User-Agent': ua }, redirect: 'follow' })
    return { status: r.status, headers: r.headers, body: await r.text() }
  } catch (e) {
    return { error: e.message }
  }
}

async function gate2Technical (domain) {
  if (!domain) {
    warn('Sin dominio configurado — checks técnicos omitidos', 'Rellena "Dominio" en CLAUDE.md o crea .protocolo/config.json')
    return
  }

  // 1 · Contenido en HTML del servidor (crawler ciego)
  const blind = await get(domain, 'Mozilla/5.0 (compatible; GPTBot/1.0; +https://openai.com/gptbot)')
  if (blind.error) {
    fail(`No se pudo alcanzar ${domain}`, blind.error)
  } else {
    const h1 = blind.body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)
    const textLen = blind.body.replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().length

    if (h1) ok('H1 presente en el HTML del servidor', h1[1].replace(/<[^>]+>/g, '').trim().slice(0, 80))
    else fail('No hay H1 en el HTML servido a un crawler de IA', 'El contenido depende de JS → los crawlers que no renderizan no lo ven')

    if (textLen > 1000) ok(`Contenido en HTML sin JS: ~${textLen} caracteres`)
    else fail(`Solo ~${textLen} caracteres de texto en el HTML servido`, 'Umbral c6n: >1000. Revisa el rendering.')

    // 2 · noindex heredado
    if (/<meta[^>]+name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(blind.body))
      fail('¡La home tiene noindex!', 'Apaga las AI features. Suele venir heredado de staging.')
    else ok('Sin noindex en la home')

    const xr = blind.headers?.get?.('x-robots-tag')
    if (xr && /noindex/i.test(xr)) fail('Cabecera X-Robots-Tag con noindex', xr)

    // 3 · nosnippet / max-snippet:0
    if (/nosnippet|max-snippet\s*:\s*0/i.test(blind.body))
      fail('nosnippet o max-snippet:0 detectado', 'Excluye la página de AI features y snippets')
    else ok('Sin nosnippet / max-snippet:0')

    // 4 · Canonical
    const can = blind.body.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)
    if (can) ok('Canonical presente', can[1])
    else fail('Sin canonical autorreferencial en la home')

    // 5 · Schema Organization + sameAs
    const ld = [...blind.body.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)]
    if (ld.length === 0) {
      warn('Sin JSON-LD en la home', 'No es requisito de AI features, pero sí de rich results')
    } else {
      const all = ld.map(m => m[1]).join(' ')
      ok(`JSON-LD presente (${ld.length} bloque/s)`)
      if (/"@type"\s*:\s*"?(Organization|LocalBusiness)/i.test(all)) {
        ok('Schema Organization/LocalBusiness detectado')
        if (/"sameAs"/i.test(all)) ok('sameAs presente — clave para construcción de entidad')
        else fail('Organization SIN sameAs', 'Es la palanca de entidad. Ver .protocolo/00-intel.md § 0.4')
      } else {
        fail('No se detecta Organization ni LocalBusiness')
      }
    }
  }

  // 6 · robots.txt — crawlers de IA
  const rob = await get(`${domain}/robots.txt`)
  if (rob.error || rob.status >= 400) {
    fail('robots.txt no accesible', rob.error || `HTTP ${rob.status}`)
  } else {
    ok('robots.txt accesible')
    const body = rob.body
    const blocked = []
    for (const ua of AI_CRAWLERS_CITATION) {
      const re = new RegExp(`User-agent:\\s*${ua}[\\s\\S]*?(?=User-agent:|$)`, 'i')
      const blk = body.match(re)
      if (blk && /Disallow:\s*\/\s*$/im.test(blk[0])) blocked.push(ua)
    }
    if (blocked.length) fail(`Crawlers de CITACIÓN bloqueados: ${blocked.join(', ')}`, 'Bloquearlos = no aparecer en respuestas de IA')
    else ok('Crawlers de citación no bloqueados')

    if (/Sitemap:/i.test(body)) ok('Sitemap declarado en robots.txt')
    else fail('robots.txt no declara Sitemap')

    // 7 · Conflicto Disallow + noindex
    const disallowed = [...body.matchAll(/^\s*Disallow:\s*(\/\S+)/gim)].map(m => m[1])
    if (disallowed.length) {
      let conflicts = 0
      for (const path of disallowed.slice(0, 8)) {
        const r = await get(`${domain}${path}`)
        if (!r.error && r.body && /<meta[^>]+name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(r.body)) {
          fail(`Conflicto Disallow + noindex en ${path}`, 'El crawler nunca lee el noindex. Elige uno. (Caso Claude, jul 2026)')
          conflicts++
        }
      }
      if (conflicts === 0) ok(`Sin conflictos Disallow+noindex (${Math.min(disallowed.length, 8)} rutas revisadas)`)
    }
  }

  // 8 · Sitemap
  const sm = await get(`${domain}/sitemap.xml`)
  if (sm.error || sm.status >= 400) {
    fail('sitemap.xml no accesible', sm.error || `HTTP ${sm.status}`)
  } else {
    const urls = (sm.body.match(/<loc>/g) || []).length
    const mods = (sm.body.match(/<lastmod>/g) || []).length
    ok(`sitemap.xml accesible — ${urls} URLs`)
    if (mods === 0) warn('sitemap sin <lastmod>', 'IndexNow y los crawlers lo usan para priorizar')
    else ok(`${mods} entradas con lastmod`)
  }

  // 9 · llms.txt (informativo)
  const llms = await get(`${domain}/llms.txt`)
  if (llms.error || llms.status >= 400) warn('Sin llms.txt', 'Google lo ignora explícitamente. Opcional, coste ~0. Nunca como línea de factura.')
  else ok('llms.txt presente (Google lo ignora — es cortesía para otros motores)')

  // 10 · HTTPS + redirección
  if (!domain.startsWith('https://')) fail('El dominio configurado no es HTTPS')
  else ok('HTTPS')
}

// ═══════════════════════════ Runner ═══════════════════════════

async function runGate (n, cfg) {
  head(`🚦 GATE ${n} — ${['Inteligencia de sector', 'UX/UI + marca', 'SEO + GEO técnico', 'Contenidos'][n]}`)
  const files = ['00-intel.md', '01-uxui.md', '02-seo-geo.md', '03-contenidos.md']
  checkList(files[n], `Checklist Fase ${n}`)

  if (n === 1) {
    for (const f of ['DESIGN.md', 'UX.md']) {
      const p = join(ROOT, f)
      if (!existsSync(p)) { fail(`Falta ${f}`); continue }
      const t = readFileSync(p, 'utf8')
      if (PLACEHOLDER.test(t)) fail(`${f} tiene placeholders sin rellenar`)
      else ok(`${f} completo`)
      if (f === 'DESIGN.md') {
        if (/^name:\s*"?\[/m.test(t)) fail('DESIGN.md: campo requerido `name` sin rellenar')
        if (/primary:\s*"#000000"/.test(t)) fail('DESIGN.md: campo requerido `colors.primary` sin rellenar')
      }
    }
  }

  if (n === 2) {
    const p = join(ROOT, 'SEO.md')
    if (!existsSync(p)) fail('Falta SEO.md')
    else if (PLACEHOLDER.test(readFileSync(p, 'utf8'))) fail('SEO.md tiene placeholders sin rellenar')
    else ok('SEO.md completo')
    await gate2Technical(cfg.domain)
  }

  if (n === 3) {
    const p = join(ROOT, '.protocolo', 'baseline-citacion.md')
    if (!existsSync(p)) fail('Falta baseline-citacion.md')
    else {
      const t = readFileSync(p, 'utf8')
      const rows = (t.match(/^\|\s*(ChatGPT|Perplexity|Gemini|Google AI Mode)\s*\|/gim) || []).length
      if (rows < 12) fail(`baseline-citacion.md: solo ${rows} ejecuciones registradas`, 'Mínimo 12 (4 motores × 3 runs) por query. Un solo disparo no es un dato.')
      else ok(`baseline-citacion.md: ${rows} ejecuciones registradas`)
    }
  }

  checkGateSigned(n)
}

// ─────────────────────────── main ───────────────────────────
const cfg = readConfig()
const version = existsSync(join(ROOT, '.protocolo', 'VERSION'))
  ? readFileSync(join(ROOT, '.protocolo', 'VERSION'), 'utf8').trim() : '?'

console.log(`\n${C.bold}c6n · GATES${C.reset}  ${C.dim}· protocolo v${version}${cfg.domain ? ` · ${cfg.domain}` : ''}${C.reset}`)

const gates = arg === 'all' ? [0, 1, 2, 3] : [parseInt(arg, 10)]
if (gates.some(g => Number.isNaN(g) || g < 0 || g > 3)) {
  console.error(`\n${C.red}Uso: node scripts/gates.mjs <0|1|2|3|all>${C.reset}\n`)
  process.exit(2)
}

for (const g of gates) await runGate(g, cfg)

const fails = results.filter(r => r.s === 'fail').length
const warns = results.filter(r => r.s === 'warn').length
const oks   = results.filter(r => r.s === 'ok').length

head('RESULTADO')
console.log(`  ${C.green}${oks} ok${C.reset} · ${C.yellow}${warns} avisos${C.reset} · ${C.red}${fails} fallos${C.reset}`)

if (fails > 0) {
  console.log(`\n${C.red}${C.bold}🔴 GATE NO SUPERADO — no se pasa de fase.${C.reset}`)
  console.log(`${C.dim}   No firmes gates.md. El exit code manda, no el criterio.${C.reset}\n`)
  process.exit(1)
}
console.log(`\n${C.green}${C.bold}✅ GATE SUPERADO${C.reset} — firma en .protocolo/gates.md con la evidencia de arriba.\n`)
process.exit(0)
