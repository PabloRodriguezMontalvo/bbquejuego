export type Rating = 1 | 2 | 3 | 4 | 5

export interface Ratings {
  agility: Rating
  strength: Rating
  resilience: Rating
  ballHandling: Rating
  easeOfUse: Rating
}

export type RatingAttribute = keyof Ratings

export interface Evidence {
  attribute: RatingAttribute
  source: string
  locator: string
  rationale: string
  uncertainty: string
  review: string
}

export interface TeamSummary {
  id: string
  name: string
}

export interface Team extends TeamSummary {
  playStyle: string
  strengths: [string, ...string[]]
  weaknesses: [string, ...string[]]
  ratings: Ratings
  evidence: [Evidence, ...Evidence[]]
}

export interface CatalogSummary {
  sourceSet: string
  methodologyVersion: string
  teams: TeamSummary[]
}

export interface Catalog {
  sourceSet: string
  methodologyVersion: string
  teams: Team[]
}

const ratingAttributes: RatingAttribute[] = [
  'agility', 'strength', 'resilience', 'ballHandling', 'easeOfUse',
]

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

function isTeamSummary(value: unknown): value is TeamSummary {
  return isRecord(value) && isText(value.id) && isText(value.name)
}

function isRating(value: unknown): value is Rating {
  return value === 1 || value === 2 || value === 3 || value === 4 || value === 5
}

function isRatings(value: unknown): value is Ratings {
  return isRecord(value) && Object.keys(value).length === ratingAttributes.length
    && ratingAttributes.every((attribute) => isRating(value[attribute]))
}

function isAttribute(value: unknown): value is RatingAttribute {
  return ratingAttributes.some((attribute) => attribute === value)
}

function isEvidence(value: unknown): value is Evidence {
  return isRecord(value) && isAttribute(value.attribute) && isText(value.source)
    && isText(value.locator) && isText(value.rationale) && isText(value.uncertainty)
    && isText(value.review)
}

function isNonEmptyTexts(value: unknown): value is [string, ...string[]] {
  return Array.isArray(value) && value.length > 0 && value.every(isText)
}

function isTeam(value: unknown): value is Team {
  if (!isRecord(value) || !isTeamSummary(value) || !isText(value.playStyle)
    || !isNonEmptyTexts(value.strengths) || !isNonEmptyTexts(value.weaknesses)
    || !isRatings(value.ratings) || !Array.isArray(value.evidence)
    || value.evidence.length === 0 || !value.evidence.every(isEvidence)) return false

  const evidence: Evidence[] = value.evidence
  return ratingAttributes.every((attribute) => evidence.some((item) => item.attribute === attribute))
}

function hasUniqueTeams(teams: TeamSummary[]): boolean {
  return teams.length === 31 && new Set(teams.map((team) => team.id)).size === 31
    && new Set(teams.map((team) => team.name)).size === 31
}

export function isCatalogSummary(value: unknown): value is CatalogSummary {
  return isRecord(value) && isText(value.sourceSet) && isText(value.methodologyVersion)
    && Array.isArray(value.teams) && value.teams.every(isTeamSummary)
    && hasUniqueTeams(value.teams)
}

export function isCatalog(value: unknown): value is Catalog {
  return isRecord(value) && isText(value.sourceSet) && isText(value.methodologyVersion)
    && Array.isArray(value.teams) && value.teams.every(isTeam)
    && hasUniqueTeams(value.teams)
}
