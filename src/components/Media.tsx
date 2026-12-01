import { useEffect, useState } from 'react'
import type { MediaItem } from '../data/types'

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

interface Props {
  item: MediaItem
  className?: string
  /** CSS aspect-ratio, e.g. "16 / 10". */
  ratio?: string
  tone?: 'light' | 'warm'
}

export function Media({ item, className = '', ratio = '16 / 10', tone = 'light' }: Props) {
  const reduced = usePrefersReducedMotion()
  const style = { aspectRatio: ratio }

  if (!item.src) {
    return (
      <div className={`media media--placeholder media--${tone} ${className}`} style={style} role="img" aria-label={item.alt}>
        <span>{item.placeholder}</span>
      </div>
    )
  }

  if (item.kind === 'video' && !reduced) {
    return (
      <div className={`media ${className}`} style={style}>
        <video src={item.src} poster={item.poster} autoPlay muted loop playsInline preload="metadata" aria-label={item.alt} />
      </div>
    )
  }

  const still = item.kind === 'video' ? item.poster : item.src
  return (
    <div className={`media ${className}`} style={style}>
      {still ? <img src={still} alt={item.alt} loading="lazy" decoding="async" /> : <span>{item.placeholder}</span>}
    </div>
  )
}
