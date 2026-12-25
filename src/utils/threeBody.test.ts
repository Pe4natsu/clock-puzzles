import { describe, expect, it } from 'vitest'

import { closureError, ORBITS, pickOrbit, simulateOrbit } from './threeBody'

describe('three-body orbits', () => {
  it.each(ORBITS.map((o) => [o.name, o] as const))('%s returns to its start', (_, orbit) => {
    expect(closureError(simulateOrbit(orbit))).toBeLessThan(0.02)
  })

  it('never picks the excluded orbit', () => {
    for (let i = 0; i < 50; i++) {
      expect(pickOrbit(() => i / 50, 3)).not.toBe(3)
    }
  })
})
