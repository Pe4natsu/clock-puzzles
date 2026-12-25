// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'

import userEvent from '@testing-library/user-event'
import { cleanup, render, screen, waitFor } from '@testing-library/vue'
import { afterEach, describe, expect, it } from 'vitest'
import { createMemoryHistory } from 'vue-router'

import App from '@/App.vue'
import { createAppRouter } from '@/router'
import { dailyPuzzle, dateKey, endlessPuzzle, streakPuzzle } from '@/utils/modes'
import { findSolution, type Puzzle } from '@/utils/puzzle'

async function renderRoute(path: string) {
  const router = createAppRouter(createMemoryHistory())
  await router.push(path)
  render(App, { global: { plugins: [router] } })
  return router
}

async function solve(puzzle: Puzzle) {
  const user = userEvent.setup()
  const line =
    findSolution(
      puzzle.values,
      puzzle.values.map(() => false),
      null,
    ) ?? []
  for (const slot of line) {
    await user.click(
      await screen.findByRole('button', { name: new RegExp(`^Position ${slot + 1},`) }),
    )
  }
}

const boardNumbers = () =>
  screen
    .getAllByRole('button', { name: /^Position/ })
    .map((b) => Number(/number (\d+)/.exec(b.getAttribute('aria-label') ?? '')?.[1]))

afterEach(() => {
  cleanup()
  localStorage.clear()
})

describe('HomePage', () => {
  it('lists the modes and opens one', async () => {
    const user = userEvent.setup()
    const router = await renderRoute('/')

    expect(screen.getByRole('link', { name: /Daily Challenge/ })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Streak/ })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Endless/ })).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /Casual/ }))

    await waitFor(() => expect(router.currentRoute.value.name).toBe('casual'))
  })

  it("shows today's daily progress", async () => {
    const solved = [true, true, false, false, false]
    localStorage.setItem(
      'clock-puzzles:daily',
      JSON.stringify({ [dateKey()]: { solved, step: 2, path: [] } }),
    )
    await renderRoute('/')

    expect(screen.getByText('2/5 sealed today')).toBeInTheDocument()
  })
})

describe('DailyPage', () => {
  const DATE = '2026-12-20'

  it('has five puzzles and offers neither hint nor undo', async () => {
    await renderRoute(`/daily/${DATE}`)

    expect(await screen.findAllByRole('button', { name: /^Puzzle \d/ })).toHaveLength(5)
    expect(screen.getAllByRole('button', { name: /^Position/ })).toHaveLength(5)
    expect(screen.queryByRole('button', { name: 'Hint' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Undo' })).not.toBeInTheDocument()
  })

  it('moves on after a solve and remembers the progress', async () => {
    const user = userEvent.setup()
    await renderRoute(`/daily/${DATE}`)

    expect(await screen.findByRole('button', { name: 'Next' })).toBeDisabled()
    await solve(dailyPuzzle(DATE, 0))
    expect(screen.getByText('Rift sealed!')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Next' }))

    expect(screen.getByRole('button', { name: /^Puzzle 2/ })).toHaveAttribute(
      'aria-current',
      'step',
    )
    expect(screen.getAllByRole('button', { name: /^Position/ })).toHaveLength(6)
    await user.click(screen.getByRole('button', { name: /^Puzzle 1/ }))
    expect(screen.getByText('Rift sealed!')).toBeInTheDocument()
    expect(screen.queryByText('Choose a starting number')).not.toBeInTheDocument()
    expect(screen.getByRole('group', { name: /solved$/ })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /^Puzzle 2/ }))
    cleanup()

    await renderRoute(`/daily/${DATE}`)
    expect(
      await screen.findByRole('button', { name: 'Puzzle 1, 5 crystals, sealed' }),
    ).toBeVisible()
    expect(screen.getByRole('button', { name: /^Puzzle 2/ })).toHaveAttribute(
      'aria-current',
      'step',
    )
  })

  it('celebrates when the last puzzle of the day is sealed', async () => {
    const daily = { solved: [true, true, true, true, false], step: 4, path: [] }
    localStorage.setItem('clock-puzzles:daily', JSON.stringify({ [DATE]: daily }))
    await renderRoute(`/daily/${DATE}`)

    await solve(dailyPuzzle(DATE, 4))

    expect(screen.getByText('Rift sealed!')).toBeInTheDocument()
    expect(
      await screen.findByText('All Five Rifts are sealed!', {}, { timeout: 2000 }),
    ).toBeInTheDocument()
  })

  it('does not open future days', async () => {
    const router = await renderRoute('/daily/2999-01-01')

    expect(router.currentRoute.value.params.date).toBe(dateKey())
  })
})

describe('StreakPage', () => {
  it('starts at 5 crystals with a countdown and no hint or undo', async () => {
    await renderRoute('/streak/abc123')

    expect(await screen.findByRole('timer', { name: 'Time left' })).toHaveTextContent(/1:(40|39)/)
    expect(boardNumbers()).toHaveLength(5)
    expect(screen.queryByRole('button', { name: 'Hint' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Undo' })).not.toBeInTheDocument()
  })

  it('deals a new puzzle of the same size on reset', async () => {
    const user = userEvent.setup()
    await renderRoute('/streak/abc123')

    expect(boardNumbers()).toEqual(streakPuzzle('abc123', 0, 0).values)
    await user.click(await screen.findByRole('button', { name: 'Reset' }))

    expect(boardNumbers()).toEqual(streakPuzzle('abc123', 0, 1).values)
  })

  it('climbs to the next size with a fresh timer after a solve', async () => {
    const user = userEvent.setup()
    await renderRoute('/streak/abc123')

    await solve(streakPuzzle('abc123', 0, 0))
    await user.click(screen.getByRole('button', { name: 'Next' }))

    expect(boardNumbers()).toHaveLength(6)
    expect(screen.getByRole('timer')).toHaveTextContent(/2:00|1:59/)
    const best = JSON.parse(localStorage.getItem('clock-puzzles:streak-best') ?? 'null')
    expect(best).toEqual({ size: 5, ms: expect.any(Number) })
  })

  it('shows the best run once the run is over', async () => {
    const run = { seed: 'abc123', level: 2, reroll: 0, path: [], remainingMs: 0, status: 'over' }
    localStorage.setItem('clock-puzzles:streak', JSON.stringify(run))
    localStorage.setItem('clock-puzzles:streak-best', JSON.stringify({ size: 9, ms: 83_000 }))
    await renderRoute('/streak/abc123')

    expect(await screen.findByText('Best run: 9 crystals in 1:23')).toBeInTheDocument()
  })

  it('ends the run when the time is up', async () => {
    const user = userEvent.setup()
    const run = { seed: 'abc123', level: 2, reroll: 0, path: [], remainingMs: 0, status: 'playing' }
    localStorage.setItem('clock-puzzles:streak', JSON.stringify(run))
    const router = await renderRoute('/streak/abc123')

    expect(await screen.findByText('Time is up at 7 crystals!')).toBeInTheDocument()
    expect(screen.queryAllByRole('button', { name: /^Position/ })).toHaveLength(0)
    await user.click(screen.getByRole('button', { name: 'New run' }))

    await waitFor(() => expect(router.currentRoute.value.params.seed).not.toBe('abc123'))
    expect(await screen.findAllByRole('button', { name: /^Position/ })).toHaveLength(5)
  })
})

describe('EndlessPage', () => {
  const save = (index: number, level = 1, hints = 0) =>
    localStorage.setItem(
      'clock-puzzles:endless',
      JSON.stringify({ seed: 'abc123', level, index, path: [], hints }),
    )

  it('allows undo but no hint, and moves to the next puzzle of the level', async () => {
    const user = userEvent.setup()
    save(0)
    await renderRoute('/endless')

    expect(await screen.findByRole('button', { name: 'Undo' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Hint (0)' })).toBeDisabled()
    expect(boardNumbers()).toEqual(endlessPuzzle('abc123', 1, 0).values)
    await solve(endlessPuzzle('abc123', 1, 0))
    expect(await screen.findByText('Rift sealed!')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Next' }))

    expect(boardNumbers()).toEqual(endlessPuzzle('abc123', 1, 1).values)
  })

  it('clears the level after its seventh puzzle and starts the next level', async () => {
    const user = userEvent.setup()
    save(6)
    await renderRoute('/endless')

    await solve(endlessPuzzle('abc123', 1, 6))
    expect(await screen.findByText('Level 1 cleared!')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Next' }))

    expect(await screen.findByText('Level 2')).toBeInTheDocument()
    expect(boardNumbers()).toEqual(endlessPuzzle('abc123', 2, 0).values)
  })

  it('earns a hint every fifth puzzle sealed and spends it on use', async () => {
    const user = userEvent.setup()
    save(4)
    await renderRoute('/endless')

    await solve(endlessPuzzle('abc123', 1, 4))
    expect(await screen.findByText('Rift sealed! +1 hint')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Next' }))
    await user.click(screen.getByRole('button', { name: 'Hint (1)' }))

    expect(screen.getByRole('button', { name: 'Hint (0)' })).toBeDisabled()
    expect(JSON.parse(localStorage.getItem('clock-puzzles:endless') ?? '{}').hints).toBe(0)
  })
})
