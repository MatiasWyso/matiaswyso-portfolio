import { Footer } from '../components/Footer'
import { Media } from '../components/Media'
import { MenuHeader } from '../components/MenuHeader'
import { Nav } from '../components/Nav'
import { projects } from '../data/projects'
import type { Project } from '../data/types'
import { Link } from '../router'

export function CaseStudy({ project }: { project: Project }) {
  const index = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(index + 1) % projects.length]
  const pad = (s: string) => s.padEnd(Math.max(...project.stack.map((e) => e.key.length)) + 2)

  return (
    <>
      <section className="band band--tan case-head" aria-labelledby="case-title">
        <Nav compact />
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/#proyectos">Proyectos</Link> / <span>{project.name}</span>
          </p>
          <div className="case-head__grid">
            <div>
              <h1 id="case-title" className="case-title">{project.title}</h1>
              <p className="lead lead--wide">{project.lead}</p>
            </div>
            <dl className="facts">
              {project.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>
                    {f.href ? (
                      <a href={f.href} target="_blank" rel="noreferrer">{f.value}</a>
                    ) : (
                      f.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <Media item={project.hero} ratio="16 / 9" tone="warm" className="case-hero" />
        </div>
      </section>

      <main id="main">
        <section className="band band--stone">
          <div className="wrap two-col">
            <div>
              <MenuHeader as="h2">Contexto</MenuHeader>
              <p className="prose">{project.context}</p>
            </div>
            <div>
              <MenuHeader as="h2">Mi rol</MenuHeader>
              <p className="prose">{project.role}</p>
            </div>
          </div>

          <div className="wrap features">
            {project.features.map((f, i) => (
              <article key={f.tag} className={`feature ${i % 2 ? 'feature--flip' : ''}`}>
                <div className="feature__text">
                  <span className="tag">{f.tag}</span>
                  <h3 className="feature__title">{f.title}</h3>
                  <p className="prose">{f.description}</p>
                </div>
                <Media item={f.media} ratio="72 / 46" className="feature__media" />
              </article>
            ))}
          </div>
        </section>

        <section className="band band--brown" aria-labelledby="inside-title">
          <div className="wrap">
            <h2 id="inside-title" className="h2">Por dentro</h2>
            <p className="lead">Las decisiones técnicas detrás del producto.</p>
            <div className="two-col">
              <figure className="code">
                <figcaption>stack.ts</figcaption>
                <pre>
                  <code>
                    <span className="tok-k">const</span> <span className="tok-n">stack</span> = {'{'}
                    {'\n'}
                    {project.stack.map((e) => (
                      <span key={e.key}>
                        {'  '}
                        <span className="tok-k">{pad(e.key + ':')}</span>
                        <span className="tok-s">"{e.value}"</span>,{'\n'}
                      </span>
                    ))}
                    {'}'}
                  </code>
                </pre>
              </figure>
              <div>
                <MenuHeader>Desafíos</MenuHeader>
                {project.challenges.map((c) => (
                  <article key={c.title} className="menu-item">
                    <h3 className="menu-item__title">{c.title}</h3>
                    <p className="menu-desc">{c.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="band band--stone" aria-labelledby="screens-title">
          <div className="wrap">
            <h2 id="screens-title" className="h2">En todas las pantallas</h2>
            <p className="lead">
              {project.screens.tablet ? 'La misma experiencia en desktop, tablet y celular.' : 'Cada parte del flujo en la pantalla que le corresponde.'}
            </p>
            <div className={`screens ${project.screens.tablet ? '' : 'screens--two'}`}>
              <Media item={project.screens.desktop} ratio="16 / 10" className="screens__desktop" />
              {project.screens.tablet ? <Media item={project.screens.tablet} ratio="3 / 4" className="screens__tablet" /> : null}
              <Media item={project.screens.mobile} ratio="9 / 19" className="screens__mobile" />
            </div>
          </div>
        </section>

        {project.showMetrics && project.metrics ? (
          <section className="band band--tan" aria-labelledby="results-title">
            <div className="wrap">
              <MenuHeader as="h2">
                <span id="results-title">Resultados del producto</span>
              </MenuHeader>
              <div className="metrics">
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <strong>{m.value}</strong>
                    <span>{m.label}</span>
                  </div>
                ))}
              </div>
              {project.metricsNote ? <p className="note">{project.metricsNote}</p> : null}
            </div>
          </section>
        ) : null}

        <section className="band band--olive">
          <div className="wrap">
            <Link to="/#proyectos" className="back-link">← Volver a proyectos</Link>
            <p className="next-label">Siguiente</p>
            <Link to={`/proyectos/${next.slug}`} className="next-title">
              {next.title} →
            </Link>
            <Footer />
          </div>
        </section>
      </main>
    </>
  )
}
