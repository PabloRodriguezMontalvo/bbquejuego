import positionCatalog from '../../doc/roster_positions_catalog.md?raw'
import rosterMetadata from '../../doc/rosters_blood_bowl_2025.md?raw'
import catalog from './teams.json'

export interface RosterPlayer {
  position: string
  maximum: string
  cost: string
  attributes: string
  initialSkills: string
  primary: string
  secondary: string
}

export interface Roster {
  sourceName: string
  players: RosterPlayer[]
  restrictions: string[]
}

export interface RosterData {
  maximum: string
  legend: string
  rosters: Record<string, Roster>
}

const sourceAliases: Readonly<Record<string, string>> = {
  'Horrores Nigrománticos': 'Horror Nigromántico',
}

function invalid(detail: string): never {
  throw new Error(`Invalid roster source: ${detail}`)
}

function plainText(value: string): string {
  return value.replace(/\*\*/g, '').replace(/\*/g, '')
}

function parseMetadata(source: string, teamNames: readonly string[]): {
  maximum: string
  legend: string
  rosters: Record<string, Pick<Roster, 'sourceName' | 'restrictions'>>
} {
  const lines = source.replace(/\r\n/g, '\n').split('\n')
  const maximumLine = lines.find((line) => line.startsWith('**Formato:**'))
  const legendLine = lines.find((line) => line.startsWith('**Leyenda:**'))
  const maximum = maximumLine?.match(/(El máximo general de la plantilla es de .+)$/)?.[1]
  if (!maximum || !legendLine) invalid('missing maximum or legend')
  const originalLegend = plainText(legendLine.slice('**Leyenda:**'.length).trim())
  const abbreviations = originalLegend.match(/^(.+?)\. El símbolo/)?.[1]
  if (!abbreviations) invalid('missing category abbreviations')
  const legend = abbreviations.replace(' (Devious)', '')

  const expected = new Set(teamNames)
  if (expected.size !== teamNames.length) invalid('duplicate catalog team')
  const rosters: Record<string, Pick<Roster, 'sourceName' | 'restrictions'>> = Object.create(null) as Record<string, Pick<Roster, 'sourceName' | 'restrictions'>>
  let current: Pick<Roster, 'sourceName' | 'restrictions'> | undefined
  let sectionCount = 0

  for (const line of lines) {
    if (line === '---' && current) break
    if (line.startsWith('## ')) {
      const heading = line.match(/^## (\d+)\. (.+)$/)
      if (!heading || Number(heading[1]) !== sectionCount + 1) invalid(`unexpected heading: ${line}`)
      const sourceName = heading[2]!
      const teamName = sourceAliases[sourceName] ?? sourceName
      if (!expected.has(teamName) || rosters[teamName]) invalid(`unexpected or duplicate team: ${sourceName}`)
      current = { sourceName, restrictions: [] }
      rosters[teamName] = current
      sectionCount++
    } else if (current) {
      const restriction = line.match(/^\*\*Restricción:\*\* (.+)$/)
      if (restriction) current.restrictions.push(restriction[1]!)
    }
  }
  const missing = teamNames.filter((name) => !rosters[name])
  if (missing.length) invalid(`missing teams: ${missing.join(', ')}`)
  if (sectionCount !== teamNames.length) invalid(`expected ${teamNames.length} metadata sections`)
  return { maximum, legend, rosters }
}

function parsePositionCatalog(source: string, teamNames: readonly string[]): Map<string, {
  sourceName: string
  players: RosterPlayer[]
}> {
  const expected = new Set(teamNames)
  if (expected.size !== teamNames.length) invalid('duplicate catalog team')
  const sections: { sourceName: string; players: RosterPlayer[] }[] = []
  let current: { sourceName: string; players: RosterPlayer[] } | undefined
  const category = /^(?:Ninguna|No resuelto|[ADGMPS](?:, [ADGMPS])*)$/
  const attributes = /^(?:\d+\+?|-)(?:\s*\/\s*(?:\d+\+?|-)){4}$/

  for (const line of source.replace(/\r\n/g, '\n').split('\n')) {
    if (line.startsWith('### ')) {
      current = { sourceName: line.slice(4), players: [] }
      sections.push(current)
      continue
    }
    if (!current || !line.startsWith('| ')) continue
    const cells = line.slice(1, -1).split('|').map((cell) => cell.trim())
    if (cells[0] === 'Posición' || cells.every((cell) => /^:?-{3,}:?$/.test(cell))) continue
    if (cells.length !== 7) invalid(`expected seven columns in ${current.sourceName}: ${line}`)
    const [position, maximum, cost, attributeValues, initialSkills, primary, secondary] =
      cells as [string, string, string, string, string, string, string]
    if (!position || !/^\d+$/.test(maximum) || !/^\d{1,3}(?:\.\d{3})*$/.test(cost) || !attributes.test(attributeValues) || !initialSkills) {
      invalid(`malformed position row in ${current.sourceName}: ${line}`)
    }
    if (!category.test(primary) || !category.test(secondary)) {
      invalid(`invalid skill access in ${current.sourceName}: ${line}`)
    }
    current.players.push({ position, maximum, cost, attributes: attributeValues, initialSkills, primary, secondary })
  }

  const rosters = new Map<string, { sourceName: string; players: RosterPlayer[] }>()
  let garrapatos: { sourceName: string; players: RosterPlayer[] } | undefined
  for (const section of sections) {
    if (section.players.length === 0) invalid(`empty team: ${section.sourceName}`)
    const teamName = sourceAliases[section.sourceName] ?? section.sourceName
    if (teamName === 'Garrapatos') {
      if (garrapatos) invalid(`duplicate team: ${section.sourceName}`)
      garrapatos = section
    } else if (!expected.has(teamName) || rosters.has(teamName)) {
      invalid(`unexpected or duplicate team: ${section.sourceName}`)
    } else {
      rosters.set(teamName, section)
    }
  }
  const missing = teamNames.filter((name) => !rosters.has(name))
  if (missing.length) invalid(`missing teams: ${missing.join(', ')}`)
  if (!garrapatos || garrapatos.players.length !== 6) invalid('expected six excluded Garrapatos positions')
  if (sections.length !== teamNames.length + 1) invalid(`expected ${teamNames.length + 1} position sections`)
  return rosters
}

export function parseRosters(metadataSource: string, positionSource: string, teamNames: readonly string[]): RosterData {
  const metadata = parseMetadata(metadataSource, teamNames)
  const positions = parsePositionCatalog(positionSource, teamNames)
  const rosters: Record<string, Roster> = Object.create(null) as Record<string, Roster>
  for (const teamName of teamNames) {
    const positionRoster = positions.get(teamName)!
    rosters[teamName] = {
      sourceName: positionRoster.sourceName,
      players: positionRoster.players,
      restrictions: metadata.rosters[teamName]!.restrictions,
    }
  }
  return { maximum: metadata.maximum, legend: metadata.legend, rosters }
}

export const rosterData = parseRosters(
  rosterMetadata,
  positionCatalog,
  catalog.teams.map((team) => team.name),
)

export function getRoster(teamName: string): Roster {
  return rosterData.rosters[teamName] ?? invalid(`missing team: ${teamName}`)
}
