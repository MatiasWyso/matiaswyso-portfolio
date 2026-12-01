import { getProject } from './data/projects'
import { CaseStudy } from './pages/CaseStudy'
import { Home } from './pages/Home'
import { Link, usePath } from './router'

export function App() {
  const path = usePath().replace(/\/+$/, '') || '/'
  const match = path.match(/^\/proyectos\/([\w-]+)$/)
  const project = match ? getProject(match[1]) : undefined

  return (
    <>
      <a className="skip" href="#main">Saltar al contenido</a>
      {path === '/' ? (
        <Home />
      ) : project ? (
        <CaseStudy key={project.slug} project={project} />
      ) : (
        <main id="main" className="band band--tan notfound">
          <div className="wrap">
            <h1 className="case-title">Página no encontrada</h1>
            <Link to="/" className="back-link">← Volver al inicio</Link>
          </div>
        </main>
      )}
    </>
  )
}
