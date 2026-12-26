import fs from 'fs'
import path from 'path'

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const short = (s, n = 26) => (s.length > n ? s.slice(0, n - 1) + '…' : s)
const exts = ['png', 'jpg', 'jpeg', 'webp']

const brandColors = {
  Samsung: '#1e40af', Apple: '#1f2937', Xiaomi: '#ea580c',
  Infinix: '#0d9488', Oppo: '#16a34a', Vivo: '#2563eb',
}

const phoneSvg = (p) => {
  const c = brandColors[p.brand] || '#2563eb'
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e0ecff"/><stop offset="1" stop-color="#f8fafc"/></linearGradient>
    <linearGradient id="scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="#0a0f1f"/></linearGradient>
  </defs>
  <ellipse cx="200" cy="318" rx="80" ry="10" fill="#0a0f1f" opacity="0.12"/>
  <rect x="130" y="36" width="140" height="272" rx="26" fill="#0a0f1f"/>
  <rect x="137" y="44" width="126" height="256" rx="20" fill="url(#scr)"/>
  <rect x="180" y="52" width="40" height="10" rx="5" fill="#0a0f1f"/>
  <text x="200" y="175" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="17" fill="#ffffff" opacity="0.9">${esc(p.brand)}</text>
  <text x="200" y="348" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="19" fill="#0a0f1f">${esc(short(p.name))}</text>
</svg>`
}

const accessorySvg = (a) => `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e0ecff"/><stop offset="1" stop-color="#f8fafc"/></linearGradient>
  </defs>
  <circle cx="200" cy="155" r="86" fill="#2563eb" opacity="0.12"/>
  <circle cx="200" cy="155" r="60" fill="#2563eb"/>
  <text x="200" y="176" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="56" fill="#ffffff">${esc(a.category[0])}</text>
  <text x="200" y="300" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="19" fill="#0a0f1f">${esc(short(a.name))}</text>
  <text x="200" y="328" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" fill="#2563eb">${esc(a.category)}</text>
</svg>`

const heroSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="520" viewBox="0 0 520 520">
  <defs>
    <linearGradient id="s1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset="1" stop-color="#7c3aed"/></linearGradient>
    <linearGradient id="s2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2563eb"/><stop offset="1" stop-color="#0a1a52"/></linearGradient>
  </defs>
  <g transform="rotate(-8 200 280)">
    <rect x="95" y="70" width="180" height="350" rx="32" fill="#0a0f1f"/>
    <rect x="103" y="79" width="164" height="332" rx="25" fill="url(#s2)"/>
    <rect x="165" y="88" width="40" height="11" rx="5.5" fill="#0a0f1f"/>
  </g>
  <g transform="rotate(8 340 260)">
    <rect x="255" y="100" width="180" height="350" rx="32" fill="#e5e7eb"/>
    <rect x="262" y="108" width="166" height="334" rx="26" fill="url(#s1)"/>
    <rect x="325" y="117" width="40" height="11" rx="5.5" fill="#e5e7eb"/>
  </g>
</svg>`

const root = process.cwd()
const imagesDir = path.join(root, 'public', 'images')
fs.mkdirSync(imagesDir, { recursive: true })
fs.writeFileSync(path.join(imagesDir, 'hero-phone.svg'), heroSvg)

function build(file, folder, makeSvg) {
  const jsonPath = path.join(root, 'src', 'data', file)
  const items = JSON.parse(fs.readFileSync(jsonPath, 'utf8'))
  const outDir = path.join(imagesDir, folder)
  fs.mkdirSync(outDir, { recursive: true })

  for (const item of items) {
    // Agar aapne asli photo "<id>.png" naam se rakhi hai to wohi use hogi
    const real = exts.find((e) => fs.existsSync(path.join(outDir, `${item.id}.${e}`)))
    if (real) {
      item.image = `/images/${folder}/${item.id}.${real}`
    } else {
      fs.writeFileSync(path.join(outDir, `${item.id}.svg`), makeSvg(item))
      item.image = `/images/${folder}/${item.id}.svg`
    }
  }
  fs.writeFileSync(jsonPath, JSON.stringify(items, null, 2))
  console.log(`${file}: ${items.length} images ready`)
}

build('phones.json', 'phones', phoneSvg)
build('accessories.json', 'accessories', accessorySvg)
console.log('Done! Browser refresh karein.')