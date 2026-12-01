import { useEffect, useRef, useState } from 'react'
import { Link } from '../router'
import { projects } from '../data/projects'
import { site } from '../data/site'

const sections = [
  { to: '/#proyectos', label: 'Proyectos' },
  { to: '/#trayectoria', label: 'Trayectoria' },
  { to: '/#contacto', label: 'Contacto' },
]

export function Nav({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const openRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      openRef.current?.focus()
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <header className="topbar wrap">
        <button ref={openRef} className="pill pill--square" aria-label="Abrir menú" aria-expanded={open} onClick={() => setOpen(true)}>
          +
        </button>
        <nav className="pill pill--nav" aria-label="Principal">
          {compact ? (
            <Link to="/" className="pill__logo">
              MATÍAS W.
            </Link>
          ) : (
            sections.map((s) => (
              <Link key={s.to} to={s.to} className={s.label === 'Trayectoria' ? 'hide-sm' : undefined}>
                {s.label}
              </Link>
            ))
          )}
        </nav>
        <a className="topbar__cv hide-sm" href={site.cvUrl} target="_blank" rel="noreferrer">
          Descargar CV ↓
        </a>
      </header>

      {open && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label="Menú">
          <div className="overlay__top wrap">
            <button ref={closeRef} className="pill pill--square pill--ghost" aria-label="Cerrar menú" onClick={close}>
              ×
            </button>
            <Link to="/" className="overlay__logo" onClick={close}>
              MATÍAS W.
            </Link>
          </div>
          <nav className="overlay__list wrap" aria-label="Menú completo">
            <Link to="/" onClick={close}>Inicio</Link>
            <Link to="/#proyectos" onClick={close}>Proyectos</Link>
            {projects.map((p) => (
              <Link key={p.slug} to={`/proyectos/${p.slug}`} onClick={close} className="overlay__sub">
                {p.name}
              </Link>
            ))}
            <Link to="/#trayectoria" onClick={close}>Trayectoria</Link>
            <Link to="/#stack" onClick={close}>Stack</Link>
            <Link to="/#contacto" onClick={close}>Contacto</Link>
          </nav>
          <p className="overlay__foot wrap">
            <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>,{' '}
            <a href={site.github} target="_blank" rel="noreferrer">GitHub</a>,{' '}
            <a href={`mailto:${site.email}`}>Email</a>
          </p>
        </div>
      )}
    </>
  )
}
