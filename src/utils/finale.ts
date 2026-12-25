/** Timings (ms) and shard counts of the daily challenge ending. Tune them live at #/dev/daily-complete. */
export interface FinaleConfig {
  /** After the winning move, before the big banner appears. */
  bannerDelayMs: number
  /** Big banner alone on screen before the glass cracks. */
  bannerHoldMs: number
  /** Cracks spreading out of the clock. */
  crackMs: number
  /** Time for the break to travel from the clock to the screen edges. */
  spreadMs: number
  /** Fall of each shard. */
  fallMs: number
  /** Fade to white, starting once the break reaches the screen edges. */
  fadeMs: number
  /** Full white before the main menu. */
  whiteHoldMs: number
  /** Cracks out of the impact point. */
  rays: number
  /** Rings crossing the rays: more rings, smaller shards. */
  rings: number
  /** Go to the main menu at the end; when off, the page comes back (handy while tuning). */
  isReturningHome: boolean
}

export const FINALE_DEFAULTS: FinaleConfig = {
  bannerDelayMs: 900,
  bannerHoldMs: 2200,
  crackMs: 500,
  spreadMs: 900,
  fallMs: 1300,
  fadeMs: 900,
  whiteHoldMs: 300,
  rays: 11,
  rings: 3,
  isReturningHome: true,
}
