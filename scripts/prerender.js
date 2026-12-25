import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createServer } from 'vite'

const pages = [
  { output: fileURLToPath(new URL('../dist/index.html', import.meta.url)), locale: 'pt' },
  { output: fileURLToPath(new URL('../dist/en.html', import.meta.url)), locale: 'en' },
]
const placeholder = '<div id="app"></div>'
const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
})

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.vue')
  for (const page of pages) {
    const renderedApp = await renderToString(createSSRApp(App, { initialLocale: page.locale }))
    const html = await readFile(page.output, 'utf8')

    if (!html.includes(placeholder)) {
      throw new Error(`Could not find the app mount point in ${page.output}`)
    }

    await writeFile(page.output, html.replace(placeholder, `<div id="app">${renderedApp}</div>`))
  }
} finally {
  await vite.close()
}
