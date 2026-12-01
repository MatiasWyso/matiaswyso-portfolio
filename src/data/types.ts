/** A picture or a short looping video. Leave `src` empty to show a placeholder. */
export interface MediaItem {
  kind: 'image' | 'video'
  /** Path under /public, e.g. "/media/marketplace/hero.webp". Empty = placeholder. */
  src?: string
  /** Still frame for videos (also shown when the visitor prefers reduced motion). */
  poster?: string
  alt: string
  /** Text shown inside the placeholder until the real file exists. */
  placeholder: string
}

export interface Feature {
  tag: string
  title: string
  description: string
  media: MediaItem
}

export interface Challenge {
  title: string
  description: string
}

export interface CodeEntry {
  key: string
  value: string
}

export interface Metric {
  value: string
  label: string
}

export interface Project {
  slug: string
  /** Short name used in cards and navigation. */
  name: string
  /** Full title of the case study. */
  title: string
  /** Menu category label on the home page. */
  category: string
  /** Right-aligned stack summary in the home menu. */
  menuStack: string
  /** Indented description in the home menu. */
  menuDescription: string
  lead: string
  facts: { label: string; value: string; href?: string }[]
  context: string
  role: string
  cover: MediaItem
  hero: MediaItem
  features: Feature[]
  stack: CodeEntry[]
  challenges: Challenge[]
  screens: { desktop: MediaItem; tablet?: MediaItem; mobile: MediaItem }
  /** Only shown when `showMetrics` is true. Confirm with the company before publishing. */
  metrics?: Metric[]
  showMetrics?: boolean
  metricsNote?: string
}
