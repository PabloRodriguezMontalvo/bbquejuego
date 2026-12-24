export const profileTabs = [
  { id: 'ficha', label: 'Ficha' },
  { id: 'plantilla', label: 'Plantilla' },
] as const

export type ProfileTab = (typeof profileTabs)[number]['id']
