// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'

import userEvent from '@testing-library/user-event'
import { cleanup, render, screen, waitFor } from '@testing-library/vue'
import { afterEach, describe, expect, it } from 'vitest'
import { createMemoryHistory } from 'vue-router'

import App from '@/App.vue'
import { createAppRouter } from '@/router'

async function renderRoute(path: string) {
  const router = createAppRouter(createMemoryHistory())
  await router.push(path)
  render(App, { global: { plugins: [router] } })
  return router
}

const crystals = () => screen.queryAllByRole('button', { name: /^Position/ })

afterEach(() => {
  cleanup()
  localStorage.clear()
})

describe('TutorialPage', () => {
  it('offers only the guided crystal at first, and Reset starts over', async () => {
    const user = userEvent.setup()
    await renderRoute('/tutorial')

    expect(await screen.findByText('Pick the glowing crystal')).toBeInTheDocument()
    expect(crystals()).toHaveLength(1)
    expect(crystals()[0]).toHaveAccessibleName(/^Position 1,.*suggested next move/)

    await user.click(crystals()[0]!)
    expect(screen.getByText('You picked a 2: both hands move 2 settings')).toBeInTheDocument()
    expect(crystals()).toHaveLength(0)

    await user.click(screen.getByRole('button', { name: 'Reset' }))
    expect(screen.getByText('Pick the glowing crystal')).toBeInTheDocument()
    expect(crystals()).toHaveLength(1)
  })

  it('explains each move step by step, then lets the player finish', async () => {
    const user = userEvent.setup()
    const router = await renderRoute('/tutorial')

    await user.click((await screen.findAllByRole('button', { name: /^Position 1,/ }))[0]!)
    await user.click(screen.getByRole('button', { name: 'Continue' }))
    expect(screen.getByText('The gold hand moves 2 settings clockwise')).toBeInTheDocument()
    await user.keyboard('{Enter}')
    expect(
      screen.getByText('The silver hand moves 2 settings counter-clockwise'),
    ).toBeInTheDocument()
    await user.keyboard('n')

    expect(crystals()).toHaveLength(1)
    expect(crystals()[0]).toHaveAccessibleName(/^Position 5,/)
    await user.click(crystals()[0]!)
    expect(screen.getByText(/the empty setting still counts/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Continue' }))
    expect(screen.getByText('Silver moves 3 the other way: both hands meet')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Continue' }))

    expect(crystals()[0]).toHaveAccessibleName(/^Position 2,/)
    await user.click(crystals()[0]!)
    expect(screen.getByText('Your turn: pick a crystal the hands point at')).toBeInTheDocument()
    expect(crystals()).toHaveLength(2)

    while (crystals().length > 0) await user.click(crystals()[0]!)

    expect(screen.getByText('Rift sealed! You are ready')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Play casual' }))
    await waitFor(() => expect(router.currentRoute.value.name).toBe('casual'))
  })
})
