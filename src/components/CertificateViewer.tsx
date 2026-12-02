import { useEffect, useRef } from 'react'
import type { Certificate } from '../data/site'

interface Props {
  items: Certificate[]
  index: number | null
  onChange: (index: number | null) => void
}

/** Full-screen viewer for certificate images. Esc closes, arrows move between certificates. */
export function CertificateViewer({ items, index, onChange }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const open = index !== null
  const item = open ? items[index] : null

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = ''
      opener?.focus()
    }
  }, [open])

  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChange(null)
      if (e.key === 'ArrowRight') onChange((index + 1) % items.length)
      if (e.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, items.length, onChange])

  if (!item || index === null) return null

  return (
    <div className="viewer" role="dialog" aria-modal="true" aria-label={`Certificado: ${item.title}`} onClick={() => onChange(null)}>
      <div className="viewer__inner" onClick={(e) => e.stopPropagation()}>
        <div className="viewer__bar">
          <p>
            <strong>{item.title}</strong>
            <span>
              {item.issuer} · {item.date}
            </span>
          </p>
          <button ref={closeRef} className="pill pill--square pill--ghost" aria-label="Cerrar" onClick={() => onChange(null)}>
            ×
          </button>
        </div>
        <img src={item.image} alt={`Certificado ${item.title} — ${item.issuer}`} />
        <div className="viewer__nav">
          <button className="viewer__btn" onClick={() => onChange((index - 1 + items.length) % items.length)}>
            ← Anterior
          </button>
          <span>
            {index + 1} / {items.length}
          </span>
          <button className="viewer__btn" onClick={() => onChange((index + 1) % items.length)}>
            Siguiente →
          </button>
        </div>
      </div>
    </div>
  )
}
