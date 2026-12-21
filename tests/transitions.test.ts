import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from '../src/App.vue'

afterEach(() => {
  Reflect.deleteProperty(document, 'startViewTransition')
  vi.unstubAllGlobals()
})

describe('team selection transitions', () => {
  it('updates the selection inside a view transition when motion is allowed', async () => {
    const transition = vi.fn((update: () => void) => update())
    Object.defineProperty(document, 'startViewTransition', { configurable: true, value: transition })
    vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: false })))
    const wrapper = mount(App)
    const buttons = wrapper.findAll('.team-button')

    await buttons[0]!.trigger('click')
    expect(transition).toHaveBeenCalledTimes(1)
    expect(buttons[0]!.attributes('aria-pressed')).toBe('true')
    expect(wrapper.get('[data-testid="team-profile"] h2').text()).toBe(buttons[0]!.text().trim())

    await buttons[1]!.trigger('click')
    expect(transition).toHaveBeenCalledTimes(2)
    expect(buttons[0]!.attributes('aria-pressed')).toBe('false')
    expect(buttons[1]!.attributes('aria-pressed')).toBe('true')
    expect(wrapper.get('[data-testid="team-profile"] h2').text()).toBe(buttons[1]!.text().trim())
  })

  it('updates immediately without animation when reduced motion is requested', async () => {
    const transition = vi.fn()
    Object.defineProperty(document, 'startViewTransition', { configurable: true, value: transition })
    vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: true })))
    const wrapper = mount(App)
    const button = wrapper.findAll('.team-button')[0]!

    await button.trigger('click')
    expect(transition).not.toHaveBeenCalled()
    expect(button.attributes('aria-pressed')).toBe('true')
    expect(wrapper.get('[data-testid="team-profile"] h2').text()).toBe(button.text().trim())
  })

  it('updates normally when view transitions are unavailable', async () => {
    const wrapper = mount(App)
    const button = wrapper.findAll('.team-button')[0]!

    await button.trigger('click')
    expect(button.attributes('aria-pressed')).toBe('true')
    expect(wrapper.get('[data-testid="team-profile"] h2').text()).toBe(button.text().trim())
  })

  it('keeps the most recent selection when transition callbacks overlap', async () => {
    const callbacks: (() => void)[] = []
    Object.defineProperty(document, 'startViewTransition', {
      configurable: true,
      value: vi.fn((update: () => void) => callbacks.push(update)),
    })
    vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: false })))
    const wrapper = mount(App)
    const buttons = wrapper.findAll('.team-button')

    await buttons[0]!.trigger('click')
    await buttons[1]!.trigger('click')
    callbacks[1]!()
    callbacks[0]!()
    await nextTick()

    expect(buttons[0]!.attributes('aria-pressed')).toBe('false')
    expect(buttons[1]!.attributes('aria-pressed')).toBe('true')
    expect(wrapper.get('[data-testid="team-profile"] h2').text()).toBe(buttons[1]!.text().trim())
  })
})
