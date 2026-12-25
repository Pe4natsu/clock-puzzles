/** Four-pointed sparkle with concave sides, centred on 0,0. */
export function sparklePath(r: number): string {
  const k = r * 0.16
  return `M0 ${-r} Q${k} ${-k} ${r} 0 Q${k} ${k} 0 ${r} Q${-k} ${k} ${-r} 0 Q${-k} ${-k} 0 ${-r}Z`
}

/** Rhombus centred on 0,0 with half-width w and half-height h. */
export function diamondPoints(w: number, h: number): string {
  return `0,${-h} ${w},0 0,${h} ${-w},0`
}
