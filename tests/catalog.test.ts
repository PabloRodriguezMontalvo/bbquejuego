import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import App from '../src/App.vue'
import TeamCatalog from '../src/components/TeamCatalog.vue'
import catalog from '../src/data/teams.json'
import corporateLogo from '../src/img/Logo Horizontal Blanco.svg'
import { isCatalog, isCatalogSummary } from '../src/types/catalog'

describe('team discovery', () => {
  it('displays the corporate logo without replacing the app heading', () => {
    const wrapper = mount(App)
    const logo = wrapper.get('main > header img')

    expect(logo.attributes('src')).toBe(corporateLogo)
    expect(logo.attributes('alt')).toBe('Placa Esquiva')
    expect(wrapper.get('h1').text()).toBe('BBQueJuego')
    const branding = wrapper.get('main > header .branding')
    expect(branding.get('img').element).toBe(logo.element)
    expect(branding.get('h1').text()).toBe('BBQueJuego')
    expect(branding.element.firstElementChild).toBe(branding.get('h1').element)
    expect(branding.find('.branding-separator').exists()).toBe(false)
  })

  it('rejects duplicate identities and missing catalog metadata', () => {
    expect(isCatalogSummary(catalog)).toBe(true)
    expect(isCatalogSummary({ ...catalog, sourceSet: ' ' })).toBe(false)
    expect(isCatalogSummary({ ...catalog, teams: catalog.teams.slice(0, -1) })).toBe(false)
    expect(isCatalogSummary({ ...catalog, teams: [...catalog.teams.slice(0, -1), catalog.teams[0]] })).toBe(false)
  })

  describe('complete catalog integrity', () => {
    it('rejects ratings outside the scale', () => {
      expect(isCatalog(catalog)).toBe(true)
      if (!isCatalog(catalog)) return
      const team = catalog.teams[0]!
      expect(isCatalog({ ...catalog, teams: [{ ...team, ratings: { ...team.ratings, agility: 6 } }, ...catalog.teams.slice(1)] })).toBe(false)
    })
  })

  it('exposes native selectable controls and emits the chosen stable identity', async () => {
    const wrapper = mount(TeamCatalog, {
      props: { teams: catalog.teams, selectedId: null },
    })
    const button = wrapper.get('button')

    expect(button.attributes('type')).toBe('button')
    expect(button.attributes('aria-pressed')).toBe('false')
    await button.trigger('click')
    expect(wrapper.emitted('select')).toEqual([[catalog.teams[0]?.id]])
    await wrapper.setProps({ selectedId: catalog.teams[0]?.id })
    expect(button.attributes('aria-pressed')).toBe('true')
  })

  it('shows the corresponding decorative image on every team button', () => {
    const wrapper = mount(TeamCatalog, {
      props: { teams: catalog.teams, selectedId: null },
    })
    const filenames: Record<string, string> = {
      'alianza-del-viejo-mundo': 'alianza-viejo-mundo',
      'elegidos-del-caos': 'elegidos-caos',
      'enanos-del-caos': 'enanos-caos',
      'habitantes-del-inframundo': 'habitantes-inframundo',
      'no-muertos': 'no-muertos-errantes',
      'renegados-del-caos': 'renegados-caos',
      'reyes-funerarios-de-khemri': 'reyes-funerarios-khemri',
    }
    const buttons = wrapper.findAll('button')

    expect(buttons).toHaveLength(catalog.teams.length)
    for (const [index, team] of catalog.teams.entries()) {
      const image = buttons[index]!.get('img')
      expect(image.attributes('alt')).toBe('')
      expect(image.attributes('src')).toContain(`/${filenames[team.id] ?? team.id}.png`)
    }
  })

  it('shows every catalog team name exactly once', () => {
    const wrapper = mount(App)
    const names = wrapper.findAll('.team-button').map((button) => button.text().trim())
    const catalogNames = catalog.teams.map(({ name }) => name)

    expect(names).toHaveLength(catalogNames.length)
    expect(new Set(names).size).toBe(catalogNames.length)
    expect([...names].sort()).toEqual([...catalogNames].sort())
  })

  it('starts without a selection and invites the visitor to choose', () => {
    const wrapper = mount(App)
    const buttons = wrapper.findAll('.team-button')

    expect(buttons).toHaveLength(32)
    expect(buttons.every((button) => button.attributes('aria-pressed') === 'false')).toBe(true)
    expect(wrapper.get('[role="status"]').text()).toMatch(/elige un equipo/i)
  })

  it('identifies each selected team and clears the previous selection', async () => {
    const wrapper = mount(App)
    const buttons = wrapper.findAll('.team-button')

    expect(buttons).toHaveLength(32)
    for (const button of buttons) {
      await button.trigger('click')
      expect(button.attributes('aria-pressed')).toBe('true')
      expect(wrapper.findAll('.team-button[aria-pressed="true"]')).toHaveLength(1)
      expect(wrapper.get('[role="status"]').text()).toContain(button.text().trim())
    }
  })
})
