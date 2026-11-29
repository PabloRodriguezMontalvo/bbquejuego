# Catálogo normalizado — Blood Bowl 2025 (reglas predeterminadas)

- **ID de reglamento:** `blood_bowl_2025_default`.
- **Versión del documento:** 1.0; 24/10/2026.
- **Reglamento:** Blood Bowl Third Season (2025) sin restricciones añadidas por Eurobowl o Malta.
- **Alcance:** 31 razas, 72 habilidades, posiciones, costes BB2025, staff y todas las categorías estándar de incentivos del libro básico.
- **Moneda:** MO. **Presupuesto inicial usual en liga:** 1.000.000 MO, ajustable por comisario. Exhibición/juego equilibrado: presupuesto según evento.
- **Importante:** el libro básico contempla incentivos en distintas modalidades, pero su contratación efectiva siempre depende del momento de compra, el presupuesto disponible y las restricciones del organizador.

## Reglas compartidas

### Presupuestos, progresión y tiers

- **Liga estándar:** plantilla inicial normalmente 1.000.000 MO; las habilidades se desarrollan mediante SPP durante la liga, siguiendo BB2025.
- **Juego equilibrado/exhibición:** el presupuesto, las habilidades iniciales y tier se determinan con las normas de ese modo y las actualizaciones oficiales; no se copian los presupuestos, Skill Gold o SPP de Eurobowl/Malta.
- **Tiers BB2025:** los oficiales pueden actualizarse vía Designer’s Commentary; no deben confundirse con los tiers asignados por Eurobowl ni con la clasificación por presupuesto/SPP de Malta.
- **Cupos:** 16 jugadores como máximo; se aplican límites de cada posición. Algunas contrataciones temporales como Novatos alborotadores tienen sus excepciones expresas.

### Catálogo de incentivos, costes y límites por raza

Reglas normales de Blood Bowl 2025 (Tercera Temporada): entradas del reglamento base; publicaciones complementarias requieren autorización específica.

Se usa un ID estable `kebab-case` en los tres archivos. Los importes son por unidad. **“Disponible para cualquier equipo” no anula los límites específicos de su competición.**

| ID | Incentivo (nombre inglés) | Coste general | Cupo base | Requisito / excepciones BB2025 |
|---|---|---:|---|---|
| `prayers-to-nuffle` | Plegarias a Nuffle (Prayers to Nuffle) | 10.000 MO | 0-3 | Sin jugadores estrella como beneficiarios; si se obtiene un resultado ya conseguido, se vuelve a tirar. |
| `part-time-assistant-coaches` | Ayudantes a tiempo parcial (Part-time Assistant Coaches) | 20.000 MO | 0-5 | Incentivo temporal; no confundir con ayudantes de entrenador contratados como staff permanente. |
| `temp-agency-cheerleaders` | Animadoras de agencia (Temp Agency Cheerleaders) | 5.000 MO | 0-5 | Incentivo temporal; no confundir con animadoras contratadas como staff permanente. |
| `team-mascot` | Mascota del equipo (Team Mascot) | 25.000 MO | 0-1 | Todos los equipos. |
| `weather-mage` | Mago del clima (Weather Mage) | 25.000 MO | 0-1 | Todos los equipos. |
| `blitzers-best-kegs` | Barriles Blitzer’s Best (Blitzer's Best Kegs) | 50.000 MO | 0-2 | Todos los equipos. |
| `bribes` | Sobornos (Bribes) | 100.000 MO | 0-3 (0-6 con Sobornos y Corrupción) | 50.000 MO y máximo 0-6 si el equipo posee Sobornos y Corrupción (Bribery and Corruption). |
| `extra-team-training` | Entrenamientos adicionales (Extra Team Training) | 100.000 MO | 0-8 | RR de equipo adicionales durante el encuentro. |
| `mortuary-assistant` | Ayudante de la morgue (Mortuary Assistant) | 100.000 MO | 0-1 | Solo con la regla Señores de los no muertos (Masters of Undeath). |
| `plague-doctor` | Médico de la Peste (Plague Doctor) | 100.000 MO | 0-1 | Solo equipos con Favoured of Nurgle; Elegidos y Renegados del Caos pueden ser elegibles al escoger esa opción. |
| `riotous-rookies` | Novatos alborotadores (Riotous Rookies) | 150.000 MO | 0-1 | Solo regla Líneas baratos (Low Cost Linemen): Ogros y Snotlings. |
| `wandering-apothecary` | Apotecarios errantes (Wandering Apothecaries) | 100.000 MO | 0-2 | Solo equipos capaces de contratar apotecario ordinario. |
| `halfling-master-chef` | Chef maestro halfling (Halfling Master Chef) | 300.000 MO | 0-1 | 100.000 MO si el equipo es Halflings; para las otras 30 razas, 300.000 MO. |
| `biased-referee-dodgy` | Árbitro amañado: Dodgy League Rep (Biased Referee: Dodgy League Rep) | 120.000 MO | 0-1 árbitro amañado | 80.000 MO para equipos con Sobornos y Corrupción. Otros árbitros requieren suplemento/autorización. |
| `infamous-coaching-staff-josef` | Personal técnico infame: Josef Bugman (Infamous Coaching Staff: Josef Bugman) | 100.000 MO | 0-1 personal técnico infame | No se puede contratar además a Josef Bugman como jugador estrella. Otros perfiles requieren fuente habilitante. |
| `mercenary-players` | Mercenarios (Mercenary Players) | Variable | 0-3 | Precio de posición de la raza +30.000 MO por mercenario; opción de 1 habilidad primaria +50.000 MO. Respetar cupos por posición; Solitario (4+). |
| `star-players` | Jugadores estrella (Star Players) | Variable | 0-2 | Precio de la ficha de cada estrella; solo las compatibles con liga y regla Plays For/Favoured. Máximo 16 jugadores totales; las parejas ocupan dos plazas. |
| `sports-wizard` | Mago deportivo (Sports-Wizard) | 150.000 MO | 0-1 mago | Perfil base Sports-Wizard. Otros magos publicados requieren fuente específica válida. |

### Condiciones aplicadas a los equipos

- **Sobornos y Corrupción:** Orcos Negros, Enanos, Goblins, Snotlings y Habitantes del Inframundo. Sobornos de **50.000 MO** (0-6 en BB2025) y árbitro Dodgy League Rep de **80.000 MO** si está permitido por el torneo.
- **Señores de los no muertos:** Horrores Nigrománticos, No Muertos, Reyes Funerarios de Khemri y Vampiros; habilita el **Ayudante de la morgue** si la competición lo permite.
- **Favoured of Nurgle:** Nurgle lo tiene; Elegidos del Caos y Renegados del Caos pueden acceder al **Médico de la Peste** únicamente si escogen esa alineación al crear el equipo.
- **Líneas baratos:** Ogros y Snotlings pueden adquirir **Novatos alborotadores** cuando la competición los admita.
- **Apotecarios errantes:** vedados a los equipos que no pueden fichar un apotecario normal; **Horrores Nigrománticos, No Muertos, Nurgle y Reyes Funerarios de Khemri**.
- **Chef maestro halfling:** todos los equipos si lo permite la modalidad; solo **Halflings** disfrutan del coste reducido de 100.000 MO.
- **Staff permanente vs. incentivo:** apotecario base, RR, ayudantes, animadoras e hinchas dedicados se contratan bajo su propio régimen y no se intercambian con las categorías de incentivos temporales.

#### Aplicación según modalidad

- **Liga:** los incentivos se contratan antes del partido utilizando la caja chica (*Petty Cash*) y, cuando proceda, la tesorería. La creación de un equipo novato suele partir de **1.000.000 MO**; no significa que esa suma esté disponible como incentivos antes de cada partido.
- **Exhibición / juego equilibrado:** el organizador fija el presupuesto y qué incentivos pueden contratarse en la creación de plantilla. No es una lista de compras automáticas para todas las ligas y torneos.
- **Jugadores estrella:** máximo ordinario 2, coste y elegibilidad `Plays For` tomados de cada ficha. Algunas estrellas deben ficharse como pareja, ocupan dos plazas, y no pueden aumentar la plantilla por encima de 16.
- **Árbitro amañado, personal infame y mago:** el coste indicado corresponde al perfil básico nombrado; no presume que todos los personajes publicados en suplementos sean compatibles o estén habilitados.

### Fuentes del catálogo de incentivos

- Blood Bowl 2025, Third Season — Inducements (precios y límites): https://bloodbowlbase.ru/bb2025/core_rules/inducements/
- Blood Bowl 2025 — The Teams (reglas especiales): https://bloodbowlbase.ru/bb2025/core_rules/the_teams/
- Plantillas y contratación BB2025: https://bloodbowlbase.ru/bb2025/core_rules/drafting_a_blood_bowl_team/


## Catálogo de habilidades BB2025 (agrupadas por categoría)

**Alcance:** las **72 habilidades elegibles por categoría** de *Blood Bowl: tercera temporada (2025)*. Se incluyen en este mismo documento para permitir validar compras de habilidades sin consultar otro fichero. **No se incluyen los rasgos (Traits)**, que son capacidades inherentes del jugador y no constituyen una categoría de habilidades comprables.

### Índice de categorías de habilidades

| Categoría | Código | Nº habilidades | Ir a la tabla |
|---|:---:|---:|---|
| Agilidad | `A` | 12 | [Ver Agilidad](#agilidad-a) |
| **Triquiñuelas (Devious)** | **`D`** | **12** | **[Ver Triquiñuelas](#triquiñuelas-d)** |
| Generales | `G` | 12 | [Ver Generales](#generales-g) |
| Mutaciones | `M` | 12 | [Ver Mutaciones](#mutaciones-m) |
| Pase | `P` | 12 | [Ver Pase](#pase-p) |
| Fuerza | `S` | 12 | [Ver Fuerza](#fuerza-s) |
| **Total** | | **72** | |

**Interpretación de `D`:** Triquiñuelas es una categoría independiente de habilidades del reglamento BB2025. Cuando una posición muestra `D` en **Primarias** o **Secundarias**, puede adquirir las habilidades de esta categoría con el coste correspondiente a la modalidad de juego y al tipo de mejora. Si no aparece `D` para esa posición, **no** tiene acceso a Triquiñuelas, aunque el catálogo general las enumere. Algunas habilidades requieren rasgos específicos adicionales (véase [Restricciones particulares](#restricciones-particulares-de-habilidades)).

- **Códigos de categoría:** `A` Agilidad; `D` Triquiñuelas (Devious); `G` Generales; `M` Mutaciones; `P` Pase; `S` Fuerza.
- **Acceso primario/secundario:** se decide **para cada posición**, conforme a las columnas `Primarias` y `Secundarias` de las fichas de equipo. Las listas siguientes no conceden acceso universal a una habilidad.
- **ID:** identificador estable en *kebab-case*, basado en el nombre inglés del reglamento, reutilizable en los tres catálogos.
- **Élite:** `Sí` solamente para **Placar, Esquivar, Defensa y Golpe mortífero**. Su valor y coste de mejora se rigen por el reglamento BB2025 y la modalidad elegida; aquí no se aplican los recargos especiales de Eurobowl o Malta.
- **Uso:** `Activa` o `Pasiva`; el símbolo `*` indica uso **obligatorio** cuando resulte aplicable. No equivale a que pueda usarse en cualquier estado del jugador.
- **Selección:** ninguna de las habilidades listadas puede comprarse para un jugador que ya la posea, ni adquirirse si no se satisfacen sus requisitos o incompatibilidades específicas.

### Agilidad (`A`)

| Nombre en español | Nombre original (EN) | ID de habilidad | Uso | Élite |
|---|---|---|---|:---:|
| Atrapar | Catch | `catch` | Activa | No |
| Recepción heroica | Diving Catch | `diving-catch` | Activa | No |
| Placaje heroico | Diving Tackle | `diving-tackle` | Activa | No |
| Esquivar | Dodge | `dodge` | Activa | Sí |
| Romper defensas | Defensive | `defensive` | Activa | No |
| Atacar y huir | Hit and Run | `hit-and-run` | Activa | No |
| En pie de un salto | Jump Up | `jump-up` | Activa | No |
| Saltar | Leap | `leap` | Activa | No |
| Proteger el cuero | Safe Pair of Hands | `safe-pair-of-hands` | Activa | No |
| Echarse a un lado | Side Step | `side-step` | Activa | No |
| Esprintar | Sprint | `sprint` | Activa | No |
| Pies firmes | Sure Feet | `sure-feet` | Activa | No |

### Triquiñuelas (`D`)

**Devious / Triquiñuelas** — 12 habilidades. Ninguna es Élite; su disponibilidad depende de que la posición tenga acceso primario o secundario a `D`.

| Nombre en español | Nombre original (EN) | ID de habilidad | Uso | Élite |
|---|---|---|---|:---:|
| Jugar sucio | Dirty Player | `dirty-player` | Activa | No |
| Piquete de ojos | Eye Gouge | `eye-gouge` | Activa | No |
| Dejada | Fumblerooski | `fumblerooski` | Activa | No |
| Vuelo letal | Lethal Flight | `lethal-flight` | Activa | No |
| Agresor discreto | Lone Fouler | `lone-fouler` | Activa | No |
| Crujir | Pile Driver | `pile-driver` | Activa | No |
| Meter la bota | Put the Boot In | `put-the-boot-in` | Activa | No |
| Falta rápida | Quick Foul | `quick-foul` | Activa | No |
| Saboteador | Saboteur | `saboteur` | Activa | No |
| Perseguir | Shadowing | `shadowing` | Activa | No |
| Furtivo | Sneaky Git | `sneaky-git` | Activa | No |
| Innovador violento | Violent Innovator | `violent-innovator` | Activa | No |

### Generales (`G`)

| Nombre en español | Nombre original (EN) | ID de habilidad | Uso | Élite |
|---|---|---|---|:---:|
| Placar | Block | `block` | Activa | Sí |
| Agallas | Dauntless | `dauntless` | Activa | No |
| Zafarse | Fend | `fend` | Activa | No |
| Furia | Frenzy | `frenzy` | Activa * | No |
| Patada | Kick | `kick` | Activa | No |
| Profesional | Pro | `pro` | Activa | No |
| Equilibrio firme | Steady Footing | `steady-footing` | Activa | No |
| Robar balón | Strip Ball | `strip-ball` | Activa | No |
| Manos seguras | Sure Hands | `sure-hands` | Activa | No |
| Placaje defensivo | Tackle | `tackle` | Activa | No |
| Provocar | Taunt | `taunt` | Activa | No |
| Forcejear | Wrestle | `wrestle` | Activa | No |

### Mutaciones (`M`)

| Nombre en español | Nombre original (EN) | ID de habilidad | Uso | Élite |
|---|---|---|---|:---:|
| Mano grande | Big Hand | `big-hand` | Activa | No |
| Garras | Claws | `claws` | Pasiva | No |
| Presencia perturbadora | Disturbing Presence | `disturbing-presence` | Pasiva * | No |
| Brazos extra | Extra Arms | `extra-arms` | Activa | No |
| Apariencia asquerosa | Foul Appearance | `foul-appearance` | Pasiva * | No |
| Cuernos | Horns | `horns` | Activa | No |
| Piel férrea | Iron Hard Skin | `iron-hard-skin` | Pasiva | No |
| Boca monstruosa | Monstrous Mouth | `monstrous-mouth` | Activa | No |
| Cola prensil | Prehensile Tail | `prehensile-tail` | Activa | No |
| Tentáculos | Tentacles | `tentacles` | Activa | No |
| Dos cabezas | Two Heads | `two-heads` | Activa | No |
| Piernas muy largas | Very Long Legs | `very-long-legs` | Activa | No |

### Pase (`P`)

| Nombre en español | Nombre original (EN) | ID de habilidad | Uso | Élite |
|---|---|---|---|:---:|
| Precisión | Accurate | `accurate` | Activa | No |
| Cañonero | Cannoneer | `cannoneer` | Activa | No |
| Partenubes | Cloud Burster | `cloud-burster` | Activa | No |
| Pase precipitado | Dump-off | `dump-off` | Activa | No |
| Pasar y seguir | Give and Go | `give-and-go` | Activa | No |
| Pase a lo loco | Hail Mary Pass | `hail-mary-pass` | Activa | No |
| Líder | Leader | `leader` | Pasiva | No |
| Nervios de acero | Nerves of Steel | `nerves-of-steel` | Activa | No |
| Atento al balón | On the Ball | `on-the-ball` | Activa | No |
| Pasar | Pass | `pass` | Activa | No |
| Patada de despeje | Punt | `punt` | Activa | No |
| Pase seguro | Safe Pass | `safe-pass` | Activa | No |

### Fuerza (`S`)

| Nombre en español | Nombre original (EN) | ID de habilidad | Uso | Élite |
|---|---|---|---|:---:|
| Llave de brazo | Arm Bar | `arm-bar` | Activa | No |
| Luchador | Brawler | `brawler` | Activa | No |
| Abrirse paso | Break Tackle | `break-tackle` | Activa | No |
| Ojo de halcón | Bullseye | `bullseye` | Activa | No |
| Apartar | Grab | `grab` | Activa | No |
| Defensa | Guard | `guard` | Activa | Sí |
| Imparable | Juggernaut | `juggernaut` | Activa | No |
| Golpe mortífero | Mighty Blow | `mighty-blow` | Activa | Sí |
| Placaje múltiple | Multiple Block | `multiple-block` | Activa | No |
| Mantenerse firme | Stand Firm | `stand-firm` | Activa | No |
| Brazo fuerte | Strong Arm | `strong-arm` | Activa | No |
| Cabeza dura | Thick Skull | `thick-skull` | Pasiva | No |

### Restricciones particulares de habilidades

Las siguientes comprobaciones son **adicionales** al acceso por categoría, a la prohibición de duplicados y a las reglas de mejora del torneo:

| Habilidad(es) | Restricción para validar |
|---|---|
| Atacar y huir (`hit-and-run`), Furia (`frenzy`), Apartar (`grab`), Placaje múltiple (`multiple-block`) | **Furia** es incompatible con las otras tres. |
| Saltar (`leap`) | Incompatible con el rasgo **Pogo**. |
| Vuelo letal (`lethal-flight`) | Requiere el rasgo **Right Stuff** (Humanoide bala). |
| Saboteador (`saboteur`) | Requiere el rasgo **Secret Weapon** (Arma secreta). |
| Innovador violento (`violent-innovator`) | Requiere un rasgo que permita realizar una **acción especial**. |
| Ojo de halcón (`bullseye`), Brazo fuerte (`strong-arm`) | Requieren el rasgo **Throw Team-mate** (Lanzar compañero). |

> **Notas de normalización:** esta tabla registra restricciones explícitas de adquisición y convivencia de habilidades, no todas las condiciones de activación de cada habilidad. El catálogo general no sustituye a la descripción completa de cada habilidad en el reglamento. **Pase en carrera (Running Pass)**, que aparece en algunos listados comunitarios, **no forma parte de las 72 habilidades de la tabla base BB2025** utilizada para estos dos torneos; no se ha incorporado sin confirmación normativa adicional.

**Referencias para la lista y equivalencias de nombres:** [Tabla de habilidades de Blood Bowl 2025](https://bloodbowlbase.ru/bb2025/core_rules/skills_and_traits/) y [Habilidades y rasgos — BlitzArea](https://blitzarea.com/biblioteca/habilidades).


## Índice de equipos

| Equipo | ID | Presupuesto inicial habitual (liga) | Incentivos |
|---|---|---:|---|
| [Alianza del Viejo Mundo](#alianza-del-viejo-mundo) | `alianza-del-viejo-mundo` | 1.000.000 MO | [Detalle por raza](#alianza-del-viejo-mundo) |
| [Altos Elfos](#altos-elfos) | `altos-elfos` | 1.000.000 MO | [Detalle por raza](#altos-elfos) |
| [Amazonas](#amazonas) | `amazonas` | 1.000.000 MO | [Detalle por raza](#amazonas) |
| [Bretonianos](#bretonianos) | `bretonianos` | 1.000.000 MO | [Detalle por raza](#bretonianos) |
| [Elegidos del Caos](#elegidos-del-caos) | `elegidos-del-caos` | 1.000.000 MO | [Detalle por raza](#elegidos-del-caos) |
| [Elfos Oscuros](#elfos-oscuros) | `elfos-oscuros` | 1.000.000 MO | [Detalle por raza](#elfos-oscuros) |
| [Elfos Silvanos](#elfos-silvanos) | `elfos-silvanos` | 1.000.000 MO | [Detalle por raza](#elfos-silvanos) |
| [Enanos](#enanos) | `enanos` | 1.000.000 MO | [Detalle por raza](#enanos) |
| [Enanos del Caos](#enanos-del-caos) | `enanos-del-caos` | 1.000.000 MO | [Detalle por raza](#enanos-del-caos) |
| [Gnomos](#gnomos) | `gnomos` | 1.000.000 MO | [Detalle por raza](#gnomos) |
| [Goblins](#goblins) | `goblins` | 1.000.000 MO | [Detalle por raza](#goblins) |
| [Habitantes del Inframundo](#habitantes-del-inframundo) | `habitantes-del-inframundo` | 1.000.000 MO | [Detalle por raza](#habitantes-del-inframundo) |
| [Halflings](#halflings) | `halflings` | 1.000.000 MO | [Detalle por raza](#halflings) |
| [Hombres Lagarto](#hombres-lagarto) | `hombres-lagarto` | 1.000.000 MO | [Detalle por raza](#hombres-lagarto) |
| [Horrores Nigrománticos](#horrores-nigromanticos) | `horrores-nigromanticos` | 1.000.000 MO | [Detalle por raza](#horrores-nigromanticos) |
| [Humanos](#humanos) | `humanos` | 1.000.000 MO | [Detalle por raza](#humanos) |
| [Khorne](#khorne) | `khorne` | 1.000.000 MO | [Detalle por raza](#khorne) |
| [No Muertos](#no-muertos) | `no-muertos` | 1.000.000 MO | [Detalle por raza](#no-muertos) |
| [Nobleza Imperial](#nobleza-imperial) | `nobleza-imperial` | 1.000.000 MO | [Detalle por raza](#nobleza-imperial) |
| [Nurgle](#nurgle) | `nurgle` | 1.000.000 MO | [Detalle por raza](#nurgle) |
| [Nórdicos](#nordicos) | `nordicos` | 1.000.000 MO | [Detalle por raza](#nordicos) |
| [Ogros](#ogros) | `ogros` | 1.000.000 MO | [Detalle por raza](#ogros) |
| [Orcos](#orcos) | `orcos` | 1.000.000 MO | [Detalle por raza](#orcos) |
| [Orcos Negros](#orcos-negros) | `orcos-negros` | 1.000.000 MO | [Detalle por raza](#orcos-negros) |
| [Renegados del Caos](#renegados-del-caos) | `renegados-del-caos` | 1.000.000 MO | [Detalle por raza](#renegados-del-caos) |
| [Reyes Funerarios de Khemri](#reyes-funerarios-de-khemri) | `reyes-funerarios-de-khemri` | 1.000.000 MO | [Detalle por raza](#reyes-funerarios-de-khemri) |
| [Skaven](#skaven) | `skaven` | 1.000.000 MO | [Detalle por raza](#skaven) |
| [Slann](#slann) | `slann` | 1.000.000 MO | [Detalle por raza](#slann) |
| [Snotlings](#snotlings) | `snotlings` | 1.000.000 MO | [Detalle por raza](#snotlings) |
| [Unión Élfica](#union-elfica) | `union-elfica` | 1.000.000 MO | [Detalle por raza](#union-elfica) |
| [Vampiros](#vampiros) | `vampiros` | 1.000.000 MO | [Detalle por raza](#vampiros) |

## Fichas por equipo

### Alianza del Viejo Mundo

- **Nombre:** Alianza del Viejo Mundo
- **ID:** `alianza-del-viejo-mundo`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sin reglas especiales que afecten al acceso o descuento de los incentivos aquí catalogados.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Líneas humanos | 0-16 | 50.000 | G | AS |
| Aspirantes halflings | 0-3 | 30.000 | A | GS |
| Receptor humano | 0-1 | 75.000 | AG | PS |
| Líneas enanos | 0-3 | 70.000 | DG | S |
| Lanzador humano | 0-1 | 75.000 | GP | AS |
| Corredor enano | 0-1 | 80.000 | GP | AS |
| Blitzer humano | 0-1 | 85.000 | GS | A |
| Blitzer enano | 0-1 | 100.000 | GS | P |
| Matatrolls enano | 0-1 | 95.000 | GS | A |
| Ogro | 0-1 | 140.000 | S | AG |
| Hombre árbol del bosque de Altern | 0-1 | 120.000 | S | AGP |

**Staff:** RR 0-8 a **70.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- máximo 1 grandullón entre ogro y hombre árbol.

### Altos Elfos

- **Nombre:** Altos Elfos
- **ID:** `altos-elfos`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sin reglas especiales que afecten al acceso o descuento de los incentivos aquí catalogados.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Líneas altos elfos | 0-16 | 65.000 | AG | S |
| Guerreros Fénix (lanzadores) | 0-2 | 90.000 | AGP | S |
| Príncipes Dragón (blitzers) | 0-2 | 110.000 | AG | S |
| Leones Blancos (blitzers) | 0-2 | 110.000 | AG | PS |

**Staff:** RR 0-8 a **50.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Amazonas

- **Nombre:** Amazonas
- **ID:** `amazonas`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sin reglas especiales que afecten al acceso o descuento de los incentivos aquí catalogados.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Guerreras Águila (líneas) | 0-16 | 50.000 | G | AS |
| Guerreras Pitón (lanzadoras) | 0-2 | 80.000 | GP | AS |
| Guerreras Piraña (blitzers) | 0-2 | 90.000 | AG | S |
| Guerreras Jaguar (defensoras) | 0-2 | 110.000 | GS | A |

**Staff:** RR 0-8 a **60.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Bretonianos

- **Nombre:** Bretonianos
- **ID:** `bretonianos`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sin reglas especiales que afecten al acceso o descuento de los incentivos aquí catalogados.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Escuderos bretonianos (líneas) | 0-16 | 50.000 | G | AS |
| Caballeros receptores | 0-2 | 85.000 | AG | S |
| Caballeros lanzadores | 0-2 | 80.000 | GP | AS |
| Caballeros del Grial (blitzers) | 0-2 | 95.000 | GS | A |

**Staff:** RR 0-8 a **60.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Elegidos del Caos

- **Nombre:** Elegidos del Caos
- **ID:** `elegidos-del-caos`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Favoured of Nurgle opcional; requiere selección de alineamiento.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Hombres bestia (líneas) | 0-16 | 55.000 | GM | ADPS |
| Elegidos del Caos (defensores) | 0-4 | 100.000 | GMS | AD |
| Troll | 0-1 | 115.000 | MS | AGP |
| Ogro | 0-1 | 140.000 | MS | AG |
| Minotauro | 0-1 | 150.000 | MS | AG |

**Staff:** RR 0-8 a **50.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | Condicionado | 100.000 MO | 0-1 | Solo si elige alineamiento Favoured of Nurgle; no concederlo de forma automática. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- máximo 1 grandullón entre troll, ogro y minotauro.

### Elfos Oscuros

- **Nombre:** Elfos Oscuros
- **ID:** `elfos-oscuros`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sin reglas especiales que afecten al acceso o descuento de los incentivos aquí catalogados.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Líneas elfos oscuros | 0-16 | 65.000 | AG | DS |
| Corredores elfos oscuros | 0-2 | 80.000 | AGP | DS |
| Asesinos elfos oscuros | 0-2 | 90.000 | AD | GS |
| Blitzers elfos oscuros | 0-2 | 105.000 | AG | DPS |
| Elfas brujas | 0-2 | 110.000 | AG | DS |

**Staff:** RR 0-8 a **50.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Elfos Silvanos

- **Nombre:** Elfos Silvanos
- **ID:** `elfos-silvanos`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sin reglas especiales que afecten al acceso o descuento de los incentivos aquí catalogados.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Líneas elfos silvanos | 0-16 | 65.000 | AG | S |
| Lanzadores elfos silvanos | 0-2 | 85.000 | AGP | S |
| Receptores elfos silvanos | 0-2 | 90.000 | AG | PS |
| Bailarines guerreros | 0-2 | 130.000 | AG | PS |
| Hombre árbol del bosque de Loren | 0-1 | 120.000 | S | AGP |

**Staff:** RR 0-8 a **50.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Enanos

- **Nombre:** Enanos
- **ID:** `enanos`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sobornos y Corrupción.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Líneas enanos | 0-16 | 70.000 | DG | S |
| Corredores enanos | 0-2 | 80.000 | GP | S |
| Blitzers enanos | 0-2 | 100.000 | GS | P |
| Matatrolls | 0-2 | 95.000 | GS | D |
| Apisonadora de la muerte | 0-1 | 170.000 | DS | G |

**Staff:** RR 0-8 a **60.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 50.000 MO | 0-6 | Sobornos y Corrupción: descuento y cupo 0-6. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 80.000 MO | 0-1 | Descuento por Sobornos y Corrupción. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Enanos del Caos

- **Nombre:** Enanos del Caos
- **ID:** `enanos-del-caos`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sin reglas especiales que afecten al acceso o descuento de los incentivos aquí catalogados.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Líneas hobgoblins | 0-16 | 40.000 | D | AGS |
| Apuñaladores furtivos hobgoblins | 0-2 | 60.000 | DG | AS |
| Defensores enanos del Caos | 0-4 | 70.000 | GS | ADM |
| Forjadores de llamas | 0-2 | 80.000 | GS | ADM |
| Centauros toro | 0-2 | 130.000 | GS | ADM |
| Minotauro | 0-1 | 150.000 | MS | AG |

**Staff:** RR 0-8 a **70.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Gnomos

- **Nombre:** Gnomos
- **ID:** `gnomos`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sin reglas especiales que afecten al acceso o descuento de los incentivos aquí catalogados.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Líneas gnomos | 0-16 | 40.000 | A | DGS |
| Zorros del bosque | 0-2 | 50.000 | A | - |
| Ilusionistas gnomos | 0-2 | 50.000 | AP | DG |
| Domadores de bestias gnomos | 0-2 | 55.000 | A | DGS |
| Hombres árbol del bosque de Altern | 0-2 | 120.000 | S | AGP |

**Staff:** RR 0-8 a **50.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Goblins

- **Nombre:** Goblins
- **ID:** `goblins`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sobornos y Corrupción.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Líneas goblins | 0-16 | 40.000 | AD | GPS |
| Goblin de motosierra | 0-1 | 40.000 | D | AGS |
| Goblin bombardero | 0-1 | 45.000 | DP | AGS |
| Goblin gamberro | 0-1 | 60.000 | AD | GS |
| Goblin planeador | 0-1 | 65.000 | A | DGS |
| Goblin fanático (bola con cadena) | 0-1 | 70.000 | DS | AG |
| Goblin saltarín (pogo) | 0-1 | 75.000 | A | DGS |
| Trolls entrenados | 0-2 | 115.000 | S | AGP |

**Staff:** RR 0-8 a **60.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 50.000 MO | 0-6 | Sobornos y Corrupción: descuento y cupo 0-6. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 80.000 MO | 0-1 | Descuento por Sobornos y Corrupción. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Habitantes del Inframundo

- **Nombre:** Habitantes del Inframundo
- **ID:** `habitantes-del-inframundo`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sobornos y Corrupción.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Líneas goblins | 0-16 | 40.000 | ADM | GPS |
| Líneas snotlings | 0-6 | 15.000 | ADM | G |
| Ratas de clan skaven | 0-3 | 50.000 | DGM | AS |
| Lanzador skaven | 0-1 | 80.000 | GMP | ADS |
| Corredor de alcantarilla skaven | 0-1 | 85.000 | ADGM | S |
| Blitzer skaven | 0-1 | 90.000 | GMS | AD |
| Troll | 0-1 | 115.000 | MS | AGP |
| Ogro rata | 0-1 | 150.000 | MS | AG |

**Staff:** RR 0-8 a **70.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 50.000 MO | 0-6 | Sobornos y Corrupción: descuento y cupo 0-6. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 80.000 MO | 0-1 | Descuento por Sobornos y Corrupción. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- máximo 1 grandullón entre troll y ogro rata.

### Halflings

- **Nombre:** Halflings
- **ID:** `halflings`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sin reglas especiales que afecten al acceso o descuento de los incentivos aquí catalogados.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Aspirantes halflings (líneas) | 0-16 | 30.000 | A | DGS |
| Halflings corpulentos (defensores) | 0-2 | 50.000 | AP | DGS |
| Receptores halflings | 0-2 | 55.000 | A | DGS |
| Hombres árbol del bosque de Altern | 0-2 | 120.000 | S | AGP |

**Staff:** RR 0-8 a **60.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 100.000 MO | 0-1 | Descuento exclusivo para Halflings. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Hombres Lagarto

- **Nombre:** Hombres Lagarto
- **ID:** `hombres-lagarto`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sin reglas especiales que afecten al acceso o descuento de los incentivos aquí catalogados.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Líneas eslizones | 0-16 | 60.000 | A | GDPS |
| Eslizones camaleón (lanzadores) | 0-2 | 70.000 | AP | GDS |
| Defensores saurios | 0-6 | 90.000 | GS | A |
| Kroxigor | 0-1 | 140.000 | S | AG |

**Staff:** RR 0-8 a **70.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Horrores Nigrománticos

- **Nombre:** Horrores Nigrománticos
- **ID:** `horrores-nigromanticos`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Señores de los no muertos.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Líneas zombis | 0-16 | 40.000 | DG | AS |
| Corredores necrófagos | 0-2 | 75.000 | AG | DPS |
| Espectros | 0-2 | 85.000 | GS | AD |
| Gólems de carne | 0-2 | 110.000 | GS | AD |
| Hombres lobo | 0-2 | 120.000 | AG | DPS |

**Staff:** RR 0-8 a **70.000 MO** cada una; apotecario base **no permitido**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | Sí | 100.000 MO | 0-1 | Requiere Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | No | — | 0 | El equipo no puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Humanos

- **Nombre:** Humanos
- **ID:** `humanos`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sin reglas especiales que afecten al acceso o descuento de los incentivos aquí catalogados.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Líneas humanos | 0-16 | 50.000 | G | ADS |
| Aspirantes halflings | 0-3 | 30.000 | A | DGS |
| Receptores humanos | 0-2 | 75.000 | AG | DPS |
| Lanzadores humanos | 0-2 | 75.000 | GP | ADS |
| Blitzers humanos | 0-2 | 85.000 | GS | AD |
| Ogro | 0-1 | 140.000 | S | AG |

**Staff:** RR 0-8 a **50.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Khorne

- **Nombre:** Khorne
- **ID:** `khorne`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sin reglas especiales que afecten al acceso o descuento de los incentivos aquí catalogados.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Merodeadores nacidos de la sangre (líneas) | 0-16 | 50.000 | GM | ADS |
| Khorngors (corredores) | 0-2 | 70.000 | GMS | ADP |
| Buscadores de sangre (defensores) | 0-4 | 105.000 | GMS | AD |
| Engendro de sangre | 0-1 | 160.000 | MS | AG |

**Staff:** RR 0-8 a **60.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### No Muertos

- **Nombre:** No Muertos
- **ID:** `no-muertos`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Señores de los no muertos.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Líneas esqueletos | 0-16 | 40.000 | G | ADS |
| Líneas zombis | 0-16 | 40.000 | DG | AS |
| Corredores necrófagos | 0-2 | 75.000 | AG | DPS |
| Blitzers tumularios | 0-2 | 95.000 | GS | AD |
| Momias | 0-2 | 125.000 | S | AG |

**Staff:** RR 0-8 a **70.000 MO** cada una; apotecario base **no permitido**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | Sí | 100.000 MO | 0-1 | Requiere Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | No | — | 0 | El equipo no puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Nobleza Imperial

- **Nombre:** Nobleza Imperial
- **ID:** `nobleza-imperial`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sin reglas especiales que afecten al acceso o descuento de los incentivos aquí catalogados.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Sirvientes imperiales (líneas) | 0-16 | 45.000 | G | AS |
| Lanzadores imperiales | 0-2 | 75.000 | GP | AS |
| Guardaespaldas | 0-4 | 85.000 | GS | A |
| Blitzers nobles | 0-2 | 90.000 | AG | PS |
| Ogro | 0-1 | 140.000 | S | AG |

**Staff:** RR 0-8 a **60.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Nurgle

- **Nombre:** Nurgle
- **ID:** `nurgle`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Favoured of Nurgle.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Putrefactos (líneas) | 0-16 | 40.000 | DGM | S |
| Pestigors (corredores) | 0-2 | 70.000 | GMS | ADP |
| Hinchados (defensores) | 0-4 | 110.000 | GMS | AD |
| Engendro pútrido | 0-1 | 140.000 | S | DGM |

**Staff:** RR 0-8 a **60.000 MO** cada una; apotecario base **no permitido**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | Sí | 100.000 MO | 0-1 | Elegible por Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | No | — | 0 | El equipo no puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Nórdicos

- **Nombre:** Nórdicos
- **ID:** `nordicos`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sin reglas especiales que afecten al acceso o descuento de los incentivos aquí catalogados.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Saqueadores nórdicos (líneas) | 0-16 | 50.000 | G | APS |
| Jabalíes cerveceros | 0-2 | 20.000 | A | - |
| Berserkers nórdicos (blitzers) | 0-2 | 90.000 | GS | AP |
| Valquirias | 0-2 | 95.000 | AGP | S |
| Ulfwereners | 0-2 | 105.000 | GS | A |
| Yhetee | 0-1 | 140.000 | S | AG |

**Staff:** RR 0-8 a **60.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Ogros

- **Nombre:** Ogros
- **ID:** `ogros`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Líneas baratos.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Líneas gnoblars | 0-16 | 15.000 | AD | G |
| Ogros defensores | 0-5 | 140.000 | S | ADGP |
| Ogro pateagnoblars | 0-1 | 145.000 | PS | ADG |

**Staff:** RR 0-8 a **70.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | Sí | 150.000 MO | 0-1 | Solo equipos con Líneas baratos; pueden superar temporalmente 16 jugadores. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Orcos

- **Nombre:** Orcos
- **ID:** `orcos`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sin reglas especiales que afecten al acceso o descuento de los incentivos aquí catalogados.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Líneas orcos | 0-16 | 50.000 | GS | AD |
| Líneas goblins | 0-4 | 40.000 | AD | GPS |
| Lanzadores orcos | 0-2 | 75.000 | GP | ADS |
| Blitzers orcos | 0-2 | 85.000 | GS | AD |
| Orcos grandotes (defensores) | 0-2 | 95.000 | GS | AD |
| Troll | 0-1 | 115.000 | S | AGP |

**Staff:** RR 0-8 a **60.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Orcos Negros

- **Nombre:** Orcos Negros
- **ID:** `orcos-negros`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sobornos y Corrupción.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Goblins matones (líneas) | 0-16 | 45.000 | AD | GPS |
| Orcos negros (defensores) | 0-6 | 90.000 | GS | AD |
| Troll entrenado | 0-1 | 115.000 | S | AGP |

**Staff:** RR 0-8 a **60.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 50.000 MO | 0-6 | Sobornos y Corrupción: descuento y cupo 0-6. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 80.000 MO | 0-1 | Descuento por Sobornos y Corrupción. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Renegados del Caos

- **Nombre:** Renegados del Caos
- **ID:** `renegados-del-caos`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Favoured of Nurgle opcional; requiere selección de alineamiento.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Renegados humanos (líneas) | 0-16 | 50.000 | DGM | AS |
| Renegado goblin | 0-1 | 40.000 | ADM | GP |
| Renegado orco | 0-1 | 50.000 | DGM | AS |
| Renegado skaven | 0-1 | 50.000 | DGM | AS |
| Renegado elfo oscuro | 0-1 | 65.000 | ADGM | S |
| Lanzador humano renegado | 0-1 | 75.000 | DGMP | AS |
| Troll | 0-1 | 115.000 | S | AGMP |
| Ogro | 0-1 | 140.000 | S | AGM |
| Minotauro | 0-1 | 150.000 | S | AGM |
| Ogro rata | 0-1 | 150.000 | S | AG |

**Staff:** RR 0-8 a **70.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | Condicionado | 100.000 MO | 0-1 | Solo si elige alineamiento Favoured of Nurgle; no concederlo de forma automática. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- máximo 3 grandullones entre troll, ogro, minotauro y ogro rata.

### Reyes Funerarios de Khemri

- **Nombre:** Reyes Funerarios de Khemri
- **ID:** `reyes-funerarios-de-khemri`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Señores de los no muertos.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Líneas esqueletos | 0-16 | 40.000 | G | ADS |
| Lanzadores de los Reyes Funerarios | 0-2 | 65.000 | GP | ADS |
| Blitzers de los Reyes Funerarios | 0-2 | 85.000 | GS | AD |
| Guardianes de la tumba | 0-4 | 115.000 | S | AG |

**Staff:** RR 0-8 a **60.000 MO** cada una; apotecario base **no permitido**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | Sí | 100.000 MO | 0-1 | Requiere Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | No | — | 0 | El equipo no puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Skaven

- **Nombre:** Skaven
- **ID:** `skaven`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sin reglas especiales que afecten al acceso o descuento de los incentivos aquí catalogados.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Ratas de clan skaven (líneas) | 0-16 | 50.000 | DG | AMS |
| Lanzadores skaven | 0-2 | 80.000 | GP | ADMS |
| Corredores de alcantarilla | 0-2 | 85.000 | ADG | MS |
| Blitzers skaven | 0-2 | 90.000 | GS | ADM |
| Ogro rata | 0-1 | 150.000 | S | AGM |

**Staff:** RR 0-8 a **50.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Slann

- **Nombre:** Slann
- **ID:** `slann`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sin reglas especiales que afecten al acceso o descuento de los incentivos aquí catalogados.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Líneas slann | 0-16 | 60.000 | G | AS |
| Receptores slann | 0-2 | 80.000 | AG | PS |
| Blitzers slann | 0-2 | 100.000 | AGS | P |
| Kroxigor | 0-1 | 140.000 | S | AG |

**Staff:** RR 0-8 a **50.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Snotlings

- **Nombre:** Snotlings
- **ID:** `snotlings`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sobornos y Corrupción; Líneas baratos.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Líneas snotlings | 0-16 | 15.000 | AD | G |
| Saltarines snotlings | 0-2 | 20.000 | AD | G |
| Corredores snotlings con zancos | 0-2 | 20.000 | AD | G |
| Lanzadores de hongos | 0-2 | 30.000 | ADP | G |
| Carromatos de bombeo | 0-2 | 100.000 | DS | AG |
| Trolls entrenados | 0-2 | 115.000 | S | AGP |

**Staff:** RR 0-8 a **70.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 50.000 MO | 0-6 | Sobornos y Corrupción: descuento y cupo 0-6. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | Sí | 150.000 MO | 0-1 | Solo equipos con Líneas baratos; pueden superar temporalmente 16 jugadores. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 80.000 MO | 0-1 | Descuento por Sobornos y Corrupción. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Unión Élfica

- **Nombre:** Unión Élfica
- **ID:** `union-elfica`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Sin reglas especiales que afecten al acceso o descuento de los incentivos aquí catalogados.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Líneas elfos | 0-16 | 65.000 | AG | S |
| Lanzadores elfos | 0-2 | 75.000 | AGP | S |
| Receptores elfos | 0-2 | 100.000 | AG | S |
| Blitzers elfos | 0-2 | 115.000 | AG | PS |

**Staff:** RR 0-8 a **50.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | No | — | 0 | Sin Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.

### Vampiros

- **Nombre:** Vampiros
- **ID:** `vampiros`
- **Tier:** según última tabla oficial BB2025 vigente (sin tier específico de torneo).
- **Presupuesto inicial de liga:** normalmente 1.000.000 MO; se adapta a la modalidad/comisario.
- **SPP / Skill Gold:** liga: progresión ordinaria de BB2025 mediante SPP; **no hay Skill Gold de Eurobowl**.
- **Reglas especiales que condicionan incentivos:** Señores de los no muertos.

**Jugadores permitidos, límites por posición, costes y habilidades:** solo las posiciones de la tabla, con un máximo de **16 jugadores** en la plantilla.

| Jugador permitido (posición) | Límite | Coste (MO) | Primarias | Secundarias |
|---|---:|---:|:---:|:---:|
| Siervos humanos (líneas) | 0-16 | 40.000 | G | AS |
| Corredores vampiros | 0-2 | 100.000 | AG | PS |
| Lanzadores vampiros | 0-2 | 110.000 | AGP | S |
| Blitzers vampiros | 0-2 | 110.000 | AGS | - |
| Vargheist | 0-1 | 150.000 | S | AG |

**Staff:** RR 0-8 a **60.000 MO** cada una; apotecario base **0-1, 50.000 MO**; ayudantes de entrenador 0-6 a **10.000 MO**; animadoras 0-6 a **10.000 MO**; hinchas dedicados 0-3 a **5.000 MO**.

**Habilidades:** [72 habilidades BB2025 clasificadas en seis categorías](#catálogo-de-habilidades-bb2025-agrupadas-por-categoría), elegibles según las columnas Primarias/Secundarias de cada posición. En liga se obtienen según las reglas de progresión ordinarias.

**Incentivos permitidos — reglas BB2025 (costes y límites por raza):**

| Incentivo / ID | Estado | Precio por unidad | Máximo | Particularidades |
|---|:---:|---:|:---:|---|
| Plegarias a Nuffle (`prayers-to-nuffle`) | Sí | 10.000 MO | 0-3 | — |
| Ayudantes a tiempo parcial (`part-time-assistant-coaches`) | Sí | 20.000 MO | 0-5 | No es el staff permanente de 10.000 MO. |
| Animadoras de agencia (`temp-agency-cheerleaders`) | Sí | 5.000 MO | 0-5 | No son las animadoras permanentes de 10.000 MO. |
| Mascota del equipo (`team-mascot`) | Sí | 25.000 MO | 0-1 | — |
| Mago del clima (`weather-mage`) | Sí | 25.000 MO | 0-1 | — |
| Barriles Blitzer’s Best (`blitzers-best-kegs`) | Sí | 50.000 MO | 0-2 | — |
| Sobornos (`bribes`) | Sí | 100.000 MO | 0-3 | Cupo normal. |
| Entrenamientos adicionales (`extra-team-training`) | Sí | 100.000 MO | 0-8 | — |
| Ayudante de la morgue (`mortuary-assistant`) | Sí | 100.000 MO | 0-1 | Requiere Señores de los no muertos. |
| Médico de la Peste (`plague-doctor`) | No | — | 0 | Sin Favoured of Nurgle. |
| Novatos alborotadores (`riotous-rookies`) | No | — | 0 | Sin Líneas baratos. |
| Apotecarios errantes (`wandering-apothecary`) | Sí | 100.000 MO | 0-2 | El equipo puede contratar apotecario. |
| Chef maestro halfling (`halfling-master-chef`) | Sí | 300.000 MO | 0-1 | Tarifa general. |
| Árbitro amañado: Dodgy League Rep (`biased-referee-dodgy`) | Sí | 120.000 MO | 0-1 | Solo Dodgy League Rep en el catálogo base. |
| Personal técnico infame: Josef Bugman (`infamous-coaching-staff-josef`) | Sí | 100.000 MO | 0-1 personal técnico infame | Josef Bugman como técnico impide a la vez ficharlo como estrella. |
| Mercenarios (`mercenary-players`) | Sí | Posición +30.000 MO (+50.000 MO con 1 primaria) | 0-3 | No superar el límite del tipo de jugador; lleva Solitario (4+). |
| Jugadores estrella (`star-players`) | Sí | Variable según ficha | 0-2 | Validar liga elegida, Plays For, coste, posibles pares y cupos del roster. |
| Mago deportivo (`sports-wizard`) | Sí | 150.000 MO | 0-1 mago | — |

**Excluidos en el reglamento base:** ninguno de los incentivos básicos por defecto; el comisario u organizador puede imponer restricciones adicionales. Los incentivos de suplementos no se incorporan automáticamente.

Referencia: [tabla normalizada de incentivos y condiciones](#catálogo-de-incentivos-costes-y-límites-por-raza).


**Jugadores estrella:** pueden contratarse como incentivo en BB2025 hasta 0-2, con coste variable por ficha, `Plays For` y liga elegida; máximo 16 jugadores. La elección de liga y alineamiento es única cuando la raza ofrece alternativas.

**Restricciones especiales de roster:**

- Aplicar los límites por posición y cualquier restricción especial del roster oficial BB2025.
