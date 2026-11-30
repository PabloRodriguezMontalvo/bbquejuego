const imageNames: Record<string, string> = {
  'alianza-del-viejo-mundo': 'alianza-viejo-mundo',
  'elegidos-del-caos': 'elegidos-caos',
  'enanos-del-caos': 'enanos-caos',
  'habitantes-del-inframundo': 'habitantes-inframundo',
  'no-muertos': 'no-muertos-errantes',
  'renegados-del-caos': 'renegados-caos',
  'reyes-funerarios-de-khemri': 'reyes-funerarios-khemri',
}

export function teamImageName(id: string): string {
  return imageNames[id] ?? id
}
