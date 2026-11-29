# Catálogo de ligas por equipo — Blood Bowl 2025 (Tercera Temporada)

> **Objetivo:** documento de referencia para agentes de IA y validadores de rosters. Relaciona los **31 equipos** con las **10 ligas** que pueden elegir. Estos son los identificadores utilizados en los catálogos anteriores; las ligas no son los tiers del Mundial ni de Eurobowl.

- **ID del catálogo:** `blood-bowl-2025-team-leagues`
- **Versión:** `1.0`
- **Fecha de normalización:** `2026-11-04`
- **Reglas base:** Blood Bowl 2025 / Third Season; `Slann` incluido según el roster NAF de la misma edición.
- **Datos canónicos para integraciones:** bloques `yaml` de las secciones 2 y 3; los IDs no deben traducirse.

## 1. Reglas de interpretación

1. `league_options` contiene **ligas elegibles**, NO ligas simultáneas. Al crear un equipo se elige **una sola liga** (`selected_league_id`) entre esas opciones.
2. La liga elegida afecta a qué jugadores estrella e incentivos son contratables. Para determinar elegibilidad debe compararse con las ligas de `Plays For` de cada estrella.
3. Las reglas especiales `Favoured of ...` son **distintas** de las ligas y pueden dar acceso a estrellas independientemente de que su ficha nombre una liga. Verificar siempre la descripción `Plays For`.
4. Los reglamentos de competición (`default`, Eurobowl 2026, World Cup Malta 2027) pueden imponer **restricciones adicionales**, nunca aumentar automáticamente las ligas elegibles del roster.
5. **Nórdicos:** según la explicación de selección de ligas del reglamento 2025, elegir `chaos-clash` les proporciona `Favoured of Khorne`; elegir `old-world-classic` no proporciona esta regla por esa elección.

## 2. Diccionario de ligas (YAML)

Los campos `name_es` son equivalencias en castellano para UI; utilizar `id` como clave estable y `name_en` para contrastar con fichas inglesas.

```yaml
leagues:
  - id: badlands-brawl
    name_es: "Reyerta en las Yermas"
    name_en: "Badlands Brawl"
  - id: chaos-clash
    name_es: "Competición del Caos"
    name_en: "Chaos Clash"
  - id: elven-kingdoms-league
    name_es: "Liga de los Reinos Élficos"
    name_en: "Elven Kingdoms League"
  - id: halfling-thimble-cup
    name_es: "Copa Dedal Halfling"
    name_en: "Halfling Thimble Cup"
  - id: lustrian-superleague
    name_es: "Superliga Lustriana"
    name_en: "Lustrian Superleague"
  - id: old-world-classic
    name_es: "Clásica del Viejo Mundo"
    name_en: "Old World Classic"
  - id: sylvanian-spotlight
    name_es: "Selectiva de Sylvania"
    name_en: "Sylvanian Spotlight"
  - id: underworld-challenge
    name_es: "Reto del Inframundo"
    name_en: "Underworld Challenge"
  - id: woodland-league
    name_es: "Liga de los Bosques"
    name_en: "Woodland League"
  - id: worlds-edge-superleague
    name_es: "Superliga del Fin del Mundo"
    name_en: "Worlds Edge Superleague"
```

## 3. Equipos y ligas permitidas (YAML)

**Estructura:** `id` reutiliza el catálogo estándar; `league_options` es una lista de IDs del diccionario anterior. Para `Slann` se emplea el roster NAF de 2025, no el índice de rosters GW que lista 30.

```yaml
ruleset_id: blood-bowl-2025
team_count: 31
league_count: 10
selected_league_max: 1
teams:
  - id: alianza-del-viejo-mundo
    name_es: "Alianza del Viejo Mundo"
    name_en: "Old World Alliance"
    league_options: [old-world-classic]
  - id: altos-elfos
    name_es: "Altos Elfos"
    name_en: "High Elf"
    league_options: [elven-kingdoms-league]
  - id: amazonas
    name_es: "Amazonas"
    name_en: "Amazon"
    league_options: [lustrian-superleague]
  - id: bretonianos
    name_es: "Bretonianos"
    name_en: "Bretonnian"
    league_options: [old-world-classic]
  - id: elegidos-del-caos
    name_es: "Elegidos del Caos"
    name_en: "Chaos Chosen"
    league_options: [chaos-clash]
  - id: elfos-oscuros
    name_es: "Elfos Oscuros"
    name_en: "Dark Elf"
    league_options: [elven-kingdoms-league]
  - id: elfos-silvanos
    name_es: "Elfos Silvanos"
    name_en: "Wood Elf"
    league_options: [elven-kingdoms-league, woodland-league]
  - id: enanos
    name_es: "Enanos"
    name_en: "Dwarf"
    league_options: [worlds-edge-superleague]
  - id: enanos-del-caos
    name_es: "Enanos del Caos"
    name_en: "Chaos Dwarf"
    league_options: [badlands-brawl, chaos-clash]
  - id: gnomos
    name_es: "Gnomos"
    name_en: "Gnome"
    league_options: [halfling-thimble-cup, woodland-league]
  - id: goblins
    name_es: "Goblins"
    name_en: "Goblin"
    league_options: [badlands-brawl, underworld-challenge]
  - id: habitantes-del-inframundo
    name_es: "Habitantes del Inframundo"
    name_en: "Underworld Denizens"
    league_options: [underworld-challenge]
  - id: halflings
    name_es: "Halflings"
    name_en: "Halfling"
    league_options: [halfling-thimble-cup, woodland-league]
  - id: hombres-lagarto
    name_es: "Hombres Lagarto"
    name_en: "Lizardmen"
    league_options: [lustrian-superleague]
  - id: horrores-nigromanticos
    name_es: "Horrores Nigrománticos"
    name_en: "Necromantic Horror"
    league_options: [sylvanian-spotlight]
  - id: humanos
    name_es: "Humanos"
    name_en: "Human"
    league_options: [old-world-classic]
  - id: khorne
    name_es: "Khorne"
    name_en: "Khorne"
    league_options: [chaos-clash]
  - id: no-muertos
    name_es: "No Muertos"
    name_en: "Shambling Undead"
    league_options: [sylvanian-spotlight]
  - id: nobleza-imperial
    name_es: "Nobleza Imperial"
    name_en: "Imperial Nobility"
    league_options: [old-world-classic]
  - id: nurgle
    name_es: "Nurgle"
    name_en: "Nurgle"
    league_options: [chaos-clash]
  - id: nordicos
    name_es: "Nórdicos"
    name_en: "Norse"
    league_options: [old-world-classic, chaos-clash]
    on_league_selection:
      chaos-clash: [favoured-of-khorne]
  - id: ogros
    name_es: "Ogros"
    name_en: "Ogre"
    league_options: [badlands-brawl, worlds-edge-superleague]
  - id: orcos
    name_es: "Orcos"
    name_en: "Orc"
    league_options: [badlands-brawl]
  - id: orcos-negros
    name_es: "Orcos Negros"
    name_en: "Black Orc"
    league_options: [badlands-brawl]
  - id: renegados-del-caos
    name_es: "Renegados del Caos"
    name_en: "Chaos Renegades"
    league_options: [chaos-clash]
  - id: reyes-funerarios-de-khemri
    name_es: "Reyes Funerarios de Khemri"
    name_en: "Tomb Kings"
    league_options: [sylvanian-spotlight]
  - id: skaven
    name_es: "Skaven"
    name_en: "Skaven"
    league_options: [underworld-challenge]
  - id: slann
    name_es: "Slann"
    name_en: "Slann"
    league_options: [lustrian-superleague]
    source: NAF_BB2025
  - id: snotlings
    name_es: "Snotlings"
    name_en: "Snotling"
    league_options: [underworld-challenge]
  - id: union-elfica
    name_es: "Unión Élfica"
    name_en: "Elven Union"
    league_options: [elven-kingdoms-league]
  - id: vampiros
    name_es: "Vampiros"
    name_en: "Vampire"
    league_options: [sylvanian-spotlight]
```

## 4. Tabla rápida (lectura humana)

| Equipo | ID | Ligas disponibles |
|---|---|---|
| Alianza del Viejo Mundo | `alianza-del-viejo-mundo` | Clásica del Viejo Mundo |
| Altos Elfos | `altos-elfos` | Liga de los Reinos Élficos |
| Amazonas | `amazonas` | Superliga Lustriana |
| Bretonianos | `bretonianos` | Clásica del Viejo Mundo |
| Elegidos del Caos | `elegidos-del-caos` | Competición del Caos |
| Elfos Oscuros | `elfos-oscuros` | Liga de los Reinos Élficos |
| Elfos Silvanos | `elfos-silvanos` | Liga de los Reinos Élficos / Liga de los Bosques |
| Enanos | `enanos` | Superliga del Fin del Mundo |
| Enanos del Caos | `enanos-del-caos` | Reyerta en las Yermas / Competición del Caos |
| Gnomos | `gnomos` | Copa Dedal Halfling / Liga de los Bosques |
| Goblins | `goblins` | Reyerta en las Yermas / Reto del Inframundo |
| Habitantes del Inframundo | `habitantes-del-inframundo` | Reto del Inframundo |
| Halflings | `halflings` | Copa Dedal Halfling / Liga de los Bosques |
| Hombres Lagarto | `hombres-lagarto` | Superliga Lustriana |
| Horrores Nigrománticos | `horrores-nigromanticos` | Selectiva de Sylvania |
| Humanos | `humanos` | Clásica del Viejo Mundo |
| Khorne | `khorne` | Competición del Caos |
| No Muertos | `no-muertos` | Selectiva de Sylvania |
| Nobleza Imperial | `nobleza-imperial` | Clásica del Viejo Mundo |
| Nurgle | `nurgle` | Competición del Caos |
| Nórdicos | `nordicos` | Clásica del Viejo Mundo / Competición del Caos |
| Ogros | `ogros` | Reyerta en las Yermas / Superliga del Fin del Mundo |
| Orcos | `orcos` | Reyerta en las Yermas |
| Orcos Negros | `orcos-negros` | Reyerta en las Yermas |
| Renegados del Caos | `renegados-del-caos` | Competición del Caos |
| Reyes Funerarios de Khemri | `reyes-funerarios-de-khemri` | Selectiva de Sylvania |
| Skaven | `skaven` | Reto del Inframundo |
| Slann | `slann` | Superliga Lustriana |
| Snotlings | `snotlings` | Reto del Inframundo |
| Unión Élfica | `union-elfica` | Liga de los Reinos Élficos |
| Vampiros | `vampiros` | Selectiva de Sylvania |

## 5. Validaciones recomendadas para un agente

```text
VALIDAR_LIGA(team_id, selected_league_id):
  equipo = teams[team_id]
  devolver selected_league_id EN equipo.league_options

VALIDAR_STAR_POR_LIGA(team_id, selected_league_id, star):
  si NO VALIDAR_LIGA(team_id, selected_league_id): devolver false
  si star.plays_for_any_team: devolver true
  si selected_league_id EN star.plays_for_league_ids: devolver true
  si star.plays_for_special_rules coincide con regla especial vigente del equipo: devolver true
  devolver false

VALIDAR_STAR_FINAL(...):
  comprobar VALIDAR_STAR_POR_LIGA y además: presupuesto, cupo de jugadores,
  vetos, permisos por tier, listas cerradas y recargos del torneo elegido
```

**Importante:** las reglas especiales por raza y alineamiento (`Favoured of`, entre otras) se deben consultar en el catálogo de rosters; este archivo **solo normaliza ligas** y la excepción de selección relevante de Nórdicos. No inferir la alineación caótica del equipo a partir de `chaos-clash`.

## 6. Fuentes y notas de verificación

- **Blood Bowl Base, BB2025 — The Teams (Team Leagues y criterios de elección):** https://bloodbowlbase.ru/bb2025/core_rules/the_teams/
- **Blood Bowl Base, BB2025 — Teams (selección de una única liga; ejemplo de Nórdicos):** https://bloodbowlbase.ru/bb2025/teams/
- **Blood Bowl Team Creator — Rosters BB2025, incluidas las ligas de Slann:** https://new.bbtc.pl/roster/bb2025
- **IDs de equipo:** reutilizados de `default_rules_catalog.md` para compatibilidad con los catálogos previamente creados.

### Notas de normalización

- `Elven Kingdoms League` aparece como `Elven Kingdom League` (sin «s» en Kingdoms) en alguna interfaz comunitaria: se ha unificado al nombre usado en el reglamento de referencia.
- `Worlds Edge Superleague` es la denominación del reglamento; no confundirla con un tier o con el nombre genérico de la competición mundial.
- Se incluyen 31 equipos por contemplar `Slann` (NAF). La relación base de 30 equipos GW no lo incluye en su índice de rosters.
- Los nombres españoles son etiquetas de presentación; en integraciones deben prevalecer los IDs estables.

