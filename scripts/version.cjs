// Run from any directory before publishing the static game.
const fs = require('node:fs')
const path = require('node:path')
const { createHash } = require('node:crypto')
const root = path.join(__dirname, '..')
const read = name => fs.readFileSync(path.join(root, name))
const html = read('index.html').toString()
const worker = read('offline.js').toString()
const scripts = []
const template = html.replace(/<script src="([\w.-]+\.js)(?:\?[^"]*)?">/g, (_, name) => {
  scripts.push(name)
  return '<script src="' + name + '?VERSION">'
})
const manifest = worker.replace(/^const release = .*$/m, 'const release = VERSION')
  .replace(/^const scripts = .*$/m, 'const scripts = ' + JSON.stringify(scripts))
if (!scripts.length || !manifest.includes('const release = VERSION')) throw Error('Missing release markers')
const hash = createHash('sha256').update(template).update(manifest)
for (const name of [...scripts, ...Array.from({length:6},(_,i)=>'music/case'+i+'.wav'), 'chico.webmanifest', 'chico-192.png', 'chico-512.png']) {
  hash.update(name).update(read(name))
}
const id = hash.digest('hex').slice(0, 12)
function update(name, before, after) {
  if (before !== after) fs.writeFileSync(path.join(root, name), after)
}
update('index.html', html, template.replaceAll('?VERSION', '?' + id))
update('offline.js', worker, manifest.replace('const release = VERSION', "const release = '" + id + "'"))
console.log('Chico release ' + id)
