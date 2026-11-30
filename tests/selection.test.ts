import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import App from '../src/App.vue'
import source from '../src/data/teams.json'
import { isCatalog } from '../src/types/catalog'
import type { RatingAttribute, Team } from '../src/types/catalog'

const attributes: RatingAttribute[] = ['agility', 'strength', 'resilience', 'ballHandling', 'easeOfUse']

function assertProfile(profile: Element, team: Team) {
  const content = profile.textContent ?? ''
  expect(content).toContain(team.name)
  expect(content).toContain(team.playStyle)
  for (const strength of team.strengths) expect(content).toContain(strength)
  for (const weakness of team.weaknesses) expect(content).toContain(weakness)
  for (const key of attributes) {
    const rating = profile.querySelector(`[data-testid="rating-${key}"]`)
    expect(rating).not.toBeNull()
    expect(rating?.textContent).toMatch(new RegExp(`\\b${team.ratings[key]}\\b`))
  }
  const svg = profile.querySelector('svg')
  expect(svg).not.toBeNull()
  const scale = svg?.querySelector('[data-testid="rating-scale"]')
  const polygon = svg?.querySelector('[data-testid="rating-polygon"]')
  expect(scale).not.toBeNull()
  expect(polygon).not.toBeNull()
  const viewBox = (svg?.getAttribute('viewBox') ?? '').trim().split(/\s+/).map(Number)
  const parse = (element: Element | null | undefined) =>
    (element?.getAttribute('points') ?? '').trim().split(/\s+/).map((pair) => pair.split(',').map(Number))
  const boundary = parse(scale)
  const vertices = parse(polygon)
  expect(viewBox).toHaveLength(4)
  expect(boundary).toHaveLength(5)
  expect(vertices).toHaveLength(5)
  const center = [viewBox[0]! + viewBox[2]! / 2, viewBox[1]! + viewBox[3]! / 2]
  attributes.forEach((key, index) => {
    expect(boundary[index]).toHaveLength(2)
    expect(vertices[index]).toHaveLength(2)
    for (let axis = 0; axis < 2; axis++) {
      expect(vertices[index]![axis]).toBeCloseTo(
        center[axis]! + (boundary[index]![axis]! - center[axis]!) * team.ratings[key] / 5, 1,
      )
    }
  })
}

// jsdom does not synthesize native button clicks from keyboard events.
function activateWithKeyboard(button: HTMLButtonElement, key: 'Enter' | ' ') {
  const down = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })
  const downAllowed = button.dispatchEvent(down)
  if (key === 'Enter' && downAllowed) button.click()
  const up = new KeyboardEvent('keyup', { key, bubbles: true, cancelable: true })
  const upAllowed = button.dispatchEvent(up)
  if (key === ' ' && downAllowed && upAllowed) button.click()
}

describe('successive keyboard selections', () => {
  it('keeps focus predictable and updates the complete profile on two selections', async () => {
    const wrapper = mount(App, { attachTo: document.body })
    const buttons = wrapper.findAll('.team-button')
    expect(buttons.length).toBeGreaterThanOrEqual(2)
    const first = buttons[0]!.element
    const second = buttons[1]!.element
    expect(first.tabIndex).toBeGreaterThanOrEqual(0)
    expect(second.tabIndex).toBeGreaterThanOrEqual(0)

    first.focus()
    expect(document.activeElement).toBe(first)
    activateWithKeyboard(first, 'Enter')
    await wrapper.vm.$nextTick()
    expect(document.activeElement).toBe(first)
    expect(first.getAttribute('aria-pressed')).toBe('true')
    const firstProfile = wrapper.find('[data-testid="team-profile"]')
    const firstSnapshot = firstProfile.exists() ? firstProfile.element.cloneNode(true) : null

    second.focus()
    expect(document.activeElement).toBe(second)
    activateWithKeyboard(second, ' ')
    await wrapper.vm.$nextTick()
    expect(document.activeElement).toBe(second)
    expect(first.getAttribute('aria-pressed')).toBe('false')
    expect(second.getAttribute('aria-pressed')).toBe('true')

    const profile = wrapper.find('[data-testid="team-profile"]')
    expect(firstSnapshot).not.toBeNull()
    expect(profile.exists()).toBe(true)
    if (!(firstSnapshot instanceof Element) || !profile.exists()) return

    const data: unknown = source
    expect(isCatalog(data)).toBe(true)
    if (!isCatalog(data)) return
    const firstTeam = data.teams.find((item) => item.name === first.textContent!.trim())
    const secondTeam = data.teams.find((item) => item.name === second.textContent!.trim())
    expect(firstTeam).toBeDefined()
    expect(secondTeam).toBeDefined()
    if (!firstTeam || !secondTeam) return
    assertProfile(firstSnapshot, firstTeam)
    assertProfile(profile.element, secondTeam)
  })
})
