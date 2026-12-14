import fs from 'node:fs'
import path from 'node:path'

const data = JSON.parse(fs.readFileSync('app/projects.json', 'utf8'))
const groups = ['Tools I use', 'VoidLoop']
const ids = new Set()
const lines = []
for (const item of data) {
  if (Object.keys(item).sort().join() !== 'group,id,summary,title,url,visible'
      || item.visible !== true || !groups.includes(item.group)
      || !/^[a-z0-9-]+$/.test(item.id) || ids.has(item.id)
      || ![item.title,item.summary].every(s => typeof s === 'string' && /^[\p{L}\p{N} +’'(),.·—-]+$/u.test(s))) {
    throw Error('Only reviewed public records with unique IDs belong in this file')
  }
  ids.add(item.id)
  if (item.url !== null) {
    const u = new URL(item.url)
    if (!/^https:\/\/(github\.com\/(VoidLoopers|zachariahmagee)\/|docs\.voidloop\.com\/|voidloop\.com\/|shop\.voidloop\.com\/)[a-zA-Z0-9_./-]*$/i.test(item.url) || u.href !== item.url) throw Error(item.id)
    if (process.argv.includes('--check-links')) {
      const result = await fetch(item.url, {redirect:'error', signal:AbortSignal.timeout(15000)})
      if (!result.ok) throw Error(item.id)
      await result.body.cancel()
    }
  }
}
for (const group of groups) {
  const items = data.filter(x => x.group === group)
  if (!items.length) continue
  lines.push('## '+group, '')
  for (const x of items) lines.push('- '+(x.url ? '['+x.title+']('+x.url+')' : '**'+x.title+'**')+' — '+x.summary)
  lines.push('')
}
const file = process.argv.slice(2).find(arg => !arg.startsWith('--'))
if (file) {
  const a = '<!-- projects:start -->', b = '<!-- projects:end -->'
  const original = fs.readFileSync(file, 'utf8')
  if (original.split(a).length !== 2 || original.split(b).length !== 2 || original.indexOf(a) > original.indexOf(b)) throw Error('Expected one project region')
  const output = original.split(a)[0]+a+'\n'+lines.join('\n')+b+original.split(b)[1]
  if (output !== original) fs.writeFileSync(path.resolve(file),output)
}
