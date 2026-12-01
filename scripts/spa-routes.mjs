// After `vite build`: copy dist/index.html to every client route so static hosts
// (GitHub Pages) answer /proyectos/<slug> with 200 instead of 404.
// Also writes 404.html as a fallback for unknown URLs.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const index = join(dist, 'index.html')

const projectsSource = readFileSync(join(root, 'src/data/projects.ts'), 'utf8')
const slugs = [...projectsSource.matchAll(/slug:\s*'([\w-]+)'/g)].map((m) => m[1])

for (const slug of slugs) {
  const dir = join(dist, 'proyectos', slug)
  mkdirSync(dir, { recursive: true })
  copyFileSync(index, join(dir, 'index.html'))
}
copyFileSync(index, join(dist, '404.html'))

console.log(`spa-routes: ${slugs.length} rutas + 404.html`)
