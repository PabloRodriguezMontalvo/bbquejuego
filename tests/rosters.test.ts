import { describe, expect, it } from 'vitest'
import positionSource from '../doc/roster_positions_catalog.md?raw'
import metadataSource from '../doc/rosters_blood_bowl_2025.md?raw'
import catalog from '../src/data/teams.json'
import { getRoster, parseRosters, rosterData } from '../src/data/rosters'

describe('roster source', () => {
  it('maps all 32 catalog teams to exact rows from the position catalog', () => {
    const sections = [...positionSource.matchAll(/^### (.+)\r?\n([\s\S]*?)(?=^### |(?![\s\S]))/gm)]
    expect(sections).toHaveLength(32)
    let rows = 0
    for (const section of sections) {
      const sourceName = section[1]!
      const sourceRows = section[2]!.split(/\r?\n/)
        .filter((line) => line.startsWith('| ') && !line.startsWith('|---'))
        .filter((line) => !line.startsWith('| Posición |'))
      sourceRows.forEach((line) => {
        const cells = line.split('|').slice(1, -1).map((cell) => cell.trim())
        expect(cells, line).toHaveLength(7)
        const attributeValues = cells[3]!.split(/\s*\/\s*/)
        expect(attributeValues, line).toHaveLength(5)
        expect(attributeValues.every((value) => /^(?:\d+\+?|-)$/.test(value)), line).toBe(true)
      })
      if (sourceName === 'Garrapatos') {
        expect(sourceRows).toHaveLength(6)
        expect(sourceRows.some((line) => line.split('|')[6]?.trim() === 'Ninguna')).toBe(true)
      }

      const teamName = sourceName === 'Horrores Nigrománticos' ? 'Horror Nigromántico' : sourceName
      expect(catalog.teams.some((team) => team.name === teamName)).toBe(true)
      const roster = getRoster(teamName)
      expect(roster.sourceName).toBe(sourceName)
      expect(roster.players).toHaveLength(sourceRows.length)
      sourceRows.forEach((line, index) => {
        const cells = line.split('|').slice(1, -1).map((cell) => cell.trim())
        expect(cells, line).toHaveLength(7)
        expect(roster.players[index]).toEqual({
          position: cells[0],
          maximum: cells[1],
          cost: cells[2],
          attributes: cells[3],
          initialSkills: cells[4],
          primary: cells[5],
          secondary: cells[6],
        })
      })
      rows += sourceRows.length
    }
    expect(rows).toBe(169)
    expect(Object.keys(rosterData.rosters)).toHaveLength(32)
    expect(Object.values(rosterData.rosters).reduce((count, roster) => count + roster.players.length, 0)).toBe(169)
    expect(getRoster('Garrapatos').players.map((player) => player.position)).toEqual([
      'Línea goblin nocturno', 'Pastor de garrapatos', 'Jinete de garrapato',
      'Domador de garrapatos', 'Garrapato cavernícola', 'Troll entrenado',
    ])
    expect(getRoster('Garrapatos').restrictions).toEqual([])
    expect(Object.values(rosterData.rosters).flatMap((roster) => roster.restrictions)).toEqual([
      'máximo 1 grandullón entre ogro y hombre árbol.',
      'máximo 1 grandullón entre troll, ogro y minotauro.',
      'máximo 1 grandullón entre troll y ogro rata.',
      'máximo 3 grandullones entre troll, ogro, minotauro y ogro rata.',
    ])
    expect(getRoster('Gnomos').players.find((player) => player.position === 'Zorro del bosque')).toMatchObject({
      attributes: '7 / 2 / 2+ / - / 6+',
      primary: 'No resuelto',
      secondary: 'No resuelto',
    })
    expect(getRoster('Nórdicos').players.find((player) => player.position === 'Jabalí cervecero')).toMatchObject({
      primary: 'No resuelto',
      secondary: 'No resuelto',
    })
    expect(getRoster('Enanos').players.find((player) => player.position === 'Apisonadora de la muerte')?.attributes)
      .toBe('5 / 7 / 5+ / - / 11+')
    expect(Object.values(rosterData.rosters).flatMap((roster) => roster.players).some((player) => player.attributes.includes(' - ')))
      .toBe(true)
    expect(getRoster('Vampiros').players.find((player) => player.position === 'Blitzer vampiro')).toMatchObject({
      primary: 'No resuelto',
      secondary: 'No resuelto',
    })
    expect(getRoster('Horror Nigromántico').sourceName).toBe('Horrores Nigrománticos')
    expect(rosterData.maximum).toContain('16 jugadores')
    expect(rosterData.legend).toBe('A = Agilidad · D = Triquiñuelas · G = General · M = Mutaciones · P = Pase · S = Fuerza')
  })

  it('fails clearly for malformed rows, sections and missing or unexpected teams', () => {
    const names = catalog.teams.map((team) => team.name)
    expect(() => parseRosters(metadataSource, positionSource.replace('| Línea humana | 16 |', '| Línea humana | xx |'), names)).toThrow(/roster/i)
    expect(() => parseRosters(metadataSource, positionSource.replace('6 / 3 / 3+ / 4+ / 9+', '6 / 3 / 3+ / 4+'), names)).toThrow(/roster/i)
    expect(() => parseRosters(metadataSource, positionSource.replace('50.000 | 6 / 3 / 3+ / 4+ / 9+', '50.000 |  | 9+'), names)).toThrow(/roster/i)
    expect(() => parseRosters(metadataSource, positionSource.replace('### Altos Elfos', '### Equipo desconocido'), names)).toThrow(/roster/i)
    expect(() => parseRosters(metadataSource, positionSource.replace('### Altos Elfos', '### Alianza del Viejo Mundo'), names)).toThrow(/roster/i)
    expect(() => parseRosters(metadataSource, positionSource.replace(/### Vampiros[\s\S]*?(?=^### Garrapatos)/m, ''), names)).toThrow(/missing teams.*Vampiros/i)
    expect(() => parseRosters(metadataSource, positionSource.replace(/### Garrapatos[\s\S]*$/, ''), names)).toThrow(/missing teams.*Garrapatos/i)
    expect(() => parseRosters(metadataSource.replace(/## 32\. Garrapatos[\s\S]*?(?=^---)/m, ''), positionSource, names)).toThrow(/missing teams.*Garrapatos/i)
    expect(() => parseRosters(metadataSource, positionSource.replace('### Vampiros', '### Garrapatos'), names)).toThrow(/duplicate team.*Garrapatos/i)
    expect(() => parseRosters(metadataSource, positionSource, names.slice(1))).toThrow(/roster/i)
    expect(() => getRoster('Equipo desconocido')).toThrow(/roster/i)
  })
})
