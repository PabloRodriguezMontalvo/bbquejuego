import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import App from '../src/App.vue'

describe('soundtrack', () => {
  it('starts the soundtrack and toggles mute without interrupting playback', async () => {
    const wrapper = mount(App)
    await flushPromises()
    const audio = wrapper.get('audio').element
    const button = wrapper.get('.soundtrack-button')

    expect(audio.getAttribute('src')).toContain('Select%20Your%20Character.mp3')
    expect(audio.loop).toBe(true)
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledOnce()
    expect(button.attributes('aria-label')).toBe('Música')
    expect(button.attributes('aria-pressed')).toBe('true')

    await button.trigger('click')
    expect(audio.muted).toBe(true)
    expect(button.attributes('aria-pressed')).toBe('false')
    await button.trigger('click')
    expect(audio.muted).toBe(false)
    expect(button.attributes('aria-pressed')).toBe('true')
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledOnce()
  })

  it('offers activation when autoplay is blocked and starts playback on a click', async () => {
    vi.mocked(HTMLMediaElement.prototype.play)
      .mockRejectedValueOnce(new DOMException('Autoplay blocked', 'NotAllowedError'))
    const wrapper = mount(App)
    await flushPromises()
    const button = wrapper.get('.soundtrack-button')

    expect(button.attributes('aria-pressed')).toBe('false')
    expect(wrapper.text()).toMatch(/pulsa.*música/i)
    await button.trigger('click')
    await flushPromises()
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(2)
    expect(button.attributes('aria-pressed')).toBe('true')
    expect(wrapper.text()).not.toMatch(/pulsa.*música/i)
  })

  it('reports playback errors and lets the visitor retry', async () => {
    vi.mocked(HTMLMediaElement.prototype.play).mockRejectedValueOnce(new Error('Audio unavailable'))
    const wrapper = mount(App)
    await flushPromises()
    expect(wrapper.text()).toMatch(/no se pudo reproducir/i)
    await wrapper.get('.soundtrack-button').trigger('click')
    await flushPromises()
    expect(wrapper.get('.soundtrack-button').attributes('aria-pressed')).toBe('true')
    expect(wrapper.text()).not.toMatch(/no se pudo reproducir/i)
  })
})
