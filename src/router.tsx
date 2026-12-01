import { useEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from 'react'

/** Minimal client-side router: no dependency, clean URLs (vercel.json rewrites to index.html). */
export function usePath() {
  const [path, setPath] = useState(() => window.location.pathname)
  useEffect(() => {
    const onChange = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onChange)
    return () => window.removeEventListener('popstate', onChange)
  }, [])
  return path
}

function scrollToHash(hash: string) {
  if (!hash) {
    window.scrollTo(0, 0)
    return
  }
  const el = document.getElementById(hash.slice(1))
  if (el) el.scrollIntoView()
}

export function navigate(to: string) {
  const url = new URL(to, window.location.origin)
  const samePage = url.pathname === window.location.pathname
  window.history.pushState({}, '', url.pathname + url.hash)
  if (!samePage) window.dispatchEvent(new PopStateEvent('popstate'))
  // Wait for the new page to render before scrolling.
  requestAnimationFrame(() => requestAnimationFrame(() => scrollToHash(url.hash)))
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }

/** Internal link. External links (http, mailto, files) should use a plain <a>. */
export function Link({ to, onClick, ...rest }: LinkProps) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }
  return <a href={to} onClick={handle} {...rest} />
}
