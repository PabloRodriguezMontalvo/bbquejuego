import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import App from '../src/App.vue'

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
