import { describe, expect, it } from 'vitest'

import { seededRandom } from '@/utils/puzzle'
import { shardPolygons } from '@/utils/shatter'

describe('shardPolygons', () => {
  it('makes one shard per ray and ring, triangles at the impact', () => {
    const { shards, cracks } = shardPolygons(1280, 860, [640, 400], 11, 3, seededRandom(1))

    expect(shards).toHaveLength(33)
    expect(shards.slice(0, 11).every((s) => s.points.length === 3)).toBe(true)
    expect(shards.slice(11).every((s) => s.points.length === 4)).toBe(true)
    expect(cracks).toHaveLength(11 + 2)
  })

  it('reaches past every corner of the screen', () => {
    const origin: [number, number] = [100, 700]
    const { shards, reach } = shardPolygons(1280, 860, origin, 5, 2, seededRandom(7))
    const outer = shards.slice(5).flatMap((s) => s.points.slice(2))

    for (const [x, y] of outer) {
      expect(Math.hypot(x - origin[0], y - origin[1])).toBeGreaterThanOrEqual(reach)
    }
  })
})
