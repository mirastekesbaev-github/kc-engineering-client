// Загружает в общую папку на сервере только новые и изменённые файлы из public/content/.
// Файлы сравниваются по MD5 с тем, что уже лежит на сервере, поэтому повторный запуск занимает секунды.
// По умолчанию — общая папка stage и боевого сайта; другой адрес можно задать переменной MEDIA_TARGET, например ubuntu@stage.kcengineering.kz:/var/www/kcengineering/content/
// npm run media:upload -- --dry-run покажет, что будет загружено, ничего не копируя.
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { posix } from 'node:path'

const local = 'public/content'
const target = process.env.MEDIA_TARGET ?? 'ubuntu@stage.kcengineering.kz:/var/www/kcengineering/content/'
const dryRun = process.argv.includes('--dry-run')
const separator = target.indexOf(':')
const host = target.slice(0, separator)
const remoteRoot = target.slice(separator + 1).replace(/\/+$/, '')

// В Windows без встроенного OpenSSH берём ssh и scp из Git for Windows.
const tool = name => {
  const git = `C:/Program Files/Git/usr/bin/${name}.exe`
  return process.platform === 'win32' && existsSync(git) ? git : name
}
const quote = value => `'${value.replaceAll("'", "'\\''")}'`
const run = (command, args, options = {}) => {
  const result = spawnSync(tool(command), args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, ...options })
  if (result.status !== 0) {
    if (result.stderr) process.stderr.write(result.stderr)
    process.exit(result.status ?? 1)
  }
  return result.stdout
}

const files = (dir, prefix = '') => readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
  const path = prefix ? `${prefix}/${entry.name}` : entry.name
  return entry.isDirectory() ? files(`${dir}/${entry.name}`, path) : entry.isFile() ? [path] : []
})
if (!existsSync(local)) process.exit(0)
const localFiles = files(local)
if (!localFiles.length) process.exit(0)

console.log(`Сверяю ${localFiles.length} файлов с ${target}`)
const listing = run('ssh', [host, `mkdir -p ${quote(remoteRoot)} && cd ${quote(remoteRoot)} && find . -type f -exec md5sum {} +`])
const remote = new Map(listing.split('\n').filter(Boolean).map(line => {
  const [, hash, path] = line.match(/^\\?([0-9a-f]{32}) [ *]\.\/(.*)$/) ?? []
  return [path, hash]
}))

const changed = localFiles.filter(path => remote.get(path) !== createHash('md5').update(readFileSync(`${local}/${path}`)).digest('hex'))
if (!changed.length) {
  console.log('На сервере всё актуально, загружать нечего.')
  process.exit(0)
}
for (const path of changed) console.log(`${remote.has(path) ? 'изменён' : 'новый   '}  ${path}`)
if (dryRun) process.exit(0)

const byDir = Map.groupBy(changed, path => posix.dirname(path))
const dirs = [...byDir.keys()].filter(dir => dir !== '.').map(dir => quote(`${remoteRoot}/${dir}`))
if (dirs.length) run('ssh', [host, `mkdir -p ${dirs.join(' ')}`])
for (const [dir, paths] of byDir) {
  const destination = dir === '.' ? remoteRoot : `${remoteRoot}/${dir}`
  run('scp', [...paths.map(path => `${local}/${path}`), `${host}:${destination}/`], { stdio: 'inherit' })
}
console.log(`Загружено файлов: ${changed.length}.`)
