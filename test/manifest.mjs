// DSH 0.3 manifest regression test (no network, no game input).
import assert from 'node:assert/strict'
import fs from 'node:fs'

const root = new URL('../', import.meta.url)
const pkg = JSON.parse(fs.readFileSync(new URL('package.json', root), 'utf8'))

assert.equal(pkg.name, 'dsh-limbus')
assert.equal(pkg.version, '0.3.0')
assert.equal(pkg.engines?.dsh, '^0.3.0-rc.2', 'DSH engine range must include the running 0.3 release')
assert.equal(pkg.dsh?.bundle?.patch, './cordis.patch.yml')
assert.ok(fs.existsSync(new URL('cordis.patch.yml', root)), 'bundle patch must exist')
assert.equal(pkg.exports?.['./icon'], './icon.svg')
assert.equal(pkg.exports?.['./locale/*.json'], './locale/*.json')
assert.ok(fs.existsSync(new URL('locale/zh.json', root)))
assert.ok(fs.existsSync(new URL('locale/en.json', root)))

console.log('manifest ok: dsh-limbus 0.3.0, engines.dsh ^0.3.0-rc.2')
