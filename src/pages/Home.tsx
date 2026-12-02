import { useState } from 'react'
import { CertificateViewer } from '../components/CertificateViewer'
import { EmailRow } from '../components/EmailRow'
import { DottedArcs } from '../components/DottedArcs'
import { Footer } from '../components/Footer'
import { Media } from '../components/Media'
import { MenuHeader } from '../components/MenuHeader'
import { Nav } from '../components/Nav'
import { projects } from '../data/projects'
import { education, experience, formerJobs, institutions, site, stackGroups } from '../data/site'
import { Link } from '../router'

export function Home() {
  const [cert, setCert] = useState<number | null>(null)

  return (
    <>
      <section className="band band--tan hero" aria-labelledby="hero-title">
        <Nav />
        <div className="hero__body wrap">
          <h1 id="hero-title" className="wordmark" aria-label={`${site.firstName} ${site.lastName}`}>
            <span className="wordmark__first" aria-hidden="true">
              {site.firstName.toUpperCase()}
            </span>
            <span className="wordmark__last" aria-hidden="true">
              {site.lastName.toUpperCase()}
            </span>
          </h1>
          <DottedArcs className="hero__arcs" />
          <dl className="card-info">
            <div><dt>(R)</dt><dd>{site.role}</dd></div>
            <div><dt>(L)</dt><dd>{site.location}</dd></div>
            <div><dt>(E)</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            <div><dt>(S)</dt><dd>{site.availability}</dd></div>
          </dl>
        </div>
      </section>

      <main id="main">
        <section id="proyectos" className="band band--stone" aria-labelledby="proyectos-title">
          <div className="wrap">
            <h2 id="proyectos-title" className="h2">Proyectos</h2>
            <p className="lead">Productos en producción para equipos B2B.</p>

            <div className="featured">
              {projects.map((p) => (
                <Link key={p.slug} to={`/proyectos/${p.slug}`} className="featured__card" aria-label={`Ver caso: ${p.title}`}>
                  <Media item={p.cover} ratio="10 / 9" />
                  <span className="pill featured__pill">{p.name} →</span>
                </Link>
              ))}
            </div>

            <div className="menu-grid">
              <div className="menu-col">
                <MenuHeader aside="2025 — hoy">Farmu</MenuHeader>
                {projects.map((p) => (
                  <article key={p.slug} className="menu-item">
                    <div className="menu-item__row menu-item__row--meta">
                      <span className="menu-cat">{p.category}</span>
                      <Link to={`/proyectos/${p.slug}`} className="menu-link">Ver caso →</Link>
                    </div>
                    <div className="menu-item__row">
                      <h3>{p.title}</h3>
                      <span className="menu-value">{p.menuStack}</span>
                    </div>
                    <p className="menu-desc">{p.menuDescription}</p>
                  </article>
                ))}

                <div className="menu-spacer" />
                <MenuHeader>Anteriores</MenuHeader>
                {formerJobs.map((j) => (
                  <article key={j.company} className="menu-item">
                    <div className="menu-item__row">
                      <h3>{j.company}</h3>
                      <span className="menu-value">{j.period}</span>
                    </div>
                    <p className="menu-desc">{j.description}</p>
                  </article>
                ))}
              </div>

              <div className="menu-col" id="stack">
                <MenuHeader>Stack</MenuHeader>
                {stackGroups.map((g) => (
                  <div key={g.label} className="menu-item">
                    <span className="menu-cat">{g.label}</span>
                    <p className="menu-desc menu-desc--lines">
                      {g.lines.map((l) => (
                        <span key={l}>{l}</span>
                      ))}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="trayectoria" className="band band--brown" aria-labelledby="trayectoria-title">
          <div className="wrap">
            <h2 id="trayectoria-title" className="h2">Trayectoria</h2>
            <p className="lead">Desde 2023, siempre en equipos remotos de LATAM.</p>

            <div className="subsection">
              <MenuHeader>Experiencia</MenuHeader>
              <ol className="grid-dotted">
                {experience.map((t) => (
                  <li key={t.title} className="grid-dotted__cell">
                    <span className="cell-year">{t.period}</span>
                    <h3 className="cell-title">{t.title}</h3>
                    <p className="cell-detail">{t.detail}</p>
                    <p className="cell-place">{t.place}</p>
                  </li>
                ))}
              </ol>
            </div>

            <details className="subsection collapse" id="certificaciones">
              <summary className="menu-header">
                <h3>Certificaciones</h3>
                <span className="collapse__hint">
                  {education.length} · <span className="collapse__open">Ver</span>
                  <span className="collapse__close">Ocultar</span>
                  <span className="collapse__icon" aria-hidden="true" />
                </span>
              </summary>
              <ol className="certs">
                {education.map((c, i) => (
                  <li key={c.image} className="cert">
                    <span className="cert__date">{c.date}</span>
                    <span className="cert__body">
                      <button className="cert__title" onClick={() => setCert(i)}>
                        {c.title}
                      </button>
                      <span className="cert__meta">
                        <a className="badge" href={institutions[c.issuer]} target="_blank" rel="noreferrer" aria-label={`${c.issuer}: sitio oficial`}>
                          {c.issuer} ↗
                        </a>
                        {c.detail ? <span>{c.detail}</span> : null}
                      </span>
                    </span>
                    <button className="cert__cta" onClick={() => setCert(i)} aria-label={`Ver certificado: ${c.title}`}>
                      Ver certificado →
                    </button>
                  </li>
                ))}
              </ol>
            </details>
          </div>
        </section>

        <section id="contacto" className="band band--olive" aria-labelledby="contacto-title">
          <div className="wrap contact">
            <div>
              <h2 id="contacto-title" className="h2 h2--xl">Hablemos</h2>
            </div>
            <ul className="contact__list">
              <EmailRow email={site.email} />
              <li><a href={site.linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span><span>↗</span></a></li>
              <li><a href={site.github} target="_blank" rel="noreferrer"><span>GitHub</span><span>↗</span></a></li>
              <li><a href={site.cvUrl} target="_blank" rel="noreferrer"><span>Currículum</span><span>Descargar ↓</span></a></li>
            </ul>
          </div>
          <div className="wrap">
            <Footer />
          </div>
        </section>
      </main>
      <CertificateViewer items={education} index={cert} onChange={setCert} />
    </>
  )
}
