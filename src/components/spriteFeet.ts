// Transparent rows below the feet of each 192px sprite, so every player stands on the ground.
const feetGaps: Readonly<Record<string, number>> = {
  'alianza-del-viejo-mundo': 19,
  'garrapatos': 12,
  'gnomos': 25,
  'habitantes-del-inframundo': 30,
  'nordicos': 16,
  'renegados-del-caos': 20,
  'reyes-funerarios-de-khemri': 20,
  'skaven': 20,
  'slann': 26,
  'snotlings': 57,
  'union-elfica': 20,
  'vampiros': 20,
}

export function feetGap(id: string): number {
  return (feetGaps[id] ?? 6) / 192
}
