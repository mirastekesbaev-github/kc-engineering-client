// Копирует фото и видео из public/content/ в общую папку на сервере.
// По умолчанию — общая папка stage и боевого сайта; другой адрес можно задать переменной MEDIA_TARGET, например ubuntu@stage.kcengineering.kz:/var/www/kcengineering/content/
import { existsSync, readdirSync } from 'node:fs'
import { spawnSync } from 'node:child_process'

const target = process.env.MEDIA_TARGET ?? 'ubuntu@stage.kcengineering.kz:/var/www/kcengineering/content/'
const entries = readdirSync('public/content').map(name => `public/content/${name}`)
if (!entries.length) process.exit(0)
// В Windows без встроенного OpenSSH берём scp из Git for Windows.
const gitScp = 'C:/Program Files/Git/usr/bin/scp.exe'
const scp = process.platform === 'win32' && existsSync(gitScp) ? gitScp : 'scp'
const result = spawnSync(scp, ['-r', ...entries, target], { stdio: 'inherit' })
process.exit(result.status ?? 1)
