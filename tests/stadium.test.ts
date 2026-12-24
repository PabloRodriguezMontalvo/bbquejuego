import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import App from '../src/App.vue'

function pressKey(key: string) {
  document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
}

async function openProfile(index = 0) {
  const wrapper = mount(App, { attachTo: document.body })
  const button = wrapper.findAll('.team-button')[index]!
  ;(button.element as HTMLButtonElement).focus()
  await button.trigger('click')
  return { wrapper, button }
}

describe('scoreboard panel', () => {
  it('switches tabs with the arrow keys, keeping only the selected tab in the tab order', async () => {
    const { wrapper } = await openProfile()
    const ficha = wrapper.get('#profile-tab-ficha')
    const plantilla = wrapper.get('#profile-tab-plantilla')
    expect(ficha.attributes('aria-selected')).toBe('true')
    expect(plantilla.attributes('tabindex')).toBe('-1')
    ;(ficha.element as HTMLButtonElement).focus()

    pressKey('ArrowRight')
    await flushPromises()
    expect(document.activeElement).toBe(plantilla.element)
    expect(plantilla.attributes('aria-selected')).toBe('true')
    expect(ficha.attributes('tabindex')).toBe('-1')
    expect((wrapper.get('#profile-panel-ficha').element as HTMLElement).style.display).toBe('none')

    pressKey('ArrowRight')
    await flushPromises()
    expect(document.activeElement).toBe(ficha.element)
    expect(ficha.attributes('aria-selected')).toBe('true')
  })

  it.each([
    ['the close button', (close: () => Promise<void>) => close()],
    ['Escape', () => pressKey('Escape')],
  ])('closes with %s, returns focus to the race and reopens it', async (_, dismiss) => {
    const { wrapper, button } = await openProfile(3)
    await wrapper.get('#profile-tab-plantilla').trigger('click')
    ;(wrapper.get('#profile-tab-plantilla').element as HTMLButtonElement).focus()

    await dismiss(() => wrapper.get('.close-button').trigger('click'))
    await flushPromises()

    expect(wrapper.find('[data-testid="team-profile"]').exists()).toBe(false)
    expect(document.activeElement).toBe(button.element)
    expect(button.attributes('aria-pressed')).toBe('false')
    expect(wrapper.get('[role="status"]').text()).toMatch(/elige un equipo/i)

    await button.trigger('click')
    expect(wrapper.get('#profile-tab-ficha').attributes('aria-selected')).toBe('true')
    expect(wrapper.get('[data-testid="team-profile"] h2').text()).toBe(button.text().trim())
  })
})

describe('field navigation', () => {
  it('moves focus between players with the arrow keys and ignores the field edges', async () => {
    const wrapper = mount(App, { attachTo: document.body })
    const buttons = wrapper.findAll('.team-button')
    const press = (key: string) => {
      document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
    }
    ;(buttons[0]!.element as HTMLButtonElement).focus()

    press('ArrowLeft')
    expect(document.activeElement).toBe(buttons[0]!.element)
    press('ArrowRight')
    expect(document.activeElement).toBe(buttons[1]!.element)
    press('ArrowDown')
    expect(document.activeElement).toBe(buttons[9]!.element)
    press('ArrowUp')
    expect(document.activeElement).toBe(buttons[1]!.element)
    press('End')
    expect(document.activeElement).toBe(buttons[31]!.element)
  })
})
