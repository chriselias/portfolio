// Generates the site's favicons from one design: the lime logo mark on a dark tile.
// Run: node scripts/generate-icons.mjs
import fs from 'node:fs'
import sharp from 'sharp'

const INK = '#111111'
const ACCENT = '#D4F500'

/** Rounded dark tile with the lime mark. `radius` 0 = full-bleed (iOS rounds it itself). */
const svg = ({ radius = 8, inset = 7 } = {}) => {
  const mark = 32 - inset * 2
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="${radius}" fill="${INK}"/>
  <rect x="${inset}" y="${inset}" width="${mark}" height="${mark}" rx="${(mark * 0.32).toFixed(2)}" fill="${ACCENT}"/>
</svg>
`
}

const png = (source, size) =>
  sharp(Buffer.from(source), { density: 72 * (size / 32) * 2 })
    .resize(size, size)
    .png()
    .toBuffer()

/** ICO container holding PNG images (supported by every current browser). */
function ico(images) {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)
  let offset = 6 + images.length * 16
  const entries = images.map(({ size, data }) => {
    const e = Buffer.alloc(16)
    e.writeUInt8(size >= 256 ? 0 : size, 0)
    e.writeUInt8(size >= 256 ? 0 : size, 1)
    e.writeUInt16LE(1, 4)
    e.writeUInt16LE(32, 6)
    e.writeUInt32LE(data.length, 8)
    e.writeUInt32LE(offset, 12)
    offset += data.length
    return e
  })
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)])
}

const tile = svg()
fs.writeFileSync('app/icon.svg', tile)
fs.writeFileSync(
  'app/favicon.ico',
  ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(tile, size) })))),
)
fs.writeFileSync('app/apple-icon.png', await png(svg({ radius: 0, inset: 8 }), 180))
// Manifest icons: full-bleed so Android's mask shapes keep the mark inside the safe zone.
fs.writeFileSync('public/icon-192.png', await png(svg({ radius: 0, inset: 10 }), 192))
fs.writeFileSync('public/icon-512.png', await png(svg({ radius: 0, inset: 10 }), 512))
console.log('Wrote app/icon.svg, app/favicon.ico, app/apple-icon.png, public/icon-{192,512}.png')
