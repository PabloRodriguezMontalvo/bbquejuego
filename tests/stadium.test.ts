import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from '../src/App.vue'

afterEach(() => vi.unstubAllGlobals())

/** Minimal Web Audio double that records every sound source it creates. */
function stubAudioContext() {
  const sources: { start: ReturnType<typeof vi.fn>; stop: ReturnType<typeof vi.fn> }[] = []
  const node = <T extends object>(properties: T) => ({ ...properties, connect: vi.fn((next: unknown) => next) })
  const param = () => ({
    value: 0,
    setValueAtTime: vi.fn(),
    exponentialRampToValueAtTime: vi.fn(),
    setTargetAtTime: vi.fn(),
    cancelScheduledValues: vi.fn(),
  })
  vi.stubGlobal('AudioContext', class {
    state = 'running'
    currentTime = 0
    sampleRate = 100
    destination = {}
    createBuffer(_: number, length: number) {
      const data = new Float32Array(length)
      return { getChannelData: () => data }
    }
    createBufferSource() {
      const source = node({ start: vi.fn(), stop: vi.fn() })
      sources.push(source)
      return source
    }
    createBiquadFilter() {
      return node({ type: '', frequency: param(), Q: param() })
    }
    createGain() {
      return node({ gain: param() })
    }
  })
  return sources
}

describe('crowd roar', () => {
  it('cheers on selection and cuts the previous cheer instead of stacking them', async () => {
    const sources = stubAudioContext()
    const wrapper = mount(App)
    await flushPromises()
    const buttons = wrapper.findAll('.team-button')

    await buttons[0]!.trigger('click')
    expect(sources).toHaveLength(1)
    expect(sources[0]!.start).toHaveBeenCalledOnce()

    await buttons[1]!.trigger('click')
    expect(sources).toHaveLength(2)
    // Once when it was scheduled, once more when the next cheer replaced it.
    expect(sources[0]!.stop).toHaveBeenCalledTimes(2)
  })

  it('stays silent after music is turned off and cheers again once it is back on', async () => {
    const sources = stubAudioContext()
    const wrapper = mount(App)
    await flushPromises()
    const music = wrapper.get('.soundtrack-button')
    const button = wrapper.findAll('.team-button')[0]!

    await music.trigger('click')
    await button.trigger('click')
    expect(sources).toHaveLength(0)

    await music.trigger('click')
    await button.trigger('click')
    expect(sources).toHaveLength(1)

    await music.trigger('click')
    expect(sources[0]!.stop).toHaveBeenCalledTimes(2)
  })

  it('still cheers from the selection click when autoplay blocked the music', async () => {
    const sources = stubAudioContext()
    vi.mocked(HTMLMediaElement.prototype.play)
      .mockRejectedValueOnce(new DOMException('Autoplay blocked', 'NotAllowedError'))
    const wrapper = mount(App)
    await flushPromises()

    await wrapper.findAll('.team-button')[0]!.trigger('click')
    expect(sources).toHaveLength(1)
  })
})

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
    const recomendado = wrapper.get('#profile-tab-recomendado')
    expect(ficha.attributes('aria-selected')).toBe('true')
    expect(plantilla.attributes('tabindex')).toBe('-1')
    expect(recomendado.attributes('tabindex')).toBe('-1')
    ;(ficha.element as HTMLButtonElement).focus()

    pressKey('ArrowRight')
    await flushPromises()
    expect(document.activeElement).toBe(plantilla.element)
    expect(plantilla.attributes('aria-selected')).toBe('true')
    expect(ficha.attributes('tabindex')).toBe('-1')
    expect((wrapper.get('#profile-panel-ficha').element as HTMLElement).style.display).toBe('none')

    pressKey('ArrowRight')
    await flushPromises()
    expect(document.activeElement).toBe(recomendado.element)
    expect(recomendado.attributes('aria-selected')).toBe('true')
    expect(plantilla.attributes('tabindex')).toBe('-1')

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
