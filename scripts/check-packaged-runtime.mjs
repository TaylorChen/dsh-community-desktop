import fs from 'node:fs'
import path from 'node:path'

const sourceModules = path.resolve('node_modules')
const packagedModules = path.resolve(
  'release/mac-arm64/DSH Community Desktop.app/Contents/Resources/app/node_modules',
)
const pending = ['@deepseek-ai/dsh']
const visited = new Set()
const missing = []

while (pending.length) {
  const name = pending.shift()
  if (visited.has(name)) continue
  visited.add(name)

  const sourceManifest = path.join(sourceModules, name, 'package.json')
  if (!fs.existsSync(sourceManifest)) {
    throw new Error(`本地 Harness 运行时依赖未安装：${name}`)
  }

  const manifest = JSON.parse(fs.readFileSync(sourceManifest, 'utf8'))
  const packagedManifest = path.join(packagedModules, name, 'package.json')
  if (!fs.existsSync(packagedManifest)) {
    missing.push(`${name}@${manifest.version}`)
  }

  for (const dependency of Object.keys(manifest.dependencies ?? {})) {
    if (!visited.has(dependency)) pending.push(dependency)
  }

  for (const dependency of Object.keys(manifest.peerDependencies ?? {})) {
    const isOptional = manifest.peerDependenciesMeta?.[dependency]?.optional === true
    const isInstalled = fs.existsSync(path.join(sourceModules, dependency, 'package.json'))
    if (isOptional && !isInstalled) continue
    if (!visited.has(dependency)) pending.push(dependency)
  }
}

if (missing.length) {
  throw new Error(
    `打包产物缺少 ${missing.length} 个 Harness 运行时依赖：\n${missing.sort().join('\n')}`,
  )
}

console.log(`Harness 运行时依赖闭包检查通过：${visited.size} 个包`)
