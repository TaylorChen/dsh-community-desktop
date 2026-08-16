import { execFileSync, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

const identities = execFileSync(
  'security',
  ['find-identity', '-v', '-p', 'codesigning'],
  { encoding: 'utf8' },
)
if (!identities.includes('Developer ID Application:')) {
  throw new Error('正式发布需要已安装的 Developer ID Application 签名证书')
}

const hasApiKey = ['APPLE_API_KEY', 'APPLE_API_KEY_ID', 'APPLE_API_ISSUER']
  .every((name) => process.env[name])
const hasAppleId = ['APPLE_ID', 'APPLE_APP_SPECIFIC_PASSWORD', 'APPLE_TEAM_ID']
  .every((name) => process.env[name])
const hasKeychainProfile = ['APPLE_KEYCHAIN', 'APPLE_KEYCHAIN_PROFILE']
  .every((name) => process.env[name])
if (!hasApiKey && !hasAppleId && !hasKeychainProfile) {
  throw new Error('正式发布需要配置一种 Apple notarization 认证方式')
}

const builder = path.resolve('node_modules/.bin/electron-builder')
const result = spawnSync(builder, ['--mac', 'dmg', 'zip', '--arm64'], {
  env: process.env,
  stdio: 'inherit',
})
if (result.error) throw result.error
if (result.status !== 0) process.exit(result.status ?? 1)

execFileSync(process.execPath, ['scripts/check-packaged-runtime.mjs'], {
  stdio: 'inherit',
})

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'))
const artifacts = ['dmg', 'zip'].map((extension) =>
  path.resolve(`release/DSH-Community-Desktop-${pkg.version}-arm64.${extension}`),
)
const checksums = artifacts.map((artifact) => {
  const digest = createHash('sha256').update(fs.readFileSync(artifact)).digest('hex')
  return `${digest}  ${path.basename(artifact)}`
})
fs.writeFileSync(path.resolve('release/SHA256SUMS'), `${checksums.join('\n')}\n`)

for (const artifact of artifacts) {
  execFileSync('spctl', ['-a', '-vv', '--type', 'open', '--context', 'context:primary-signature', artifact], {
    stdio: 'inherit',
  })
}
