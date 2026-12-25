// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'

import userEvent from '@testing-library/user-event'
import { cleanup, render, screen } from '@testing-library/vue'
import { afterEach, describe, expect, it } from 'vitest'

import GamePage from '@/components/pages/GamePage.vue'

describe('GamePage', () => {
  afterEach(cleanup)

  it('solves a puzzle by following the hints', async () => {
    const user = userEvent.setup()
    render(GamePage)

    expect(screen.getByRole('heading', { name: 'Choose a starting number' })).toBeInTheDocument()
    const total = screen.getAllByRole('button', { name: /^Position/ }).length

    for (let step = 0; step < total; step++) {
      await user.click(screen.getByRole('button', { name: 'Hint' }))
      await user.click(screen.getByRole('button', { name: /suggested next move/ }))
    }

    expect(screen.getByRole('heading', { name: 'Clock solved!' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Hint' })).toBeDisabled()
  })

  it('only offers the hand targets after the first pick, and undo restores them all', async () => {
    const user = userEvent.setup()
    render(GamePage)

    const all = screen.getAllByRole('button', { name: /^Position/ })
    await user.click(all[0]!)

    expect(screen.getByText(`1 / ${all.length} cleared`)).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /^Position/ }).length).toBeLessThanOrEqual(2)

    await user.click(screen.getByRole('button', { name: 'Undo' }))
    expect(screen.getByText(`0 / ${all.length} cleared`)).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /^Position/ })).toHaveLength(all.length)
  })
})
