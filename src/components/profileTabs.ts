export const profileTabs = [
  { id: 'ficha', label: 'Ficha' },
  { id: 'plantilla', label: 'Plantilla' },
  { id: 'recomendado', label: 'Equipo inicial recomendado' },
] as const

export type ProfileTab = (typeof profileTabs)[number]['id']
