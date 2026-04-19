/**
 * PDF price list parser for Mazda models.
 * Usage: npx tsx scripts/parse-cennik.ts --model cx5
 *
 * Reads /data/cennik_*[model]*.pdf, extracts text, writes src/data/[model].json.
 * The output is a best-effort parse that will need manual review.
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')

// Lazy import pdf-parse to avoid issues if not installed
async function parsePdf(buffer: Buffer): Promise<string> {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const pdfParse = (await import('pdf-parse')).default
  const result = await pdfParse(buffer)
  return result.text
}

const MODEL_FILE_MAP: Record<string, string[]> = {
  cx5:  ['cennik_nowa-mazda-cx-5_04.26.pdf'],
  cx30: ['cennik_mazda-cx-30-2027_04.26.pdf'],
  cx80: ['cennik_mazda-cx-80_04.2026.pdf'],
  mazda3hb: ['cennik_mazda3-hb-2027_04.26.pdf'],
  mazda3sd: ['cennik_mazda3-sd-2027_04.26.pdf'],
}

const KNOWN_VERSIONS = [
  'Prime-Line', 'Exclusive-Line', 'Homura', 'Takumi',
  'Homura Plus', 'Takumi Plus', 'Center-Line', 'Attraction', 'Sports-Line',
  'Newground', 'Exclusive', 'Sports',
]

const VERSION_SLUG: Record<string, string> = {
  'Prime-Line':     'prime',
  'Exclusive-Line': 'exclusive',
  'Homura':         'homura',
  'Takumi':         'takumi',
  'Homura Plus':    'homura_plus',
  'Takumi Plus':    'takumi_plus',
  'Center-Line':    'center',
  'Attraction':     'attraction',
  'Sports-Line':    'sports_line',
  'Newground':      'newground',
  'Exclusive':      'exclusive',
  'Sports':         'sports',
}

function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')
}

/** Extract price lines: matches patterns like "226 700" or "226700" */
function extractPrices(text: string): Array<{ label: string; price: number }> {
  const results: Array<{ label: string; price: number }> = []
  const lines = text.split('\n')

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()
    // Look for lines with large numbers (prices in PLN, 3-6 digits)
    const priceMatch = line.match(/(\d{2,3}[\s ]\d{3})\s*(?:zł|PLN)?$/)
    if (priceMatch) {
      const priceStr = priceMatch[1].replace(/\s/g, '')
      const price = parseInt(priceStr, 10)
      if (price >= 50000 && price <= 999999) {
        const label = line.replace(priceMatch[0], '').trim()
        if (label) results.push({ label, price })
      }
    }
  }
  return results
}

/** Find version names in text */
function extractVersions(text: string): string[] {
  const found: string[] = []
  for (const ver of KNOWN_VERSIONS) {
    if (text.includes(ver) && !found.includes(ver)) {
      found.push(ver)
    }
  }
  return found
}

/** Extract engine names — look for KM + fuel type patterns */
function extractEngines(text: string): Array<{ label: string; tag: string }> {
  const engines: Array<{ label: string; tag: string }> = []
  const re = /(\d{2,3})\s*KM/g
  let m: RegExpExecArray | null
  const seen = new Set<string>()
  while ((m = re.exec(text)) !== null) {
    const kw = `${m[1]} KM`
    if (!seen.has(kw)) {
      seen.add(kw)
      // Try to find fuel type near this match
      const ctx = text.substring(Math.max(0, m.index - 80), m.index + 80)
      const tag = ctx.includes('PHEV') ? 'PHEV' :
                  ctx.includes('e-SKYACTIV') ? 'e-SKYACTIV' :
                  ctx.includes('diesel') || ctx.includes('Diesel') ? 'Diesel' : 'Benzyna'
      engines.push({ label: kw, tag })
    }
  }
  return engines
}

async function parseModel(modelKey: string) {
  const files = MODEL_FILE_MAP[modelKey]
  if (!files) {
    console.error(`Unknown model: ${modelKey}. Available: ${Object.keys(MODEL_FILE_MAP).join(', ')}`)
    process.exit(1)
  }

  let fullText = ''
  for (const file of files) {
    const pdfPath = path.join(ROOT, 'data', file)
    if (!fs.existsSync(pdfPath)) {
      console.warn(`PDF not found: ${pdfPath}`)
      continue
    }
    console.log(`Parsing: ${file}`)
    const buffer = fs.readFileSync(pdfPath)
    const text = await parsePdf(buffer)
    fullText += '\n' + text
  }

  if (!fullText.trim()) {
    console.error('No text extracted from PDFs.')
    process.exit(1)
  }

  // Dump raw text for manual inspection
  const rawOut = path.join(ROOT, `data/${modelKey}_raw.txt`)
  fs.writeFileSync(rawOut, fullText)
  console.log(`Raw text written to: ${rawOut}`)

  const versions = extractVersions(fullText)
  const priceLines = extractPrices(fullText)
  const engines = extractEngines(fullText)

  console.log(`Found versions: ${versions.join(', ')}`)
  console.log(`Found ${priceLines.length} price lines`)
  console.log(`Found engines: ${engines.map(e => e.label).join(', ')}`)

  // Build a minimal JSON scaffold — needs manual completion
  const versionIds = versions.map(v => VERSION_SLUG[v] ?? slugify(v))

  const output = {
    _stub: false,
    _needs_review: true,
    model: modelKey.toUpperCase().replace('CX', 'CX-'),
    year: new Date().getFullYear(),
    versions: versionIds,
    versionNames: Object.fromEntries(versions.map((v, i) => [versionIds[i], v])),
    prices: Object.fromEntries(
      engines.map(e => [
        slugify(e.label),
        Object.fromEntries(versionIds.map(v => [v, null as number | null])),
      ])
    ),
    engines: engines.map(e => ({
      id: slugify(e.label),
      label: e.label,
      name: e.label,
      tag: e.tag,
      type: e.tag.toLowerCase().includes('phev') ? 'phev' :
            e.tag.toLowerCase().includes('diesel') ? 'diesel' : 'mhev',
    })),
    native: Object.fromEntries(versionIds.map(v => [v, [] as string[]])),
    packages: {},
    upholstery: [],
    features: [],
    featureGroups: [],
    colors: [],
    _raw_price_lines: priceLines.slice(0, 50),
  }

  const outPath = path.join(ROOT, 'src', 'data', `${modelKey}.json`)
  fs.writeFileSync(outPath, JSON.stringify(output, null, 2))
  console.log(`\nJSON scaffold written to: ${outPath}`)
  console.log('⚠️  This file needs manual review — prices, packages, features, and colors are not automatically populated.')
}

// CLI
const args = process.argv.slice(2)
const modelIdx = args.indexOf('--model')
if (modelIdx === -1 || !args[modelIdx + 1]) {
  console.log('Usage: npx tsx scripts/parse-cennik.ts --model <cx5|cx30|cx80|mazda3hb|mazda3sd>')
  process.exit(0)
}

parseModel(args[modelIdx + 1]).catch(err => {
  console.error(err)
  process.exit(1)
})
