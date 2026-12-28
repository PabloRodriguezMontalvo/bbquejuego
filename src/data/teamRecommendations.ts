import { getRoster } from './rosters'
import type { Team } from '../types/catalog'

const initialBudget = 1_000_000

const rerollCosts: Readonly<Record<string, number>> = {
  'alianza-del-viejo-mundo': 70_000,
  'altos-elfos': 50_000,
  amazonas: 60_000,
  bretonianos: 60_000,
  'elegidos-del-caos': 50_000,
  'elfos-oscuros': 50_000,
  'elfos-silvanos': 50_000,
  enanos: 60_000,
  'enanos-del-caos': 70_000,
  garrapatos: 70_000,
  gnomos: 50_000,
  goblins: 60_000,
  halflings: 60_000,
  'habitantes-del-inframundo': 70_000,
  'hombres-lagarto': 70_000,
  'horror-nigromantico': 70_000,
  humanos: 50_000,
  khorne: 60_000,
  'nobleza-imperial': 60_000,
  'no-muertos': 70_000,
  nordicos: 60_000,
  nurgle: 60_000,
  ogros: 70_000,
  orcos: 60_000,
  'orcos-negros': 60_000,
  'renegados-del-caos': 70_000,
  'reyes-funerarios-de-khemri': 60_000,
  skaven: 50_000,
  slann: 50_000,
  snotlings: 70_000,
  'union-elfica': 50_000,
  vampiros: 60_000,
}

const staffCosts = {
  apothecary: 50_000,
  assistantCoach: 10_000,
  cheerleader: 10_000,
  dedicatedFan: 5_000,
} as const

const teamsWithoutApothecary = new Set([
  'horror-nigromantico',
  'no-muertos',
  'nurgle',
  'reyes-funerarios-de-khemri',
])

const sharedPositionLimits: Readonly<Record<string, { positions: readonly string[]; maximum: number }>> = {
  'alianza-del-viejo-mundo': { positions: ['Ogro', 'Hombre árbol del bosque de Altern'], maximum: 1 },
  'elegidos-del-caos': { positions: ['Troll', 'Ogro', 'Minotauro'], maximum: 1 },
  'habitantes-del-inframundo': { positions: ['Troll', 'Ogro rata'], maximum: 1 },
  'renegados-del-caos': { positions: ['Troll', 'Ogro', 'Minotauro', 'Ogro rata'], maximum: 3 },
}

interface RecommendationSelection {
  players: { position: string; count: number }[]
  rerolls: number
  apothecary: boolean
  assistantCoaches: number
  cheerleaders: number
  dedicatedFans: number
}

const recommendations: Readonly<Record<string, RecommendationSelection>> = {
  'alianza-del-viejo-mundo': {
    players: [
      { position: 'Línea humano', count: 7 },
      { position: 'Aspirante halfling', count: 1 },
      { position: 'Receptor humano', count: 1 },
      { position: 'Lanzador humano', count: 1 },
      { position: 'Línea enana', count: 1 },
      { position: 'Blitzer humano', count: 1 },
      { position: 'Blitzer enano', count: 1 },
    ],
    rerolls: 2,
    apothecary: true,
    assistantCoaches: 0,
    cheerleaders: 0,
    dedicatedFans: 0,
  },
  'altos-elfos': {
    players: [
      { position: 'Línea de alto elfo', count: 7 },
      { position: 'Guerrero Fénix (lanzador)', count: 2 },
      { position: 'Príncipe Dragón (blitzer)', count: 2 },
    ],
    rerolls: 2,
    apothecary: false,
    assistantCoaches: 2,
    cheerleaders: 0,
    dedicatedFans: 3,
  },
  amazonas: {
    players: [
      { position: 'Guerrera Águila (línea)', count: 5 },
      { position: 'Guerrera Pitón (lanzadora)', count: 2 },
      { position: 'Guerrera Piraña (blitzer)', count: 2 },
      { position: 'Guerrera Jaguar (defensora)', count: 2 },
    ],
    rerolls: 2,
    apothecary: true,
    assistantCoaches: 0,
    cheerleaders: 0,
    dedicatedFans: 2,
  },
  bretonianos: {
    players: [
      { position: 'Escudero bretoniano (línea)', count: 5 },
      { position: 'Caballero receptor', count: 2 },
      { position: 'Caballero lanzador', count: 2 },
      { position: 'Caballero del Grial (blitzer)', count: 2 },
    ],
    rerolls: 2,
    apothecary: true,
    assistantCoaches: 2,
    cheerleaders: 0,
    dedicatedFans: 3,
  },
  'elegidos-del-caos': {
    players: [
      { position: 'Hombre bestia (línea)', count: 7 },
      { position: 'Elegido del Caos (defensor)', count: 4 },
    ],
    rerolls: 3,
    apothecary: true,
    assistantCoaches: 0,
    cheerleaders: 0,
    dedicatedFans: 0,
  },
  'elfos-oscuros': {
    players: [
      { position: 'Línea de elfo oscuro', count: 5 },
      { position: 'Corredor elfo oscuro', count: 2 },
      { position: 'Elfa bruja', count: 2 },
      { position: 'Blitzer elfo oscuro', count: 2 },
    ],
    rerolls: 1,
    apothecary: false,
    assistantCoaches: 2,
    cheerleaders: 0,
    dedicatedFans: 3,
  },
  'elfos-silvanos': {
    players: [
      { position: 'Línea de elfo silvano', count: 6 },
      { position: 'Lanzador elfo silvano', count: 1 },
      { position: 'Receptor elfo silvano', count: 2 },
      { position: 'Bailarín guerrero', count: 2 },
    ],
    rerolls: 1,
    apothecary: false,
    assistantCoaches: 2,
    cheerleaders: 0,
    dedicatedFans: 3,
  },
  enanos: {
    players: [
      { position: 'Línea enana', count: 6 },
      { position: 'Corredor enano', count: 1 },
      { position: 'Blitzer enano', count: 2 },
      { position: 'Matatroll', count: 2 },
    ],
    rerolls: 1,
    apothecary: true,
    assistantCoaches: 0,
    cheerleaders: 0,
    dedicatedFans: 0,
  },
  'enanos-del-caos': {
    players: [
      { position: 'Línea hobgoblin', count: 6 },
      { position: 'Defensor enano del Caos', count: 4 },
      { position: 'Centauro toro', count: 2 },
    ],
    rerolls: 2,
    apothecary: true,
    assistantCoaches: 1,
    cheerleaders: 0,
    dedicatedFans: 3,
  },
  garrapatos: {
    players: [
      { position: 'Línea goblin nocturno', count: 4 },
      { position: 'Pastor de garrapatos', count: 2 },
      { position: 'Jinete de garrapato', count: 2 },
      { position: 'Domador de garrapatos', count: 2 },
      { position: 'Garrapato cavernícola', count: 1 },
      { position: 'Troll entrenado', count: 1 },
    ],
    rerolls: 2,
    apothecary: true,
    assistantCoaches: 0,
    cheerleaders: 0,
    dedicatedFans: 3,
  },
  gnomos: {
    players: [
      { position: 'Línea gnomo', count: 9 },
      { position: 'Zorro del bosque', count: 2 },
      { position: 'Domador de bestias gnomo', count: 2 },
      { position: 'Hombre árbol del bosque de Altern', count: 2 },
    ],
    rerolls: 2,
    apothecary: true,
    assistantCoaches: 2,
    cheerleaders: 0,
    dedicatedFans: 3,
  },
  goblins: {
    players: [
      { position: 'Línea goblin', count: 10 },
      { position: 'Troll entrenado', count: 2 },
      { position: 'Goblin fanático (bola con cadena)', count: 1 },
      { position: 'Goblin bombardero', count: 1 },
    ],
    rerolls: 3,
    apothecary: true,
    assistantCoaches: 1,
    cheerleaders: 0,
    dedicatedFans: 2,
  },
  halflings: {
    players: [
      { position: 'Aspirante halfling (línea)', count: 10 },
      { position: 'Halfling corpulento (defensor)', count: 2 },
      { position: 'Receptor halfling', count: 2 },
      { position: 'Hombre árbol del bosque de Altern', count: 2 },
    ],
    rerolls: 3,
    apothecary: true,
    assistantCoaches: 0,
    cheerleaders: 0,
    dedicatedFans: 3,
  },
  'habitantes-del-inframundo': {
    players: [
      { position: 'Línea goblin', count: 6 },
      { position: 'Rata de clan skaven', count: 3 },
      { position: 'Lanzador skaven', count: 1 },
      { position: 'Corredor de alcantarilla skaven', count: 1 },
      { position: 'Blitzer skaven', count: 1 },
      { position: 'Troll', count: 1 },
    ],
    rerolls: 2,
    apothecary: true,
    assistantCoaches: 3,
    cheerleaders: 0,
    dedicatedFans: 3,
  },
  'hombres-lagarto': {
    players: [
      { position: 'Defensor saurio', count: 6 },
      { position: 'Línea eslizón', count: 5 },
    ],
    rerolls: 2,
    apothecary: false,
    assistantCoaches: 0,
    cheerleaders: 0,
    dedicatedFans: 0,
  },
  'horror-nigromantico': {
    players: [
      { position: 'Línea zombi', count: 4 },
      { position: 'Hombre lobo', count: 1 },
      { position: 'Gólem de carne', count: 2 },
      { position: 'Corredor necrófago', count: 2 },
      { position: 'Espectro', count: 2 },
    ],
    rerolls: 2,
    apothecary: false,
    assistantCoaches: 0,
    cheerleaders: 0,
    dedicatedFans: 0,
  },
  humanos: {
    players: [
      { position: 'Línea humana', count: 4 },
      { position: 'Blitzer humano', count: 2 },
      { position: 'Ogro', count: 1 },
      { position: 'Lanzador humano', count: 2 },
      { position: 'Receptor humano', count: 2 },
    ],
    rerolls: 2,
    apothecary: true,
    assistantCoaches: 2,
    cheerleaders: 0,
    dedicatedFans: 3,
  },
  khorne: {
    players: [
      { position: 'Merodeador nacido de la sangre (línea)', count: 5 },
      { position: 'Khorngor (corredor)', count: 2 },
      { position: 'Buscador de sangre (defensor)', count: 4 },
    ],
    rerolls: 2,
    apothecary: true,
    assistantCoaches: 0,
    cheerleaders: 0,
    dedicatedFans: 3,
  },
  'nobleza-imperial': {
    players: [
      { position: 'Sirviente imperial (línea)', count: 3 },
      { position: 'Lanzador imperial', count: 2 },
      { position: 'Guardaespaldas', count: 4 },
      { position: 'Blitzer noble', count: 2 },
    ],
    rerolls: 2,
    apothecary: true,
    assistantCoaches: 2,
    cheerleaders: 0,
    dedicatedFans: 0,
  },
  'no-muertos': {
    players: [
      { position: 'Línea zombi', count: 6 },
      { position: 'Corredor necrófago', count: 2 },
      { position: 'Blitzer tumulario', count: 2 },
      { position: 'Momia', count: 2 },
    ],
    rerolls: 2,
    apothecary: false,
    assistantCoaches: 1,
    cheerleaders: 0,
    dedicatedFans: 3,
  },
  nordicos: {
    players: [
      { position: 'Saqueador nórdico (línea)', count: 4 },
      { position: 'Ulfwerener', count: 2 },
      { position: 'Berserker nórdico (blitzer)', count: 2 },
      { position: 'Valquiria', count: 2 },
      { position: 'Jabalí cervecero', count: 1 },
    ],
    rerolls: 2,
    apothecary: true,
    assistantCoaches: 1,
    cheerleaders: 0,
    dedicatedFans: 3,
  },
  nurgle: {
    players: [
      { position: 'Putrefacto (línea)', count: 7 },
      { position: 'Pestigor (corredor)', count: 2 },
      { position: 'Hinchado (defensor)', count: 4 },
    ],
    rerolls: 2,
    apothecary: false,
    assistantCoaches: 0,
    cheerleaders: 0,
    dedicatedFans: 0,
  },
  ogros: {
    players: [
      { position: 'Línea gnoblar', count: 6 },
      { position: 'Ogro defensor', count: 5 },
    ],
    rerolls: 2,
    apothecary: true,
    assistantCoaches: 0,
    cheerleaders: 0,
    dedicatedFans: 3,
  },
  orcos: {
    players: [
      { position: 'Línea orca', count: 6 },
      { position: 'Blitzer orco', count: 2 },
      { position: 'Orco grandote (defensor)', count: 2 },
      { position: 'Lanzador orco', count: 1 },
      { position: 'Troll', count: 1 },
    ],
    rerolls: 2,
    apothecary: false,
    assistantCoaches: 0,
    cheerleaders: 0,
    dedicatedFans: 0,
  },
  'orcos-negros': {
    players: [
      { position: 'Goblin matón (línea)', count: 6 },
      { position: 'Orco negro (defensor)', count: 5 },
      { position: 'Troll entrenado', count: 1 },
    ],
    rerolls: 2,
    apothecary: false,
    assistantCoaches: 3,
    cheerleaders: 0,
    dedicatedFans: 3,
  },
  'renegados-del-caos': {
    players: [
      { position: 'Renegado humano (línea)', count: 4 },
      { position: 'Renegado goblin', count: 1 },
      { position: 'Renegado skaven', count: 1 },
      { position: 'Renegado elfo oscuro', count: 1 },
      { position: 'Lanzador humano renegado', count: 1 },
      { position: 'Troll', count: 1 },
      { position: 'Ogro', count: 1 },
      { position: 'Minotauro', count: 1 },
    ],
    rerolls: 2,
    apothecary: false,
    assistantCoaches: 1,
    cheerleaders: 0,
    dedicatedFans: 3,
  },
  'reyes-funerarios-de-khemri': {
    players: [
      { position: 'Línea esqueleto', count: 3 },
      { position: 'Lanzador de los Reyes Funerarios', count: 2 },
      { position: 'Blitzer de los Reyes Funerarios', count: 2 },
      { position: 'Guardián de la tumba', count: 4 },
    ],
    rerolls: 2,
    apothecary: false,
    assistantCoaches: 0,
    cheerleaders: 0,
    dedicatedFans: 0,
  },
  skaven: {
    players: [
      { position: 'Rata de clan skaven (línea)', count: 6 },
      { position: 'Blitzer skaven', count: 2 },
      { position: 'Corredor de alcantarilla', count: 2 },
      { position: 'Lanzador skaven', count: 2 },
    ],
    rerolls: 2,
    apothecary: true,
    assistantCoaches: 2,
    cheerleaders: 0,
    dedicatedFans: 3,
  },
  slann: {
    players: [
      { position: 'Línea slann', count: 6 },
      { position: 'Receptor slann', count: 2 },
      { position: 'Blitzer slann', count: 2 },
      { position: 'Kroxigor', count: 1 },
    ],
    rerolls: 2,
    apothecary: false,
    assistantCoaches: 2,
    cheerleaders: 0,
    dedicatedFans: 3,
  },
  snotlings: {
    players: [
      { position: 'Línea snotling', count: 10 },
      { position: 'Saltarín snotling', count: 2 },
      { position: 'Carromato de bombeo', count: 2 },
      { position: 'Troll entrenado', count: 2 },
    ],
    rerolls: 4,
    apothecary: true,
    assistantCoaches: 2,
    cheerleaders: 1,
    dedicatedFans: 3,
  },
  'union-elfica': {
    players: [
      { position: 'Línea elfa', count: 5 },
      { position: 'Lanzador elfo', count: 2 },
      { position: 'Receptor elfo', count: 2 },
      { position: 'Blitzer elfo', count: 2 },
    ],
    rerolls: 1,
    apothecary: false,
    assistantCoaches: 3,
    cheerleaders: 0,
    dedicatedFans: 3,
  },
  vampiros: {
    players: [
      { position: 'Siervo humano (línea)', count: 5 },
      { position: 'Corredor vampiro', count: 2 },
      { position: 'Lanzador vampiro', count: 2 },
      { position: 'Blitzer vampiro', count: 2 },
    ],
    rerolls: 2,
    apothecary: false,
    assistantCoaches: 4,
    cheerleaders: 0,
    dedicatedFans: 0,
  },
}

export interface RecommendedPlayerCost {
  position: string
  count: number
  unitCost: number
  totalCost: number
}

export interface RecommendedStaffCost {
  label: string
  count: number
  unitCost: number
  totalCost: number
}

export interface TeamRecommendation {
  players: RecommendedPlayerCost[]
  playerCount: number
  playerCost: number
  rerolls: number
  rerollUnitCost: number
  rerollCost: number
  staff: RecommendedStaffCost[]
  staffCost: number
  totalCost: number
  remainingBudget: number
}

function costValue(value: string): number {
  const cost = Number(value.replace(/\./g, ''))
  if (!Number.isSafeInteger(cost) || cost < 0) throw new Error(`Invalid roster cost: ${value}`)
  return cost
}

function isLineman(position: string): boolean {
  return position.toLowerCase().includes('línea')
}

export function getTeamRecommendation(team: Team): TeamRecommendation {
  const selection = recommendations[team.id]
  const rerollUnitCost = rerollCosts[team.id]
  if (!selection || rerollUnitCost === undefined) {
    throw new Error(`Missing initial team recommendation: ${team.id}`)
  }
  const rerollPrice = rerollUnitCost

  const roster = getRoster(team.name)
  const players = selection.players.map(({ position, count }): RecommendedPlayerCost => {
    const rosterPlayer = roster.players.find((player) => player.position === position)
    if (!rosterPlayer) throw new Error(`Unknown recommended position for ${team.name}: ${position}`)
    if (!Number.isInteger(count) || count < 1 || count > Number(rosterPlayer.maximum)) {
      throw new Error(`Invalid recommended quantity for ${team.name}: ${position}`)
    }
    const unitCost = costValue(rosterPlayer.cost)
    return { position, count, unitCost, totalCost: unitCost * count }
  })
  const apothecaryAvailable = !teamsWithoutApothecary.has(team.id)
  if (selection.apothecary && !apothecaryAvailable) {
    throw new Error(`Apothecary is not available for ${team.name}`)
  }
  if (selection.rerolls < 0 || selection.rerolls > 8 || !Number.isInteger(selection.rerolls)
    || selection.assistantCoaches < 0 || selection.assistantCoaches > 6 || !Number.isInteger(selection.assistantCoaches)
    || selection.cheerleaders < 0 || selection.cheerleaders > 6 || !Number.isInteger(selection.cheerleaders)
    || selection.dedicatedFans < 0 || selection.dedicatedFans > 3 || !Number.isInteger(selection.dedicatedFans)) {
    throw new Error(`Invalid recommended staff or rerolls for ${team.name}`)
  }

  const rosterPlayers = new Map(roster.players.map((player) => [player.position, player]))
  const playerCounts = new Map(players.map(({ position, count }) => [position, count] as const))
  const preferredPositions = new Map(selection.players.map(({ position }, index) => [position, index] as const))
  const purchaseCandidates = [...roster.players].sort((left, right) => {
    const linePriority = Number(isLineman(left.position)) - Number(isLineman(right.position))
    if (linePriority !== 0) return linePriority
    const leftPreference = preferredPositions.get(left.position) ?? Number.POSITIVE_INFINITY
    const rightPreference = preferredPositions.get(right.position) ?? Number.POSITIVE_INFINITY
    return leftPreference - rightPreference || costValue(left.cost) - costValue(right.cost)
  })

  let playerCount = players.reduce((total, player) => total + player.count, 0)
  let playerCost = players.reduce((total, player) => total + player.totalCost, 0)
  let rerolls = Math.min(selection.rerolls, 2)
  let totalCost = playerCost + rerolls * rerollUnitCost
    + (selection.apothecary ? staffCosts.apothecary : 0)
  if (playerCount < 11 || playerCount > 16) {
    throw new Error(`Invalid recommended roster size for ${team.name}: ${playerCount}`)
  }
  if (totalCost > initialBudget) {
    throw new Error(`Recommended team exceeds the initial budget for ${team.name}: ${totalCost}`)
  }

  function addReroll(): boolean {
    if (totalCost + rerollPrice <= initialBudget) {
      rerolls++
      totalCost += rerollPrice
      return true
    }

    const updatedCounts = new Map(playerCounts)
    let updatedCost = totalCost
    while (updatedCost + rerollPrice > initialBudget) {
      const trades = roster.players.flatMap((line) => {
        if (!isLineman(line.position) || (updatedCounts.get(line.position) ?? 0) >= Number(line.maximum)) return []
        return [...updatedCounts.entries()].flatMap(([position, count]) => {
          const positional = rosterPlayers.get(position)
          if (count === 0 || isLineman(position) || !positional) return []
          const difference = costValue(line.cost) - costValue(positional.cost)
          return difference < 0 ? [{ line, position, difference }] : []
        })
      }).sort((left, right) => left.difference - right.difference)
      const trade = trades[0]
      if (!trade) return false

      const positionalCount = updatedCounts.get(trade.position)!
      if (positionalCount === 1) updatedCounts.delete(trade.position)
      else updatedCounts.set(trade.position, positionalCount - 1)
      updatedCounts.set(trade.line.position, (updatedCounts.get(trade.line.position) ?? 0) + 1)
      updatedCost += trade.difference
    }

    playerCounts.clear()
    for (const [position, count] of updatedCounts) playerCounts.set(position, count)
    playerCost += updatedCost - totalCost
    rerolls++
    totalCost = updatedCost + rerollPrice
    return true
  }

  function canAddPosition(position: string, maximum: string): boolean {
    if ((playerCounts.get(position) ?? 0) >= Number(maximum)) return false
    const sharedLimit = sharedPositionLimits[team.id]
    return !sharedLimit || !sharedLimit.positions.includes(position)
      || sharedLimit.positions.reduce((total, name) => total + (playerCounts.get(name) ?? 0), 0)
        < sharedLimit.maximum
  }

  function addPlayer(positionalOnly = false): boolean {
    if (playerCount >= 16) return false
    const player = purchaseCandidates.find((candidate) =>
      (!positionalOnly || !isLineman(candidate.position))
        && canAddPosition(candidate.position, candidate.maximum)
        && totalCost + costValue(candidate.cost) <= initialBudget)
    if (!player) return false

    playerCounts.set(player.position, (playerCounts.get(player.position) ?? 0) + 1)
    playerCount++
    playerCost += costValue(player.cost)
    totalCost += costValue(player.cost)
    return true
  }

  function upgradeLineman(): boolean {
    for (const positional of purchaseCandidates) {
      if (isLineman(positional.position) || !canAddPosition(positional.position, positional.maximum)) continue
      const line = roster.players.find((player) =>
        isLineman(player.position) && (playerCounts.get(player.position) ?? 0) > 0
          && totalCost + costValue(positional.cost) - costValue(player.cost) <= initialBudget)
      if (!line) continue

      const lineCount = playerCounts.get(line.position)!
      if (lineCount === 1) playerCounts.delete(line.position)
      else playerCounts.set(line.position, lineCount - 1)
      playerCounts.set(positional.position, (playerCounts.get(positional.position) ?? 0) + 1)
      const difference = costValue(positional.cost) - costValue(line.cost)
      playerCost += difference
      totalCost += difference
      return true
    }
    return false
  }

  while (rerolls < 2 && addReroll()) {}
  while (upgradeLineman() || addPlayer(true)) {}
  while (rerolls < 8 && totalCost + rerollPrice <= initialBudget) {
    rerolls++
    totalCost += rerollPrice
  }
  while (addPlayer()) {}

  const recommendedPlayers: RecommendedPlayerCost[] = [...playerCounts.entries()].map(([position, count]) => {
    const rosterPlayer = rosterPlayers.get(position)
    if (!rosterPlayer) throw new Error(`Unknown recommended position for ${team.name}: ${position}`)
    const unitCost = costValue(rosterPlayer.cost)
    return { position, count, unitCost, totalCost: unitCost * count }
  })
  const rerollCost = rerolls * rerollPrice
  const staff: RecommendedStaffCost[] = []
  if (selection.apothecary) {
    staff.push({
      label: 'Apotecario',
      count: 1,
      unitCost: staffCosts.apothecary,
      totalCost: staffCosts.apothecary,
    })
  }
  const optionalStaff = [
    { label: 'Hinchas dedicados', count: selection.dedicatedFans, unitCost: staffCosts.dedicatedFan },
    { label: 'Animadoras', count: selection.cheerleaders, unitCost: staffCosts.cheerleader },
    { label: 'Ayudantes de entrenador', count: selection.assistantCoaches, unitCost: staffCosts.assistantCoach },
  ]
  for (const item of optionalStaff) {
    const count = Math.min(item.count, Math.floor((initialBudget - totalCost) / item.unitCost))
    if (count <= 0) continue
    const itemCost = count * item.unitCost
    staff.push({ ...item, count, totalCost: itemCost })
    totalCost += itemCost
  }

  if (playerCount < 11 || playerCount > 16) {
    throw new Error(`Invalid recommended roster size for ${team.name}: ${playerCount}`)
  }
  const staffCost = staff.reduce((total, item) => total + item.totalCost, 0)
  const finalTotalCost = playerCost + rerollCost + staffCost
  if (finalTotalCost > initialBudget) {
    throw new Error(`Recommended team exceeds the initial budget for ${team.name}: ${finalTotalCost}`)
  }

  return {
    players: recommendedPlayers,
    playerCount,
    playerCost,
    rerolls,
    rerollUnitCost: rerollPrice,
    rerollCost,
    staff,
    staffCost,
    totalCost: finalTotalCost,
    remainingBudget: initialBudget - finalTotalCost,
  }
}

export { initialBudget }
