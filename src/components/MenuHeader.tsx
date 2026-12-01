import type { ReactNode } from 'react'

/** Small caps header with a dotted rule underneath, like a restaurant menu. */
export function MenuHeader({ children, aside, as: Tag = 'h3' }: { children: ReactNode; aside?: ReactNode; as?: 'h2' | 'h3' }) {
  return (
    <div className="menu-header">
      <Tag>{children}</Tag>
      {aside ? <span>{aside}</span> : null}
    </div>
  )
}
