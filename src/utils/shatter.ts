import { type Random, range } from '@/utils/puzzle'

export type Point = [x: number, y: number]

export interface Shard {
  points: Point[]
  centroid: Point
}

export interface ShatterOptions {
  rays: number
  rings: number
  crackMs: number
  spreadMs: number
  fallMs: number
}

/**
 * Splits a width x height screen into glass shards around an impact point: rays out of the
 * impact, crossed by rings that widen outwards, so pieces are small near the impact.
 */
export function shardPolygons(
  width: number,
  height: number,
  origin: Point,
  rays: number,
  rings: number,
  random: Random = Math.random,
) {
  const [ox, oy] = origin
  const corners: Point[] = [
    [0, 0],
    [width, 0],
    [0, height],
    [width, height],
  ]
  const reach = Math.max(...corners.map(([x, y]) => Math.hypot(x - ox, y - oy)))
  const step = (2 * Math.PI) / rays
  const angles = range(rays).map((i) => (i + 0.5 + (random() - 0.5) * 0.6) * step)
  const widestGap = Math.max(
    ...angles.map((a, i) => ((angles[(i + 1) % rays] ?? 0) - a + 2 * Math.PI) % (2 * Math.PI)),
  )
  // The outer ring must enclose the corners even along the straight edge between two rays.
  const outer = reach / Math.cos(Math.min(widestGap / 2, 1.3))

  const grid = range(rings + 1).map((j) =>
    angles.map((angle): Point => {
      if (j === 0) return [ox, oy]
      const r = j === rings ? outer : reach * (j / rings) ** 1.4 * (1 + (random() - 0.5) * 0.3)
      return [ox + r * Math.cos(angle), oy + r * Math.sin(angle)]
    }),
  )
  const vertex = (j: number, i: number) => grid[j]![i % rays]!

  const shards: Shard[] = range(rings).flatMap((j) =>
    range(rays).map((i) => {
      const points =
        j === 0
          ? [vertex(0, 0), vertex(1, i), vertex(1, i + 1)]
          : [vertex(j, i), vertex(j, i + 1), vertex(j + 1, i + 1), vertex(j + 1, i)]
      const centroid: Point = [
        points.reduce((sum, [x]) => sum + x, 0) / points.length,
        points.reduce((sum, [, y]) => sum + y, 0) / points.length,
      ]
      return { points, centroid }
    }),
  )
  const cracks: Point[][] = [
    ...range(rays).map((i) => range(rings + 1).map((j) => vertex(j, i))),
    ...range(rings - 1).map((j) => range(rays + 1).map((i) => vertex(j + 1, i))),
  ]
  return { shards, cracks, reach }
}

const SVG_NS = 'http://www.w3.org/2000/svg'
// Copies restart CSS animations from zero; freezing them keeps the copies identical to the page.
const FREEZE = '.shatter-layer * { animation: none !important; transition: none !important; }'

function crackLayer(cracks: Point[][], options: ShatterOptions) {
  const svg = document.createElementNS(SVG_NS, 'svg')
  svg.setAttribute('viewBox', `0 0 ${window.innerWidth} ${window.innerHeight}`)
  svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;overflow:visible'
  for (const line of cracks) {
    const path = document.createElementNS(SVG_NS, 'path')
    path.setAttribute('d', `M${line.map(([x, y]) => `${x} ${y}`).join('L')}`)
    path.setAttribute('pathLength', '1')
    path.style.cssText =
      'fill:none;stroke:#fff;stroke-width:1.6;stroke-dasharray:1;filter:drop-shadow(0 0 4px rgba(199,179,255,0.9))'
    path.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
      duration: options.crackMs,
      easing: 'ease-out',
      fill: 'both',
    })
    svg.append(path)
  }
  svg.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: 300,
    delay: options.crackMs + options.spreadMs * 0.3,
    fill: 'both',
  })
  return svg
}

/**
 * Breaks `root` (the whole app) into shards that fall away from `origin`, nearest first.
 * Each shard is a clipped copy of the page. Copying is the slow part, so it happens here,
 * ahead of time; `start` then only shows the copies and runs the animations.
 */
export function prepareShatter(
  root: HTMLElement,
  origin: Point,
  options: ShatterOptions,
  random: Random = Math.random,
) {
  const { innerWidth: width, innerHeight: height } = window
  const { rays, rings } = options
  const { shards, cracks, reach } = shardPolygons(width, height, origin, rays, rings, random)
  const layer = document.createElement('div')
  layer.className = 'shatter-layer'
  // Behind the page until `start`: already painted, yet unseen (the copies match the page anyway).
  layer.style.cssText = 'position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none'
  const freeze = document.createElement('style')
  freeze.textContent = FREEZE
  layer.append(freeze)

  const sources = [...root.querySelectorAll('canvas')]
  const pieces: { piece: HTMLElement; canvases: HTMLCanvasElement[]; run: () => void }[] = []
  for (const { points, centroid } of shards) {
    const [cx, cy] = centroid
    // Each piece only covers its shard's box (on screen), so the browser composites small layers.
    const left = Math.max(0, Math.floor(Math.min(...points.map(([x]) => x))))
    const top = Math.max(0, Math.floor(Math.min(...points.map(([, y]) => y))))
    const right = Math.min(width, Math.ceil(Math.max(...points.map(([x]) => x))))
    const bottom = Math.min(height, Math.ceil(Math.max(...points.map(([, y]) => y))))
    if (right <= left || bottom <= top) continue

    const piece = document.createElement('div')
    const polygon = points.map(([x, y]) => `${x - left}px ${y - top}px`).join(',')
    piece.style.cssText = `position:absolute;left:${left}px;top:${top}px;width:${right - left}px;height:${bottom - top}px;overflow:hidden;will-change:transform,opacity;clip-path:polygon(${polygon});transform-origin:${cx - left}px ${cy - top}px`
    // The frame is the viewport again, and its transform keeps fixed elements of the copy in place.
    const frame = document.createElement('div')
    frame.style.cssText = `position:absolute;left:${-left}px;top:${-top}px;width:${width}px;height:${height}px;transform:translate(0,0)`
    const copy = root.cloneNode(true) as HTMLElement
    copy.removeAttribute('id')
    copy.style.cssText = `position:absolute;left:0;top:${-window.scrollY}px;width:${root.offsetWidth}px`
    frame.append(copy)
    piece.append(frame)
    layer.append(piece)

    const distance = Math.hypot(cx - origin[0], cy - origin[1])
    const [dx, dy] =
      distance > 0 ? [(cx - origin[0]) / distance, (cy - origin[1]) / distance] : [0, 1]
    const push = 60 + random() * 140
    const drop = 250 + random() * 350
    const spin = (random() - 0.5) * 100
    const delay = options.crackMs + (distance / reach) * options.spreadMs + random() * 80
    const run = () =>
      piece.animate(
        [
          { transform: 'none', opacity: 1 },
          { transform: `translate(${dx * 6}px, ${dy * 6}px)`, opacity: 1, offset: 0.12 },
          {
            transform: `translate(${dx * push}px, ${dy * push + drop}px) rotate(${spin}deg) scale(0.85)`,
            opacity: 0,
          },
        ],
        { duration: options.fallMs, delay, easing: 'cubic-bezier(0.5, 0, 0.9, 0.6)', fill: 'both' },
      )
    pieces.push({ piece, canvases: [...copy.querySelectorAll('canvas')], run })
  }
  document.body.append(layer)

  return {
    start() {
      // Canvases keep animating until now, so their copies are painted at the last moment.
      for (const { canvases, run } of pieces) {
        canvases.forEach((canvas, k) => {
          const source = sources[k]
          const context = canvas.getContext('2d')
          if (!source || !context) return
          context.clearRect(0, 0, canvas.width, canvas.height)
          context.drawImage(source, 0, 0)
        })
        run()
      }
      layer.append(crackLayer(cracks, options))
      layer.style.zIndex = '50'
      root.style.visibility = 'hidden'
    },
    restore() {
      layer.remove()
      root.style.visibility = ''
    },
  }
}
