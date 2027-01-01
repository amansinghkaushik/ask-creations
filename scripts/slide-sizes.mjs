import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const id = 'virtual:slide-sizes'

// Width and height from the header of a .webp file.
function webpSize(file) {
  const b = readFileSync(file)
  const kind = b.toString('latin1', 12, 16)
  if (kind === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1]
  if (kind === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]
  if (kind === 'VP8L') {
    const bits = b.readUInt32LE(21)
    return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1]
  }
  throw new Error(`Cannot read the size of ${file}`)
}

// Gives the site the real size of every case study slide, as { 'metric/01.webp': [2560, 1440] },
// so pages can hold the right space before a slide loads. Sizes update when a slide is replaced.
export default function slideSizes() {
  const dir = join(import.meta.dirname, '../src/assets/case-studies')
  return {
    name: 'slide-sizes',
    resolveId: (source) => (source === id ? `\0${id}` : undefined),
    load(source) {
      if (source !== `\0${id}`) return
      const files = readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.webp'))
      return `export default ${JSON.stringify(Object.fromEntries(files.map((f) => [f.replaceAll('\\', '/'), webpSize(join(dir, f))])))}`
    },
  }
}
