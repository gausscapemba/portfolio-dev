import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createServer } from 'vite'

const outputPath = fileURLToPath(new URL('../dist/index.html', import.meta.url))
const placeholder = '<div id="app"></div>'
const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
})

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.vue')
  const renderedApp = await renderToString(createSSRApp(App))
  const html = await readFile(outputPath, 'utf8')

  if (!html.includes(placeholder)) {
    throw new Error(`Could not find the app mount point in ${outputPath}`)
  }

  await writeFile(outputPath, html.replace(placeholder, `<div id="app">${renderedApp}</div>`))
} finally {
  await vite.close()
}
