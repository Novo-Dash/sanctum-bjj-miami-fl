// Depois do vite build: index.html ganha a página principal já renderizada; spa.html fica vazio para /book e /ux.
import fs from 'node:fs'

// o kit (src/nd/tracking.ts) lê window e document.cookie ao carregar; no Node basta um objeto vazio
globalThis.window ??= {}
globalThis.document ??= { cookie: '' }

const { render } = await import('../dist-ssr/prerender.js')
const html = fs.readFileSync('dist/index.html', 'utf8')
const root = '<div id="root"></div>'
if (!html.includes(root)) throw new Error('prerender: <div id="root"></div> não encontrado em dist/index.html')
const page = render()
if (!page.includes('<h1')) throw new Error('prerender: o hero não saiu no HTML')
fs.writeFileSync('dist/spa.html', html)
// o bundle continua baixando cedo (modulepreload), mas só roda depois que o HTML pintou: o primeiro quadro não espera o JS
const entry = html.match(/<script type="module" crossorigin src="([^"]+)"><\/script>/)
if (!entry) throw new Error('prerender: script de entrada do Vite não encontrado')
const boot = `<link rel="modulepreload" crossorigin href="${entry[1]}">\n    <script type="module">const go = () => import("${entry[1]}"); document.visibilityState === "hidden" ? go() : requestAnimationFrame(() => setTimeout(go))</script>`
// CSS do build inline: o primeiro quadro não espera mais um pedido de rede
const inlineCss = (h) => h.replace(/<link rel="stylesheet" crossorigin href="(\/assets\/[^"]+\.css)">/g, (_, href) => `<style>${fs.readFileSync('dist' + href, 'utf8')}</style>`)
fs.writeFileSync('dist/index.html', inlineCss(html.replace(entry[0], boot)).replace(root, `<div id="root">${page}</div>`))
fs.rmSync('dist-ssr', { recursive: true })
console.log(`prerender: index.html com ${Math.round(page.length / 1024)} KB de HTML da página`)
