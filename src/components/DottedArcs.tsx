/** Four concentric dotted arcs that end on a shared baseline. Decorative. */
export function DottedArcs({ className = '' }: { className?: string }) {
  const lead = 40
  const gap = 80
  const top = 0
  const bottom = 670
  const arcs = [0, 1, 2, 3].map((i) => {
    const r = 60 + i * gap
    const y0 = top + (3 - i) * gap
    return `M0 ${y0} H${lead} A${r} ${r} 0 0 1 ${lead + r} ${y0 + r} V${bottom}`
  })
  const width = lead + 60 + 3 * gap + 4
  return (
    <svg className={`arcs ${className}`} viewBox={`-2 -2 ${width} ${bottom + 4}`} aria-hidden="true" focusable="false">
      {arcs.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}
