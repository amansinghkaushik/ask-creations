// Writes one HTML file per route, so page text and tags are readable without JavaScript.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { notFoundMeta, pageFile, pageMeta, render, SITE_URL } from '../dist-ssr/entry-server.js'

const template = await readFile('dist/index.html', 'utf8')
const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'))

// Lets the browser fetch the page's own script together with the main one, not after it.
function preloads(path) {
  const found = new Set()
  const add = (key) => {
    const chunk = manifest[key]
    if (!chunk || chunk.isEntry || found.has(chunk.file)) return
    found.add(chunk.file)
    chunk.imports?.forEach(add)
  }
  const key = pageFile(path)
  if (!manifest[key]) throw new Error(`prerender: no script found for ${key}`)
  add(key)
  return [...found]
    .filter((file) => !template.includes(file))
    .map((file) => `<link rel="modulepreload" crossorigin href="/${file}">\n    `)
    .join('')
}

const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

function replaceOnce(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in index.html`)
  return html.replace(pattern, () => value)
}

function page(path, meta, { known }) {
  const title = escape(meta.title)
  const description = escape(meta.description)

  // Images and videos wait until needed, so they do not compete with the app's JavaScript.
  const body = render(path)
    .replace(/<link rel="preload" as="image"[^>]*>/g, '')
    .replace(/<img (?![^>]*loading=)/g, '<img loading="lazy" ')
    .replace(/<video ([^>]*)>/g, (_, attributes) => `<video preload="none" ${attributes.replace(/\s*autoplay=""/i, '')}>`)

  let html = template
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`)
  html = replaceOnce(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${description}" />`)
  html = replaceOnce(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${title}" />`)
  html = replaceOnce(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${description}" />`)
  if (meta.type) html = replaceOnce(html, /<meta property="og:type" content="[^"]*" \/>/, `<meta property="og:type" content="${meta.type}" />`)
  if (meta.image) html = replaceOnce(html, /<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${meta.image}" />`)
  const tags = known
    ? `<link rel="canonical" href="${SITE_URL}${path}" />\n    <meta property="og:url" content="${SITE_URL}${path}" />`
    : '<meta name="robots" content="noindex" />'
  html = replaceOnce(html, /<\/head>/, `    ${preloads(path)}${tags}\n  </head>`)
  return replaceOnce(html, /<div id="root"><\/div>/, `<div id="root" data-prerendered>${body}</div>`)
}

async function write(file, html) {
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
  console.log(`prerendered ${file}`)
}

for (const [path, meta] of Object.entries(pageMeta)) {
  await write(path === '/' ? 'dist/index.html' : `dist${path}.html`, page(path, meta, { known: true }))
}
await write('dist/404.html', page('/404', notFoundMeta, { known: false }))
await rm('dist/.vite', { recursive: true, force: true })
await rm('dist-ssr', { recursive: true, force: true })
