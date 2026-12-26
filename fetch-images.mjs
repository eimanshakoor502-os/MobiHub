import fs from 'fs'
import path from 'path'

const UA = 'MobiHubStudentProject/1.0 (internship demo project)'
const root = process.cwd()
const outDir = path.join(root, 'public', 'images', 'phones')
fs.mkdirSync(outDir, { recursive: true })

const phones = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'phones.json'), 'utf8'))
const exts = ['png', 'jpg', 'jpeg', 'webp']
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function getJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

async function download(url, id) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const type = res.headers.get('content-type') || ''
  const ext = type.includes('png') ? 'png' : type.includes('webp') ? 'webp' : 'jpg'
  fs.writeFileSync(path.join(outDir, `${id}.${ext}`), Buffer.from(await res.arrayBuffer()))
}

// 1) Wikipedia: phone ke naam se page dhoondh kar uski main photo
async function wikiImage(query) {
  const url =
    'https://en.wikipedia.org/w/api.php?action=query&format=json&generator=search' +
    `&gsrsearch=${encodeURIComponent(query)}&gsrlimit=3&prop=pageimages` +
    '&piprop=thumbnail&pithumbsize=700&pilicense=any'
  const data = await getJson(url)
  const pages = Object.values(data.query?.pages || {}).sort((a, b) => a.index - b.index)
  for (const p of pages) {
    const file = p.pageimage || ''
    if (p.thumbnail && !/logo|icon|symbol|\.svg/i.test(file)) return p.thumbnail.source
  }
  return null
}

// 2) DummyJSON: usi brand ka koi asli phone (model alag ho sakta hai)
let dummyCache = null
const usedDummy = new Set()
const dummyKey = { Samsung: 'samsung', Apple: 'iphone', Oppo: 'oppo', Vivo: 'vivo' }

async function dummyImage(brand) {
  const key = dummyKey[brand]
  if (!key) return null
  if (!dummyCache) {
    dummyCache = (await getJson('https://dummyjson.com/products/category/smartphones?limit=100')).products
  }
  const hit = dummyCache.find(
    (p) => p.title.toLowerCase().includes(key) && !usedDummy.has(p.id)
  )
  if (!hit) return null
  usedDummy.add(hit.id)
  return hit.thumbnail || hit.images?.[0] || null
}

const report = []

for (const p of phones) {
  const have = exts.some((e) => fs.existsSync(path.join(outDir, `${p.id}.${e}`)))
  if (have) {
    report.push({ id: p.id, phone: `${p.brand} ${p.name}`, status: 'already has a photo' })
    continue
  }

  let src = null
  let from = ''
  let err = ''

  try {
    src = await wikiImage(`${p.brand} ${p.name}`)
    if (src) from = 'Wikipedia'
  } catch (e) {
    err = e.message
  }

  if (!src) {
    try {
      src = await dummyImage(p.brand)
      if (src) from = `DummyJSON (generic ${p.brand} phone)`
    } catch (e) {
      err = e.message
    }
  }

  if (!src) {
    report.push({ id: p.id, phone: `${p.brand} ${p.name}`, status: `NOT FOUND ${err}`.trim() })
    continue
  }

  try {
    await download(src, p.id)
    report.push({ id: p.id, phone: `${p.brand} ${p.name}`, status: `OK via ${from}` })
  } catch (e) {
    report.push({ id: p.id, phone: `${p.brand} ${p.name}`, status: `download failed: ${e.message}` })
  }
  await sleep(400)
}

console.table(report)
console.log('Ab ye chalayein: node make-images.mjs')