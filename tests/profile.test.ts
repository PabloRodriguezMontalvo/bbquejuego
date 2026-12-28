import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import App from '../src/App.vue'
import RatingPentagon from '../src/components/RatingPentagon.vue'
import TeamProfile from '../src/components/TeamProfile.vue'
import { getRoster } from '../src/data/rosters'
import * as teamRecommendationData from '../src/data/teamRecommendations'
import { getTeamRecommendation, initialBudget } from '../src/data/teamRecommendations'
import source from '../src/data/teams.json'
import { isCatalog } from '../src/types/catalog'
import type { RatingAttribute } from '../src/types/catalog'

const attributes: { key: RatingAttribute; label: string }[] = [
  { key: 'agility', label: 'Agilidad' },
  { key: 'strength', label: 'Fuerza' },
  { key: 'resilience', label: 'Resistencia' },
  { key: 'ballHandling', label: 'Manejo de balón' },
  { key: 'easeOfUse', label: 'Facilidad de uso' },
]

function record(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? Object.fromEntries(Object.entries(value))
    : {}
}

function text(value: unknown): boolean {
  return typeof value === 'string' && value.trim().length > 0
}

function points(value: string | undefined): number[][] {
  return (value ?? '').trim().split(/\s+/).map((pair) => pair.split(',').map(Number))
}

function isLineman(position: string): boolean {
  return position.toLocaleLowerCase().includes('línea')
}

function costValue(value: string): number {
  return Number(value.replace(/\./g, ''))
}

const sharedPositionLimits: Readonly<Record<string, { positions: readonly string[]; maximum: number }>> = {
  'alianza-del-viejo-mundo': { positions: ['Ogro', 'Hombre árbol del bosque de Altern'], maximum: 1 },
  'elegidos-del-caos': { positions: ['Troll', 'Ogro', 'Minotauro'], maximum: 1 },
  'habitantes-del-inframundo': { positions: ['Troll', 'Ogro rata'], maximum: 1 },
  'renegados-del-caos': { positions: ['Troll', 'Ogro', 'Minotauro', 'Ogro rata'], maximum: 3 },
}

describe('editorially complete catalog', () => {
  it('contains 32 complete team profiles', () => {
    const complete = source.teams.filter((entry) => {
      const team = record(entry)
      return text(team.playStyle)
        && Array.isArray(team.strengths) && team.strengths.length > 0 && team.strengths.every(text)
        && Array.isArray(team.weaknesses) && team.weaknesses.length > 0 && team.weaknesses.every(text)
    })

    expect(complete).toHaveLength(32)
  })

  it('has exactly five integer ratings between 1 and 5 for every team', () => {
    const expectedKeys = attributes.map(({ key }) => key).sort()
    const valid = source.teams.filter((entry) => {
      const ratings = record(record(entry).ratings)
      return JSON.stringify(Object.keys(ratings).sort()) === JSON.stringify(expectedKeys)
        && Object.values(ratings).every((value) =>
          typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 5)
    })
    expect(valid).toHaveLength(32)
    expect(valid.length * expectedKeys.length).toBe(160)
  })

  it('provides a legal, priced starting roster within budget for every team', () => {
    const data: unknown = source
    expect(isCatalog(data)).toBe(true)
    if (!isCatalog(data)) return

    const invalidRecommendations: string[] = []
    for (const team of data.teams) {
      try {
        const recommendation = getTeamRecommendation(team)
        expect(recommendation.playerCount, team.name).toBeGreaterThanOrEqual(11)
        expect(recommendation.playerCount, team.name).toBeLessThanOrEqual(16)
        expect(recommendation.rerollUnitCost, team.name).toBeGreaterThan(0)
        expect(recommendation.rerollCost, team.name)
          .toBe(recommendation.rerolls * recommendation.rerollUnitCost)
        expect(recommendation.staff.every(({ count }) => count > 0), team.name).toBe(true)
        expect(recommendation.staff.every(({ unitCost }) => [50_000, 10_000, 5_000].includes(unitCost)), team.name)
          .toBe(true)
        expect(recommendation.playerCost + recommendation.rerollCost + recommendation.staffCost, team.name)
          .toBe(recommendation.totalCost)
        expect(recommendation.totalCost, team.name).toBeLessThanOrEqual(initialBudget)
        expect(recommendation.totalCost + recommendation.remainingBudget, team.name).toBe(initialBudget)
        const lowPriorityStaffCost = recommendation.staff
          .filter(({ label }) => label !== 'Apotecario')
          .reduce((total, item) => total + item.totalCost, 0)
        const costBeforeLowPriorityStaff = recommendation.totalCost - lowPriorityStaffCost
        const roster = getRoster(team.name)
        const selectedCounts = new Map(recommendation.players.map(({ position, count }) => [position, count]))
        expect(recommendation.players.some(({ position }) => isLineman(position)), team.name).toBe(true)
        const sharedLimit = sharedPositionLimits[team.id]
        const sharedCount = sharedLimit?.positions.reduce((total, position) =>
          total + (selectedCounts.get(position) ?? 0), 0) ?? 0
        if (sharedLimit) expect(sharedCount, team.name).toBeLessThanOrEqual(sharedLimit.maximum)
        expect(recommendation.rerolls, team.name).toBeGreaterThanOrEqual(2)
        const costWithTwoRerolls = costBeforeLowPriorityStaff
          - (recommendation.rerolls - 2) * recommendation.rerollUnitCost
        const availablePositionals = roster.players.filter(({ position, maximum }) =>
          !isLineman(position) && (selectedCounts.get(position) ?? 0) < Number(maximum)
          && (!sharedLimit || !sharedLimit.positions.includes(position) || sharedCount < sharedLimit.maximum))
        const canBuyPositional = recommendation.playerCount < 16
          && availablePositionals.some((positional) =>
            costWithTwoRerolls + costValue(positional.cost) <= initialBudget)
        const canUpgradeLineman = recommendation.players.filter(({ position }) => isLineman(position))
          .some((line) => availablePositionals.some((positional) =>
            costWithTwoRerolls + costValue(positional.cost) - line.unitCost <= initialBudget))
        expect(canBuyPositional || canUpgradeLineman, team.name).toBe(false)
        const canBuyReroll = recommendation.rerolls < 8
          && costBeforeLowPriorityStaff + recommendation.rerollUnitCost <= initialBudget
        expect(canBuyReroll, team.name).toBe(false)

        const canBuyPlayer = recommendation.playerCount < 16 && roster.players.some((player) =>
          (selectedCounts.get(player.position) ?? 0) < Number(player.maximum)
            && (!sharedLimit || !sharedLimit.positions.includes(player.position) || sharedCount < sharedLimit.maximum)
            && costBeforeLowPriorityStaff + costValue(player.cost) <= initialBudget)
        if (lowPriorityStaffCost > 0) expect(canBuyPlayer, team.name).toBe(false)
      } catch (error) {
        invalidRecommendations.push(`${team.name}: ${String(error)}`)
      }
    }
    expect(invalidRecommendations).toEqual([])
  })
})

describe('pentagon geometry', () => {
  it('uses five distinct regular axes and represents both endpoints on each axis', async () => {
    const ratings = { agility: 1, strength: 1, resilience: 1, ballHandling: 1, easeOfUse: 1 } as const
    const wrapper = mount(RatingPentagon, { props: { ratings } })
    const boundary = points(wrapper.get('[data-testid="rating-scale"]').attributes('points'))
    const minimum = points(wrapper.get('[data-testid="rating-polygon"]').attributes('points'))
    expect(boundary).toHaveLength(5)
    expect(new Set(boundary.map((pair) => pair.join(','))).size).toBe(5)
    boundary.forEach(([x, y], index) => {
      expect(Math.hypot(x! - 200, y! - 200)).toBeCloseTo(105, 5)
      expect(minimum[index]![0]).toBeCloseTo(200 + (x! - 200) / 5, 5)
      expect(minimum[index]![1]).toBeCloseTo(200 + (y! - 200) / 5, 5)
    })
    await wrapper.setProps({
      ratings: { agility: 5, strength: 5, resilience: 5, ballHandling: 5, easeOfUse: 5 },
    })
    expect(points(wrapper.get('[data-testid="rating-polygon"]').attributes('points'))).toEqual(boundary)
  })
})

describe('standalone profile', () => {
  it('presents the team and equivalent text without exposing the decorative SVG twice', () => {
    const data: unknown = source
    expect(isCatalog(data)).toBe(true)
    if (!isCatalog(data)) return
    const team = data.teams[0]!
    const profile = mount(TeamProfile, { props: { team } })
    expect(profile.get('h2').text()).toBe(team.name)
    expect(profile.get('svg').attributes('aria-hidden')).toBe('true')
    for (const { key, label } of attributes) {
      expect(profile.get(`[data-testid="rating-${key}"]`).text()).toContain(label)
      expect(profile.get(`[data-testid="rating-${key}"]`).text()).toContain(String(team.ratings[key]))
    }
    expect(profile.text()).toContain(team.playStyle)
    expect(profile.text()).toMatch(/1[\s\S]*5/)
    expect(profile.text()).toMatch(/no (indica|mide|significa)[\s\S]*potencia/i)
    expect(profile.text()).toMatch(/orientativ/i)
    expect(profile.text()).toMatch(/no (son |es )?(cifras |valores )?oficial/i)
  })
})

describe('profile presentation', () => {
  it('selects Garrapatos with both images and its six source-backed positions', async () => {
    const wrapper = mount(App)
    const button = wrapper.findAll('.team-button').find((item) => item.text().trim() === 'Garrapatos')
    expect(button).toBeDefined()
    expect(button!.get('img').attributes('src')).toContain('/garrapatos.png')
    await button!.trigger('click')
    expect(button!.attributes('aria-pressed')).toBe('true')
    const profile = wrapper.get('[data-testid="team-profile"]')
    expect(profile.get('h2').text()).toBe('Garrapatos')
    expect(profile.get('[data-testid="team-animation"]').attributes('src')).toContain('/animations/garrapatos.gif')
    const team = source.teams.find((item) => item.id === 'garrapatos')!
    expect(profile.text()).toContain(team.playStyle)
    team.strengths.forEach((value) => expect(profile.text()).toContain(value))
    team.weaknesses.forEach((value) => expect(profile.text()).toContain(value))
    expect(profile.get('table').findAll('tbody tr').map((row) => row.get('th').text())).toEqual([
      'Línea goblin nocturno', 'Pastor de garrapatos', 'Jinete de garrapato',
      'Domador de garrapatos', 'Garrapato cavernícola', 'Troll entrenado',
    ])
    const cavernicola = profile.get('table').findAll('tbody tr')[4]!
    expect(cavernicola.findAll('td').slice(2, 7).map((cell) => cell.text())).toEqual(['6', '4', '3+', '-', '9+'])
    expect(cavernicola.text()).toContain('Ninguna')
    expect(profile.text()).not.toContain('Restricción:')
    const gnomes = wrapper.findAll('.team-button').find((item) => item.text().trim() === 'Gnomos')!
    await gnomes.trigger('click')
    expect(button!.attributes('aria-pressed')).toBe('false')
    expect(profile.get('h2').text()).toBe('Gnomos')
    await button!.trigger('click')
    expect(profile.get('h2').text()).toBe('Garrapatos')
    expect(profile.get('table').findAll('tbody tr')).toHaveLength(6)
  })

  it('shows the corresponding animation alongside the chart when selecting each team', async () => {
    const wrapper = mount(App)
    expect(wrapper.find('[data-testid="team-animation"]').exists()).toBe(false)

    for (const button of wrapper.findAll('.team-button')) {
      const image = button.get('img').attributes('src')
      await button.trigger('click')

      const profile = wrapper.get('[data-testid="team-profile"]')
      const animation = profile.get('[data-testid="team-animation"]')
      expect(animation.attributes('src')).toBe(image.replace('/img/', '/img/animations/').replace(/\.png(?:\?.*)?$/, '.gif'))
      expect(animation.attributes('alt')).toBe('')
      const visuals = profile.get('.rating-visuals')
      expect(visuals.get('.rating-chart').exists()).toBe(true)
      expect(visuals.get('[data-testid="team-animation"]').element).toBe(animation.element)
    }
  })

  it('starts on the profile tab and updates all roster fields when switching teams', async () => {
    const wrapper = mount(App)
    const buttons = wrapper.findAll('.team-button')
    await buttons[0]!.trigger('click')
    const profile = wrapper.get('[data-testid="team-profile"]')
    const roster = profile.get('#profile-panel-plantilla')
    const rosterTab = profile.get('#profile-tab-plantilla')
    expect((roster.element as HTMLElement).style.display).toBe('none')
    expect(rosterTab.text()).toBe('Plantilla')
    expect(rosterTab.attributes('aria-selected')).toBe('false')
    const table = roster.get('table')
    expect(table.text()).toContain('Línea humano')
    expect(roster.text()).toContain('máximo 1 grandullón')
    expect(roster.text()).not.toContain('El máximo general de la plantilla es de 16 jugadores')
    expect(roster.text()).toContain('Leyenda: A = Agilidad · D = Triquiñuelas · G = General · M = Mutaciones · P = Pase · S = Fuerza')
    expect(roster.get('[role="region"]').attributes('tabindex')).toBe('0')
    for (const heading of ['Posición', 'Máx.', 'Coste (mo)', 'Atributos', 'Habilidades iniciales', 'Primaria', 'Secundaria']) {
      expect(table.text()).toContain(heading)
    }
    const attributeGroup = table.get('th[scope="colgroup"]')
    expect(attributeGroup.text()).toBe('Atributos')
    expect(attributeGroup.attributes('colspan')).toBe('5')
    expect(table.findAll('thead tr:nth-child(2) th').map((header) => header.text()))
      .toEqual(['MV', 'FU', 'AG', 'PS', 'AR'])
    expect(table.findAll('thead tr:nth-child(2) th').map((header) => header.attributes('aria-label')))
      .toEqual(['Movimiento', 'Fuerza', 'Agilidad', 'Pase', 'Armadura'])
    expect(table.attributes('aria-describedby')).toBe('roster-attributes-legend')
    expect(roster.text()).toContain('MV = Movimiento · FU = Fuerza · AG = Agilidad · PS = Pase · AR = Armadura')
    expect(table.find('tbody tr').text()).toContain('Línea humano')
    expect(table.find('tbody tr').text()).toContain('50.000')
    expect(table.find('tbody tr').findAll('td').slice(2, 7).map((cell) => cell.text()))
      .toEqual(['6', '3', '3+', '4+', '9+'])
    expect(table.find('tbody tr').text()).toContain('Ninguna')

    const scrollRegion = roster.get('.roster-table-scroll')
    expect(scrollRegion.attributes('role')).toBe('region')
    expect(scrollRegion.attributes('tabindex')).toBe('0')
    await rosterTab.trigger('click')
    expect((roster.element as HTMLElement).style.display).toBe('')
    const gnomesButton = buttons.find((button) => button.text().trim() === 'Gnomos')
    expect(gnomesButton).toBeDefined()
    await gnomesButton!.trigger('click')
    expect(profile.get('h2').text()).toBe('Gnomos')
    expect(profile.get('table').text()).toContain('Zorro del bosque')
    const foxRow = profile.get('table').findAll('tbody tr').find((row) => row.get('th').text() === 'Zorro del bosque')
    expect(foxRow?.findAll('td').slice(2, 7).map((cell) => cell.text()))
      .toEqual(['7', '2', '2+', '-', '6+'])
    expect(profile.get('table').text()).toContain('No resuelto')
    expect(profile.get('table').text()).not.toContain('Línea humano')
    expect(profile.text()).toContain(source.teams.find((team) => team.name === 'Gnomos')!.playStyle)
  })

  it('shows the recommended initial team tab with reroll and staff costs', async () => {
    const wrapper = mount(App)
    await wrapper.findAll('.team-button')[0]!.trigger('click')
    const profile = wrapper.get('[data-testid="team-profile"]')

    expect(profile.findAll('[role="tab"]').map((tab) => tab.text())).toEqual([
      'Ficha',
      'Plantilla',
      'Equipo inicial recomendado',
    ])
    const recommendationTab = profile.get('#profile-tab-recomendado')
    await recommendationTab.trigger('click')

    const panel = profile.get('#profile-panel-recomendado')
    expect(panel.attributes('role')).toBe('tabpanel')
    expect(panel.text()).toContain('Presupuesto inicial: 1.000.000 MO')
    expect(panel.text()).toContain('Segundas oportunidades')
    expect(panel.text()).toContain('Staff')
    expect(panel.text()).toContain('Total recomendado')
    for (const table of panel.findAll('table')) {
      expect(table.findAll('thead th').map((header) => header.text())).not.toContain('Precio unitario')
      expect(table.findAll('thead th').map((header) => header.text())).toContain('Subtotal')
    }
  })

  it('omits the reroll row when the recommended quantity is zero', async () => {
    const calculateRecommendation = getTeamRecommendation
    const recommendationSpy = vi.spyOn(teamRecommendationData, 'getTeamRecommendation')
    recommendationSpy.mockImplementation((team) => {
      const recommendation = calculateRecommendation(team)
      return {
        ...recommendation,
        rerolls: 0,
        rerollCost: 0,
        totalCost: recommendation.totalCost - recommendation.rerollCost,
        remainingBudget: recommendation.remainingBudget + recommendation.rerollCost,
      }
    })

    try {
      const wrapper = mount(App)
      await wrapper.findAll('.team-button')[0]!.trigger('click')
      const profile = wrapper.get('[data-testid="team-profile"]')
      await profile.get('#profile-tab-recomendado').trigger('click')

      const panel = profile.get('#profile-panel-recomendado')
      const rerollRows = panel.findAll('tbody tr')
        .filter((row) => row.text().includes('Segundas oportunidades (RR)'))
      expect(rerollRows).toHaveLength(0)
    } finally {
      recommendationSpy.mockRestore()
    }
  })

  it('shows a selected team profile with descriptions, labels, scale and notice', async () => {
    const wrapper = mount(App)
    expect(wrapper.find('[data-testid="team-profile"]').exists()).toBe(false)
    expect(wrapper.get('[role="status"]').attributes('aria-live')).toBe('polite')
    await wrapper.findAll('.team-button')[0]!.trigger('click')
    const profile = wrapper.find('[data-testid="team-profile"]')

    expect(profile.exists()).toBe(true)
    expect(profile.get('h2').text()).toContain(source.teams[0]!.name)
    expect(profile.attributes('aria-labelledby')).toBe(profile.get('h2').attributes('id'))
    expect(profile.get('svg').attributes('aria-hidden')).toBe('true')
    const content = profile.text()
    for (const { label } of attributes) expect(content).toContain(label)
    expect(content).toMatch(/fortalezas/i)
    expect(content).toMatch(/debilidades/i)
    expect(content).toMatch(/1[\s\S]*5/)
    expect(content).toMatch(/orientativ/i)
    expect(content).toMatch(/no (son |es )?(cifras |valores )?oficial/i)
    expect(content).toMatch(/facilidad de uso/i)
    expect(content).toMatch(/no (indica|mide|significa)[\s\S]*potencia/i)
  })

  it('renders all text ratings and SVG vertices from the same team values', async () => {
    const data: unknown = source
    expect(isCatalog(data)).toBe(true)
    if (!isCatalog(data)) return

    const wrapper = mount(App)
    const covered = new Map(attributes.map(({ key }) => [key, new Set<number>()]))
    for (const team of data.teams) {
      const button = wrapper.findAll('.team-button').find((item) => item.text().trim() === team.name)
      expect(button, team.name).toBeDefined()
      if (!button) return
      await button.trigger('click')
      const profile = wrapper.find('[data-testid="team-profile"]')
      expect(profile.exists(), team.name).toBe(true)
      if (!profile.exists()) return
      expect(profile.text()).toContain(team.name)
      expect(profile.text()).toContain(team.playStyle)
      team.strengths.forEach((value) => expect(profile.text()).toContain(value))
      team.weaknesses.forEach((value) => expect(profile.text()).toContain(value))
      const svg = profile.find('svg')
      expect(svg.exists(), team.name).toBe(true)
      if (!svg.exists()) return

      // The scale polygon establishes the 5-point boundary independently of pixel size.
      const scale = svg.find('[data-testid="rating-scale"]')
      const polygon = svg.find('[data-testid="rating-polygon"]')
      expect(scale.exists(), `${team.name}: scale`).toBe(true)
      expect(polygon.exists(), `${team.name}: polygon`).toBe(true)
      if (!scale.exists() || !polygon.exists()) return
      const boundary = points(scale.attributes('points'))
      const rendered = points(polygon.attributes('points'))
      const viewBox = (svg.attributes('viewBox') ?? '').trim().split(/\s+/).map(Number)
      expect(viewBox).toHaveLength(4)
      expect(boundary).toHaveLength(5)
      expect(rendered).toHaveLength(5)
      const centerX = viewBox[0]! + viewBox[2]! / 2
      const centerY = viewBox[1]! + viewBox[3]! / 2
      const radii = boundary.map(([x, y]) => Math.hypot(x! - centerX, y! - centerY))
      expect(new Set(boundary.map((point) => point.join(','))).size).toBe(5)
      expect(Math.min(...radii)).toBeGreaterThan(0)
      radii.forEach((radius) => expect(radius).toBeCloseTo(radii[0]!, 1))
      attributes.forEach(({ key, label }, index) => {
        const rating = team.ratings[key]
        covered.get(key)!.add(rating)
        expect(svg.text()).toContain(label)
        const textual = profile.find(`[data-testid="rating-${key}"]`)
        expect(textual.exists(), `${team.name}: ${label}`).toBe(true)
        expect(textual.text()).toContain(label)
        expect(textual.text()).toMatch(new RegExp(`\\b${rating}\\b`))
        expect(rendered[index]).toHaveLength(2)
        expect(boundary[index]).toHaveLength(2)
        expect(rendered[index]![0]).toBeCloseTo(centerX + (boundary[index]![0]! - centerX) * rating / 5, 1)
        expect(rendered[index]![1]).toBeCloseTo(centerY + (boundary[index]![1]! - centerY) * rating / 5, 1)
      })
    }
    attributes.forEach(({ key }) => {
      expect(covered.get(key)!.has(1), `${key}: minimum`).toBe(true)
      expect(covered.get(key)!.has(5), `${key}: maximum`).toBe(true)
    })
  })
})
