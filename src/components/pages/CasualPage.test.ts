// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'

import userEvent from '@testing-library/user-event'
import { cleanup, render, screen, waitFor } from '@testing-library/vue'
import { afterEach, describe, expect, it } from 'vitest'
import { createMemoryHistory } from 'vue-router'

import App from '@/App.vue'
import { useI18n } from '@/composables/useI18n'
import { createAppRouter } from '@/router'

async function renderRoute(path: string) {
  const router = createAppRouter(createMemoryHistory())
  await router.push(path)
  render(App, { global: { plugins: [router] } })
  return router
}

describe('CasualPage', () => {
  afterEach(() => {
    cleanup()
    localStorage.clear()
    useI18n().locale.value = 'en'
  })

  it('solves a puzzle by following the hints', async () => {
    const user = userEvent.setup()
    await renderRoute('/casual/7/abc123')

    expect(await screen.findByText('Choose a starting number')).toBeInTheDocument()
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
    await renderRoute('/casual/7/abc123')

    const all = await screen.findAllByRole('button', { name: /^Position/ })
    await user.click(all[0]!)

    expect(screen.getByRole('group', { name: /, 1 cleared,/ })).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /^Position/ }).length).toBeLessThanOrEqual(2)

    await user.click(screen.getByRole('button', { name: 'Undo' }))
    expect(screen.getByText('Choose a starting number')).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /^Position/ })).toHaveLength(all.length)
  })

  it('changes the clock size through the URL', async () => {
    const user = userEvent.setup()
    const router = await renderRoute('/casual/7/abc123')

    await user.click(await screen.findByRole('button', { name: 'More numbers' }))

    await waitFor(() => expect(router.currentRoute.value.params.size).toBe('8'))
    expect(router.currentRoute.value.params.seed).not.toBe('abc123')
    expect(await screen.findAllByRole('button', { name: /^Position/ })).toHaveLength(8)
  })

  it('resumes the saved session', async () => {
    const user = userEvent.setup()
    await renderRoute('/casual/9/zz9')
    await user.click((await screen.findAllByRole('button', { name: /^Position/ }))[0]!)
    cleanup()

    const router = await renderRoute('/casual')

    expect(router.currentRoute.value.fullPath).toBe('/casual/9/zz9')
    expect(await screen.findByRole('group', { name: /, 1 cleared,/ })).toBeInTheDocument()
  })

  it('switches the interface to French and remembers the choice', async () => {
    const user = userEvent.setup()
    await renderRoute('/casual/7/abc123')

    await user.click(await screen.findByRole('button', { name: 'Français' }))

    expect(screen.getByRole('heading', { name: 'Les Aiguilles du temps' })).toBeInTheDocument()
    expect(screen.getByText('Choisissez un nombre de départ')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Indice' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Français' })).toHaveAttribute('aria-pressed', 'true')
    expect(document.documentElement.lang).toBe('fr')
    expect(localStorage.getItem('clock-puzzles:locale')).toBe('fr')
  })
})
