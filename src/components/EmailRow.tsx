import { useEffect, useState } from 'react'

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback for browsers without the async clipboard API.
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  }
}

const CopyIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15V6a2 2 0 0 1 2-2h9" />
  </svg>
)

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
)

const MailIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
  </svg>
)

/** Contact row for the email: shows the address with "copy" and "write" actions. */
export function EmailRow({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(t)
  }, [copied])

  return (
    <li className="contact__row">
      <span className="contact__label">Email</span>
      <span className="contact__email">
        <span className="contact__address">{email}</span>
        <button
          className="icon-btn"
          onClick={async () => setCopied(await copyText(email))}
          aria-label={copied ? 'Email copiado' : 'Copiar email'}
          title={copied ? 'Copiado' : 'Copiar'}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
        </button>
        <a className="icon-btn" href={`mailto:${email}`} aria-label="Escribir un email" title="Escribir un email">
          <MailIcon />
        </a>
        <span className="sr-only" aria-live="polite">
          {copied ? 'Email copiado al portapapeles' : ''}
        </span>
      </span>
    </li>
  )
}
