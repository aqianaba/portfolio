import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { extname } from 'node:path'

const media = {}
const types = { '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4', '.pdf': 'application/pdf' }
for (const file of readdirSync('dist/media')) {
  const type = types[extname(file)]
  if (!type) throw new Error('请为离线资源指定类型：' + file)
  media[file] = 'data:' + type + ';base64,' + readFileSync('dist/media/' + file, 'base64')
}

// Keep Vite's development entry intact. Only inline the built site's assets.
const entry = readFileSync('dist/index.html', 'utf8')
const html = entry
  .replace(/<link rel="preload" as="image"[^>]*>/g, '')
  .replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g,
    (_, css) => '<style>' + readFileSync('dist/' + css, 'utf8') + '</style>')
  .replace(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g, (_, js) => {
    const bundle = readFileSync('dist/' + js, 'utf8')
    const code = 'window.portfolioMedia=' + JSON.stringify(media) + ';\n' + bundle
    return '<script type="module">' + code.replace(/<\/script/gi, '<\\/script') + '</script>'
  })

if (!html.includes('window.portfolioMedia=') || !html.includes('<style>') || html.includes('./assets/')) {
  throw new Error('单文件导出失败，请检查 Vite 构建后的资源引用。')
}
mkdirSync('gh-pages', { recursive: true })
writeFileSync('gh-pages/index.html', html)
copyFileSync('gh-pages/index.html', '作品集-离线版.html')
