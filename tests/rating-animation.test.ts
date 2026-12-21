import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import RatingPentagon from '../src/components/RatingPentagon.vue'

const first = { agility: 1, strength: 2, resilience: 3, ballHandling: 4, easeOfUse: 5 }
const second = { agility: 5, strength: 4, resilience: 3, ballHandling: 2, easeOfUse: 1 }

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('rating chart animation', () => {
  it('animates from the currently displayed polygon to the next ratings', async () => {
    vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: false })))
    const wrapper = mount(RatingPentagon, { props: { ratings: first } })
    const polygon = wrapper.get('[data-testid="rating-polygon"]')
    const animation = polygon.get('animate')
    const begin = vi.fn()
    Object.defineProperty(animation.element, 'beginElement', { value: begin })
    const displayed = [[200, 190], [210, 195], [205, 210], [195, 210], [190, 195]]
    Object.defineProperty(polygon.element, 'animatedPoints', {
      value: {
        numberOfItems: displayed.length,
        getItem: (index: number) => ({ x: displayed[index]![0], y: displayed[index]![1] }),
      },
    })

    await wrapper.setProps({ ratings: second })

    expect(animation.attributes('from')).toBe(displayed.map((pair) => pair.join(',')).join(' '))
    expect(animation.attributes('to')).toBe(polygon.attributes('points'))
    expect(begin).toHaveBeenCalledOnce()
  })

  it('updates immediately without animation when reduced motion is requested', async () => {
    vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: true })))
    const wrapper = mount(RatingPentagon, { props: { ratings: first } })
    const polygon = wrapper.get('[data-testid="rating-polygon"]')
    const animation = polygon.get('animate')
    const begin = vi.fn()
    Object.defineProperty(animation.element, 'beginElement', { value: begin })
    const previous = polygon.attributes('points')

    await wrapper.setProps({ ratings: second })

    expect(polygon.attributes('points')).not.toBe(previous)
    expect(begin).not.toHaveBeenCalled()
  })
})
