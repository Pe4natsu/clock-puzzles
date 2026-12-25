// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'

import userEvent from '@testing-library/user-event'
import { cleanup, render, screen } from '@testing-library/vue'
import { afterEach, describe, expect, it } from 'vitest'

import GamePage from '@/components/pages/GamePage.vue'
import { useI18n } from '@/composables/useI18n'

describe('GamePage', () => {
  afterEach(() => {
    cleanup()
    useI18n().locale.value = 'en'
  })

  it('solves a puzzle by following the hints', async () => {
    const user = userEvent.setup()
    render(GamePage)

    expect(screen.getByText('Choose a starting number')).toBeInTheDocument()
    const total = screen.getAllByRole('button', { name: /^Position/ }).length

    for (let step = 0; step < total; step++) {
      await user.click(screen.getByRole('button', { name: 'Hint' }))
      await user.click(screen.getByRole('button', { name: /suggested next move/ }))
    }

    expect(screen.getByRole('group', { name: /solved$/ })).toBeInTheDocument()
    expect(screen.queryByText('Choose a starting number')).not.toBeInTheDocument()
    expect(screen.getByText('Rift sealed!')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Hint' })).toBeDisabled()
  })

  it('only offers the hand targets after the first pick, and undo restores them all', async () => {
    const user = userEvent.setup()
    render(GamePage)

    const all = screen.getAllByRole('button', { name: /^Position/ })
    await user.click(all[0]!)

    expect(screen.getByRole('group', { name: /, 1 cleared,/ })).toBeInTheDocument()
    expect(screen.queryByText('Choose a starting number')).not.toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /^Position/ }).length).toBeLessThanOrEqual(2)

    await user.click(screen.getByRole('button', { name: 'Undo' }))
    expect(screen.getByText('Choose a starting number')).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /^Position/ })).toHaveLength(all.length)
  })
  it('switches the interface to French and remembers the choice', async () => {
    const user = userEvent.setup()
    render(GamePage)

    await user.click(screen.getByRole('button', { name: 'Français' }))

    expect(screen.getByRole('heading', { name: 'Les Aiguilles du temps' })).toBeInTheDocument()
    expect(screen.getByText('Choisissez un nombre de départ')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Indice' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Français' })).toHaveAttribute('aria-pressed', 'true')
    expect(document.documentElement.lang).toBe('fr')
    expect(localStorage.getItem('clock-puzzles:locale')).toBe('fr')
  })
})
