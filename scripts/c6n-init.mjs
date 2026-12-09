#!/usr/bin/env node
/**
 * c6n-init — arranca un proyecto web nuevo desde la plantilla del Protocolo.
 *
 * Uso:
 *   node scripts/c6n-init.mjs <nombre-cliente> [--domain https://cliente.com] [--stack astro]
 *
 * Copia la plantilla, sustituye placeholders, sella la VERSION del protocolo
 * e inicializa git con el primer commit. Sin este paso, cada proyecto arranca
 * a mano — y ahí es donde empieza la deriva.
 */

import { readFileSync, writeFileSync, mkdirSync, cpSync, existsSync, readdirSync, statSync } from 'node:fs'
import { execSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { dirname, join, relative } from 'node:path'

const TEMPLATE = join(dirname(fileURLToPath(import.meta.url)), '..')
const C = { reset: '\x1b[0m', dim: '\x1b[2m', bold: '\x1b[1m', green: '\x1b[32m', cyan: '\x1b[36m', red: '\x1b[31m', yellow: '\x1b[33m' }

// ── args ──
const args = process.argv.slice(2)
const name = args.find(a => !a.startsWith('--'))
const getFlag = f => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : null }

if (!name) {
  console.error(`\n${C.red}Uso:${C.reset} node scripts/c6n-init.mjs <nombre-cliente> [--domain https://…] [--stack astro|next|wordpress]\n`)
  process.exit(1)
}

const slug   = name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const target = join(process.cwd(), `cliente-${slug}`)
const domain = getFlag('--domain') || ''
const stack  = getFlag('--stack')  || 'Astro'
const market = getFlag('--market') || 'España'

if (existsSync(target)) {
  console.error(`\n${C.red}Ya existe:${C.reset} ${target}\n`)
  process.exit(1)
}

const version = readFileSync(join(TEMPLATE, '.protocolo', 'VERSION'), 'utf8').trim()

console.log(`\n${C.bold}c6n-init${C.reset} ${C.dim}· protocolo v${version}${C.reset}`)
console.log(`  Cliente: ${C.cyan}${name}${C.reset}`)
console.log(`  Destino: ${C.dim}${target}${C.reset}`)

// ── copiar plantilla ──
mkdirSync(target, { recursive: true })
for (const entry of readdirSync(TEMPLATE)) {
  if (['node_modules', '.git', 'docs'].includes(entry)) continue
  cpSync(join(TEMPLATE, entry), join(target, entry), { recursive: true })
}
mkdirSync(join(target, 'src'), { recursive: true })

// ── sustituir placeholders ──
const REPLACEMENTS = [
  [/\[CLIENTE\]/g, name],
  [/\[NOMBRE\]/g, name],
  [/\[https:\/\/ejemplo\.com\]/g, domain || '[PENDIENTE]'],
  [/\[https:\/\/dominio\]/g, domain || '[PENDIENTE]'],
  [/https:\/\/\[dominio\]/g, domain || 'https://PENDIENTE'],
  [/\[Astro \/ Next\.js \/ WordPress\]/g, stack],
  [/\[España \/ LATAM \/ ambos\]/g, market],
  [/\[España \/ LATAM\]/g, market],
]

function walk (dir) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e)
    if (statSync(p).isDirectory()) { if (e !== 'node_modules' && e !== '.git') walk(p); continue }
    if (!/\.(md|json|mjs|txt|js|ts)$/.test(e)) continue
    let t = readFileSync(p, 'utf8')
    const before = t
    for (const [re, val] of REPLACEMENTS) t = t.replace(re, val)
    if (t !== before) writeFileSync(p, t)
  }
}
walk(target)

// ── config del proyecto ──
writeFileSync(join(target, '.protocolo', 'config.json'), JSON.stringify({
  client: name,
  slug,
  domain: domain || null,
  stack,
  market,
  protocolVersion: version,
  phase: 0,
  gatesPassed: [],
}, null, 2) + '\n')

// ── .gitignore ──
writeFileSync(join(target, '.gitignore'), [
  'node_modules/', 'dist/', '.env', '.env.*', '.DS_Store',
  '# los reportes de auditoría SÍ se versionan — son la evidencia del gate', ''
].join('\n'))

// ── README ──
writeFileSync(join(target, 'README.md'), `# ${name}

Proyecto web c6n · **Protocolo v${version}**

| | |
|---|---|
| Dominio | ${domain || '_pendiente_'} |
| Stack | ${stack} |
| Mercado | ${market} |
| Fase actual | 0 |

## Cómo se trabaja aquí

1. **Una sesión de Claude Code = una fase.** Arranca siempre con:
   > \`Lee CLAUDE.md y .protocolo/. Ejecuta la Fase N según su checklist.\`
2. Los hallazgos van **dentro** del checklist de la fase, con su evidencia.
3. Al cerrar la fase: \`npm run gate:N\`. Si falla, no se pasa.
4. Gate en verde → firmar en \`.protocolo/gates.md\` → commit.

\`\`\`bash
npm run gate:0     # …hasta gate:3
npm run gate:all
\`\`\`

> El repo es la fuente de verdad, no el chat.
`)

// ── git ──
try {
  execSync('git init -q', { cwd: target, stdio: 'ignore' })
  execSync('git add -A', { cwd: target, stdio: 'ignore' })
  execSync(`git commit -q -m "chore: scaffold desde protocolo c6n v${version}"`, { cwd: target, stdio: 'ignore' })
  console.log(`  ${C.green}✅${C.reset} git inicializado con commit de scaffold`)
} catch {
  console.log(`  ${C.yellow}⚠️${C.reset}  git no inicializado (hazlo a mano)`)
}

console.log(`\n${C.green}${C.bold}✅ Proyecto creado${C.reset}\n`)
console.log(`${C.bold}Siguiente paso:${C.reset}`)
console.log(`  cd cliente-${slug}`)
console.log(`  ${C.dim}# abrir Claude Code y decir:${C.reset}`)
console.log(`  ${C.cyan}"Lee CLAUDE.md y .protocolo/. Ejecuta la Fase 0 según .protocolo/00-intel.md"${C.reset}\n`)
