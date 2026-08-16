import fs from 'node:fs'
import path from 'node:path'

const iconset = path.resolve('build/icon.iconset')
const output = path.resolve('build/icon.icns')
const entries = [
  ['icp4', 'icon_16x16.png'],
  ['icp5', 'icon_32x32.png'],
  ['icp6', 'icon_32x32@2x.png'],
  ['ic07', 'icon_128x128.png'],
  ['ic08', 'icon_256x256.png'],
  ['ic09', 'icon_512x512.png'],
  ['ic10', 'icon_512x512@2x.png'],
]

const chunks = entries.map(([type, filename]) => {
  const png = fs.readFileSync(path.join(iconset, filename))
  const header = Buffer.alloc(8)
  header.write(type, 0, 4, 'ascii')
  header.writeUInt32BE(header.length + png.length, 4)
  return Buffer.concat([header, png])
})
const size = 8 + chunks.reduce((total, chunk) => total + chunk.length, 0)
const header = Buffer.alloc(8)
header.write('icns', 0, 4, 'ascii')
header.writeUInt32BE(size, 4)

fs.writeFileSync(output, Buffer.concat([header, ...chunks], size))
console.log(output)
