# Catálogo de posiciones por equipo

Referencia de las **32 plantillas del catálogo general** y sus **169 posiciones**. Comprobación de datos: **2026-11-29**. Aquí «pieza» significa una posición de plantilla; se excluyen personal, incentivos y estrellas.

El catálogo general incluye Garrapatos, disponible únicamente en el reglamento estándar `bb2025-default`; no está disponible en los catálogos de competición EuroBowl 2026 ni World Cup 2027, que contienen 31 equipos cada uno.

## Cómo leer las tablas

- **Máx.**: máximo individual de esa posición en la plantilla. Pueden existir límites de plantilla o restricciones compartidas adicionales; esta referencia no los enumera.
- **Coste**: coste de un jugador en monedas de oro.
- **Habilidades iniciales**: nombres tal como aparecen en el catálogo, incluidos rasgos; no son acceso para comprar habilidades.
- **Primaria / Secundaria**: categorías de acceso a habilidades. `Ninguna` indica un conjunto vacío y resuelto; `No resuelto` indica que el catálogo no ha podido resolver el acceso y mantiene ambos conjuntos vacíos.
- Abreviaturas según el catálogo de la aplicación: **A** = Agilidad, **D** = Triquiñuelas, **G** = Generales, **M** = Mutaciones, **P** = Pase, **S** = Fuerza. Los nombres de categoría son las etiquetas de la interfaz.

## Fuentes

- [Catálogo y filas de acceso ordenadas](src/data/teams.ts): posiciones, valores y acceso efectivo por equipo.
- [Tipos de plantilla](src/types/roster.ts): estructura de las posiciones y sus campos.
- [Etiquetas de categorías de la interfaz](src/components/SkillSelection.vue).
- [Plan de Garrapatos](specs/012-add-garrapatos-team/plan.md) y [especificación](specs/012-add-garrapatos-team/spec.md): alcance y procedencia de la incorporación.

## Equipos

### Alianza del Viejo Mundo

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Línea humano | 16 | 50.000 | Ninguna | G | A, S |
| Aspirante halfling | 3 | 30.000 | Escurridizo, Esquivar, Humanoide Bala | A | G, S |
| Receptor humano | 1 | 75.000 | Atrapar, Esquivar | A, G | P, S |
| Línea enana | 3 | 70.000 | Cabeza dura, Placaje, Romper defensas | D, G | S |
| Lanzador humano | 1 | 75.000 | Manos seguras, Pasar | G, P | A, S |
| Corredor enano | 1 | 80.000 | Cabeza dura, Esprintar, Manos seguras | G, P | A, S |
| Blitzer humano | 1 | 85.000 | Placaje defensivo, Placar | G, S | A |
| Blitzer enano | 1 | 100.000 | Cabeza dura, Placaje defensivo, Placaje heroico, Placar | G, S | P |
| Matatroll enano | 1 | 95.000 | Agallas, Cabeza dura, Furia, Odio (Troll), Placar | G, S | A |
| Ogro | 1 | 140.000 | Cabeza dura, Estúpido, Golpe mortífero, Lanzar compañero, Solitario (3+) | S | A, G |
| Hombre árbol del bosque de Altern | 1 | 120.000 | Brazo fuerte, Cabeza dura, Echar raíces, Golpe mortífero, Lanzar compañero, ¡Tronco va!, Mantenerse firme | S | A, G, P |

### Altos Elfos

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Línea de alto elfo | 16 | 65.000 | Ninguna | A, G | S |
| Guerrero Fénix (lanzador) | 2 | 90.000 | Pase seguro, Parte Nubes, Pasar | A, G, P | S |
| Príncipe Dragón (blitzer) | 2 | 110.000 | Placar, Equilibrio firme, El balón es mío | A, G | S |
| León Blanco (blitzer) | 2 | 110.000 | Garras, Forcejear | A, G | P, S |

### Amazonas

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Guerrera Águila (línea) | 16 | 50.000 | Esquivar | G | A, S |
| Guerrera Pitón (lanzadora) | 2 | 80.000 | Atento al balón, Esquivar, Pasar, Pase seguro | G, P | A, S |
| Guerrera Piraña (blitzer) | 2 | 90.000 | Atacar y huir, En pie de un salto, Esquivar | A, G | S |
| Guerrera Jaguar (defensora) | 2 | 110.000 | Esquivar, Romper defensas | G, S | A |

### Bretonianos

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Escudero bretoniano (línea) | 16 | 50.000 | Forcejear | G | A, S |
| Caballero receptor | 2 | 85.000 | Agallas, Atrapar, Nervios de acero | A, G | S |
| Caballero lanzador | 2 | 80.000 | Agallas, Nervios de acero, Pasar | G, P | A, S |
| Caballero del Grial (blitzer) | 2 | 95.000 | Agallas, Equilibrio firme, Placar | G, S | A |

### Elegidos del Caos

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Hombre bestia (línea) | 16 | 55.000 | Cabeza dura, Cuernos | G, M | A, D, P, S |
| Elegido del Caos (defensor) | 4 | 100.000 | Llave de brazo | G, M, S | A, D |
| Troll | 1 | 115.000 | Golpe mortífero, Regeneración, Lanzar compañero, Solitario (4+), Proyectil de vómito, Realmente estúpido, Siempre hambriento | M, S | A, G, P |
| Ogro | 1 | 140.000 | Cabeza dura, Estúpido, Golpe mortífero, Lanzar compañero, Solitario (3+) | M, S | A, G |
| Minotauro | 1 | 150.000 | Cabeza dura, Cuernos, Furia, Golpe mortífero, Ira descontrolada, Solitario (4+) | M, S | A, G |

### Elfos Oscuros

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Línea de elfo oscuro | 16 | 65.000 | Ninguna | A, G | D, S |
| Corredor elfo oscuro | 2 | 80.000 | Pase precipitado, Patada de despeje | A, G, P | D, S |
| Asesino elfo oscuro | 2 | 90.000 | Apuñalar, Atacar y huir, Perseguir | A, D | G, S |
| Blitzer elfo oscuro | 2 | 105.000 | Placar | A, G | D, P, S |
| Elfa bruja | 2 | 110.000 | En pie de un salto, Esquivar, Furia | A, G | D, S |

### Elfos Silvanos

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Línea de elfo silvano | 16 | 65.000 | Ninguna | A, G | S |
| Lanzador elfo silvano | 2 | 85.000 | Pasar, Proteger el cuero | A, G, P | S |
| Receptor elfo silvano | 2 | 90.000 | Atrapar, Esprintar, Esquivar | A, G | P, S |
| Bailarín guerrero | 2 | 130.000 | Esquivar, Placar, Saltar | A, G | P, S |
| Hombre árbol del bosque de Loren | 1 | 120.000 | Brazo fuerte, Cabeza dura, Echar raíces, Golpe mortífero, Lanzar compañero, Mantenerse firme, Solitario (4+) | S | A, G, P |

### Enanos

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Línea enana | 16 | 70.000 | Cabeza dura, Placaje, Romper defensas | D, G | S |
| Corredor enano | 2 | 80.000 | Cabeza dura, Esprintar, Manos seguras | G, P | A, S |
| Blitzer enano | 2 | 100.000 | Cabeza dura, Placaje defensivo, Placaje heroico, Placar | G, S | P |
| Matatroll | 2 | 95.000 | Agallas, Cabeza dura, Furia, Odio (Troll), Placar | G, S | D |
| Apisonadora de la muerte | 1 | 170.000 | Abrirse paso, Arma secreta, El balón ni verlo, Imparable, Golpe mortífero, Jugar sucio, Mantenerse firme, Solitario (4+) | D, S | G |

### Enanos del Caos

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Línea hobgoblin | 16 | 40.000 | Ninguna | D | A, G, S |
| Apuñalador furtivo hobgoblin | 2 | 60.000 | Apuñalar, Perseguir | D, G | A, S |
| Defensor enano del Caos | 4 | 70.000 | Cabeza dura, Piel férrea, Placar | G, S | A, D, M |
| Forjador de llamas | 2 | 80.000 | Cabeza dura, Exhalar fuego, Luchador, Presencia perturbadora | G, S | A, D, M |
| Centauro toro | 2 | 130.000 | Cabeza dura, Esprintar, Pies firmes, Tembloroso | G, S | A, D, M |
| Minotauro | 1 | 150.000 | Cabeza dura, Cuernos, Furia, Golpe mortífero, Ira descontrolada, Solitario (4+) | M, S | A, G |

### Gnomos

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Línea gnomo | 16 | 40.000 | En pie de un salto, Escurridizo, Forcejear, Humanoide bala | A | D, G, S |
| Zorro del bosque | 2 | 50.000 | Echarse a un lado, Esquivar, El balón es mío, Escurridizo | No resuelto | No resuelto |
| Ilusionista gnomo | 2 | 50.000 | En pie de un salto, Escurridizo, Forcejear, Embustero | A, P | D, G |
| Domador de bestias gnomo | 2 | 55.000 | En pie de un salto, Escurridizo, Forcejear, Defensa | A | D, G, S |
| Hombre árbol del bosque de Altern | 2 | 120.000 | Brazo fuerte, Cabeza dura, Echar raíces, Golpe mortífero, Lanzar compañero, ¡Tronco va!, Mantenerse firme | S | A, G, P |

### Goblins

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Línea goblin | 16 | 40.000 | Escurridizo, Esquivar, Humanoide bala | A, D | G, P, S |
| Goblin de motosierra | 1 | 40.000 | Arma secreta, Escurridizo, El balón ni verlo, Motosierra | D | A, G, S |
| Goblin bombardero | 1 | 45.000 | Escurridizo, Esquivar, Arma secreta, Bombardero | D, P | A, G, S |
| Goblin gamberro | 1 | 60.000 | Escurridizo, Esquivar, Humanoide bala, Jugar sucio, Presencia perturbadora, Provocar | A, D | G, S |
| Goblin planeador | 1 | 65.000 | Escurridizo, Esquivar, Humanoide bala, Planear | A | D, G, S |
| Goblin fanático (bola con cadena) | 1 | 70.000 | Arma secreta, Bola con cadena, El balón ni verlo, Escurridizo | D, S | A, G |
| Goblin saltarín (pogo) | 1 | 75.000 | Escurridizo, Esquivar, Pogo saltarín | A | D, G, S |
| Troll entrenado | 2 | 115.000 | Golpe mortífero, Regeneración, Lanzar compañero, Solitario (4+), Proyectil de vómito, Realmente estúpido, Siempre hambriento | S | A, G, P |

### Halflings

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Aspirante halfling (línea) | 16 | 30.000 | Escurridizo, Esquivar, Humanoide Bala | A | D, G, S |
| Halfling corpulento (defensor) | 2 | 50.000 | Escurridizo, Esquivar, Zafarse | A, P | D, G, S |
| Receptor halfling | 2 | 55.000 | Escurridizo, Esquivar, Esprintar, Humanoide bala, Atrapar | A | D, G, S |
| Hombre árbol del bosque de Altern | 2 | 120.000 | Brazo fuerte, Cabeza dura, Echar raíces, Golpe mortífero, Lanzar compañero, ¡Tronco va!, Mantenerse firme | S | A, G, P |

### Habitantes del Inframundo

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Línea goblin | 16 | 40.000 | Escurridizo, Esquivar, Humanoide bala | A, D, M | G, P, S |
| Línea snotling | 6 | 15.000 | Canijo, Echarse a un lado, Escurridizo, Esquivar, Humanoide Bala, Insignificante | A, D, M | G |
| Rata de clan skaven | 3 | 50.000 | Animosidad (Goblin) | D, G, M | A, S |
| Lanzador skaven | 1 | 80.000 | Animosidad (Goblin), Manos seguras, Pasar | G, M, P | A, D, S |
| Corredor de alcantarilla skaven | 1 | 85.000 | Animosidad (Goblin), Apuñalar, Esquivar | A, D, G, M | S |
| Blitzer skaven | 1 | 90.000 | Animosidad (Goblin), Placar, Robar balón | G, M, S | A, D |
| Troll | 1 | 115.000 | Golpe mortífero, Regeneración, Lanzar compañero, Solitario (4+), Proyectil de vómito, Realmente estúpido, Siempre hambriento | M, S | A, G, P |
| Ogro rata | 1 | 150.000 | Cola prensil, Ferocidad animal, Furia, Golpe mortífero, Solitario (4+) | M, S | A, G |

### Hombres Lagarto

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Línea eslizón | 16 | 60.000 | Escurridizo, Esquivar | A | D, G, P, S |
| Eslizón camaleón (lanzador) | 2 | 70.000 | Escurridizo, Esquivar, Perseguir, Atento al balón | A, P | D, G, S |
| Defensor saurio | 6 | 90.000 | Imparable, Tembloroso | G, S | A |
| Kroxigor | 1 | 140.000 | Cabeza dura, Cola prensil, Estúpido, Golpe mortífero, Solitario (4+) | S | A, G |

### Horrores Nigrománticos

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Línea zombi | 16 | 40.000 | Piquete de ojos, Regeneración, Tembloroso | D, G | A, S |
| Corredor necrófago | 2 | 75.000 | Esquivar, Regeneración | A, G | D, P, S |
| Espectro | 2 | 85.000 | Apariencia asquerosa, Placar, Echarse a un lado, Regeneración, El balón ni verlo | G, S | A, D |
| Gólem de carne | 2 | 110.000 | Cabeza dura, Mantenerse firme, Regeneración, Tembloroso | G, S | A, D |
| Hombre lobo | 2 | 120.000 | Furia, Garras, Regeneración | A, G | D, P, S |

### Humanos

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Línea humana | 16 | 50.000 | Ninguna | G | A, D, S |
| Aspirante halfling | 3 | 30.000 | Escurridizo, Esquivar, Humanoide Bala | A | D, G, S |
| Receptor humano | 2 | 75.000 | Atrapar, Esquivar | A, G | D, P, S |
| Lanzador humano | 2 | 75.000 | Manos seguras, Pasar | G, P | A, D, S |
| Blitzer humano | 2 | 85.000 | Placar, Placaje defensivo | G, S | A, D |
| Ogro | 1 | 140.000 | Cabeza dura, Estúpido, Golpe mortífero, Lanzar compañero, Solitario (3+) | S | A, G |

### Khorne

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Merodeador nacido de la sangre (línea) | 16 | 50.000 | Furia | G, M | A, D, S |
| Khorngor (corredor) | 2 | 70.000 | Cabeza dura, En pie de un salto, Cuernos, Imparable | G, M, S | A, D, P |
| Buscador de sangre (defensor) | 4 | 105.000 | Furia | G, M, S | A, D |
| Engendro de sangre | 1 | 160.000 | Furia, Garras, Golpe mortífero, Ira descontrolada, Solitario (4+) | M, S | A, G |

### Nobleza Imperial

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Sirviente imperial (línea) | 16 | 45.000 | Zafarse | G | A, S |
| Lanzador imperial | 2 | 75.000 | Pasar, Pasar y seguir, Profesional | G, P | A, S |
| Guardaespaldas | 4 | 85.000 | Forcejear, Mantenerse firme | G, S | A |
| Blitzer noble | 2 | 90.000 | Atrapar, Placar, Profesional | A, G | P, S |
| Ogro | 1 | 140.000 | Cabeza dura, Estúpido, Golpe mortífero, Lanzar compañero, Solitario (3+) | S | A, G |

### No Muertos

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Línea esqueleto | 16 | 40.000 | Cabeza dura, Regeneración | G | A, D, S |
| Línea zombi | 16 | 40.000 | Piquete de ojos, Regeneración, Tembloroso | D, G | A, S |
| Corredor necrófago | 2 | 75.000 | Esquivar, Regeneración | A, G | D, P, S |
| Blitzer tumulario | 2 | 95.000 | Cabeza dura, Placaje defensivo, Placar, Regeneración | G, S | A, D |
| Momia | 2 | 125.000 | Golpe mortífero, Regeneración | S | A, G |

### Nórdicos

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Saqueador nórdico (línea) | 16 | 50.000 | Borracho, Cabeza dura, Placar, Tembloroso | G | A, P, S |
| Jabalí cervecero | 2 | 20.000 | Canijo, El balón ni verlo, Escurridizo, Esquivar, Levantar compañero | No resuelto | No resuelto |
| Berserker nórdico (blitzer) | 2 | 90.000 | En pie de un salto, Furia, Placar | G, S | A, P |
| Valquiria | 2 | 95.000 | Agallas, Atrapar, Pasar, Robar balón | A, G, P | S |
| Ulfwerener | 2 | 105.000 | Furia, Tembloroso, Garras, Ira descontrolada | G, S | A |
| Yhetee | 1 | 140.000 | Furia, Garras, Ira descontrolada, Presencia Perturbadora, Solitario (4+) | S | A, G |

### Nurgle

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Putrefacto (línea) | 16 | 40.000 | Descomposición, Infectado | D, G, M | S |
| Pestigor (corredor) | 2 | 70.000 | Cabeza dura, Equilibrio firme, Cuernos, Infectado, Regeneración | G, M, S | A, D, P |
| Hinchado (defensor) | 4 | 110.000 | Apariencia asquerosa, Infectado, Mantenerse firme, Regeneración, Presencia perturbadora, Tembloroso | G, M, S | A, D |
| Engendro pútrido | 1 | 140.000 | Apariencia asquerosa, Infectado, Golpe mortífero, Regeneración, Levantar compañero, Presencia perturbadora, Realmente estúpido, Tentáculos, Solitario (4+) | S | D, G, M |

### Ogros

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Línea gnoblar | 16 | 15.000 | Canijo, Echarse a un lado, Escurridizo, Esquivar, Humanoide Bala | A, D | G |
| Ogro defensor | 5 | 140.000 | Cabeza dura, Estúpido, Lanzar compañero, Golpe mortífero | S | A, D, G, P |
| Ogro pateagnoblar | 1 | 145.000 | Cabeza dura, Estúpido, Chutar compañero, Golpe mortífero | P, S | A, D, G |

### Orcos

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Línea orca | 16 | 50.000 | Ninguna | G, S | A, D |
| Línea goblin | 4 | 40.000 | Escurridizo, Esquivar, Humanoide bala | A, D | G, P, S |
| Lanzador orco | 2 | 75.000 | Manos seguras, Pasar | G, P | A, D, S |
| Blitzer orco | 2 | 85.000 | Abrirse paso, Placar | G, S | A, D |
| Orco grandote (defensor) | 2 | 95.000 | Cabeza dura, Golpe mortífero, Provocar, Tembloroso | G, S | A, D |
| Troll | 1 | 115.000 | Golpe mortífero, Regeneración, Lanzar compañero, Solitario (4+), Proyectil de vómito, Realmente estúpido, Siempre hambriento | S | A, G, P |

### Orcos Negros

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Goblin matón (línea) | 16 | 45.000 | Cabeza dura, Escurridizo, Esquivar, Humanoide bala | A, D | G, P, S |
| Orco negro (defensor) | 6 | 90.000 | Apartar, Luchador | G, S | A, D |
| Troll entrenado | 1 | 115.000 | Golpe mortífero, Regeneración, Lanzar compañero, Proyectil de vómito, Realmente estúpido, Siempre hambriento | S | A, G, P |

### Renegados del Caos

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Renegado humano (línea) | 16 | 50.000 | Animosidad (Todos) | D, G, M | A, S |
| Renegado goblin | 1 | 40.000 | Animosidad (Todos), Escurridizo, Esquivar, Humanoide Bala | A, D, M | G, P |
| Renegado orco | 1 | 50.000 | Animosidad (Todos) | D, G, M | A, S |
| Renegado skaven | 1 | 50.000 | Animosidad (Todos) | D, G, M | A, S |
| Renegado elfo oscuro | 1 | 65.000 | Animosidad (Todos) | A, D, G, M | S |
| Lanzador humano renegado | 1 | 75.000 | Animosidad (Todos), Manos seguras, Pasar | D, G, M, P | A, S |
| Troll | 1 | 115.000 | Golpe mortífero, Regeneración, Lanzar compañero, Solitario (4+), Proyectil de vómito, Realmente estúpido, Siempre hambriento | S | A, G, M, P |
| Ogro | 1 | 140.000 | Cabeza dura, Estúpido, Golpe mortífero, Lanzar compañero, Solitario (3+) | S | A, G, M |
| Minotauro | 1 | 150.000 | Cabeza dura, Cuernos, Furia, Golpe mortífero, Ira descontrolada, Solitario (4+) | S | A, G, M |
| Ogro rata | 1 | 150.000 | Cola prensil, Ferocidad animal, Furia, Golpe mortífero, Solitario (4+) | S | A, G, M |

### Reyes Funerarios de Khemri

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Línea esqueleto | 16 | 40.000 | Cabeza dura, Regeneración | G | A, D, S |
| Lanzador de los Reyes Funerarios | 2 | 65.000 | Cabeza dura, Manos seguras, Pasar, Regeneración | G, P | A, D, S |
| Blitzer de los Reyes Funerarios | 2 | 85.000 | Cabeza dura, Placar, Regeneración | G, S | A, D |
| Guardián de la tumba | 4 | 115.000 | Descomposición, Luchador, Regeneración | S | A, G |

### Skaven

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Rata de clan skaven (línea) | 16 | 50.000 | Animosidad (Goblin) | D, G | A, M, S |
| Lanzador skaven | 2 | 80.000 | Manos seguras, Pasar | G, P | A, D, M, S |
| Corredor de alcantarilla | 2 | 85.000 | Apuñalar, Esquivar | A, D, G | M, S |
| Blitzer skaven | 2 | 90.000 | Placar, Robar balón | G, S | A, D, M |
| Ogro rata | 1 | 150.000 | Cola prensil, Ferocidad animal, Furia, Golpe mortífero, Solitario (4+) | S | A, G, M |

### Slann

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Línea slann | 16 | 60.000 | Pogo saltarín | G | A, S |
| Receptor slann | 2 | 80.000 | Atento al balón, Pogo saltarín, Recepción heroica, Piernas muy largas | A, G | P, S |
| Blitzer slann | 2 | 100.000 | Placaje heroico, Atacar y huir, En pie de un salto, Pogo saltarín | A, G, S | P |
| Kroxigor | 1 | 140.000 | Cabeza dura, Cola prensil, Estúpido, Golpe mortífero, Solitario (4+) | S | A, G |

### Snotlings

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Línea snotling | 16 | 15.000 | Canijo, Echarse a un lado, Escurridizo, Esquivar, Humanoide Bala, Insignificante | A, D | G |
| Saltarín snotling | 2 | 20.000 | Echarse a un lado, Escurridizo, Esquivar, Humanoide bala, Pogo saltarín | A, D | G |
| Corredor snotling con zancos | 2 | 20.000 | Echarse a un lado, Escurridizo, Esquivar, Humanoide bala, Esprintar | A, D | G |
| Lanzador de hongos | 2 | 30.000 | Canijo, Echarse a un lado, Escurridizo, Esquivar, Humanoide bala, Arma secreta, Bombardero | A, D, P | G |
| Carromato de bombeo | 2 | 100.000 | Golpe mortífero, Imparable, Mantenerse firme, Jugar sucio, Realmente estúpido | D, S | A, G |
| Troll entrenado | 2 | 115.000 | Golpe mortífero, Regeneración, Lanzar compañero, Solitario (4+), Proyectil de vómito, Realmente estúpido, Siempre hambriento | S | A, G, P |

### Unión Élfica

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Línea elfa | 16 | 65.000 | Dejada | A, G | S |
| Lanzador elfo | 2 | 75.000 | Pasar, Pase a lo loco | A, G, P | S |
| Receptor elfo | 2 | 100.000 | Atrapar, Nervios de acero, Recepción heroica | A, G | S |
| Blitzer elfo | 2 | 115.000 | Echarse a un lado, Placar | A, G | P, S |

### Vampiros

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Siervo humano (línea) | 16 | 40.000 | Ninguna | G | A, S |
| Corredor vampiro | 2 | 100.000 | Mirada hipnótica, Regeneración, Sed de Sangre (2+) | A, G | P, S |
| Lanzador vampiro | 2 | 110.000 | Mirada hipnótica, Regeneración, Pasar, Sed de Sangre (2+) | A, G, P | S |
| Blitzer vampiro | 2 | 110.000 | Mirada hipnótica, Regeneración, Imparable, Sed de Sangre (3+) | No resuelto | No resuelto |
| Vargheist | 1 | 150.000 | Furia, Garras, Regeneración, Sed de Sangre (3+), Solitario (4+) | S | A, G |

### Garrapatos

| Posición | Máx. | Coste (mo) | Habilidades iniciales | Primaria | Secundaria |
|---|---:|---:|---|---|---|
| Línea goblin nocturno | 16 | 45.000 | Esquivar, Humanoide bala, Perseguir, Escurridizo, Provocar | A, D | G, P, S |
| Pastor de garrapatos | 2 | 55.000 | Esquivar, Presencia perturbadora, Zafarse, Domador de Garrapatos, Escurridizo | A, D | G, P, S |
| Jinete de garrapato | 2 | 80.000 | Esquivar, En pie de un salto, Boca monstruosa, Pogo saltarín, Furia Garrapatera | A, D | G, P, S |
| Domador de garrapatos | 2 | 70.000 | Bola con cadena, El balón ni verlo, Furia Garrapatera, Escurridizo | D, S | A, G |
| Garrapato cavernícola | 2 | 85.000 | Furia, En pie de un salto, Boca monstruosa, El balón ni verlo, Pogo saltarín, Furia Garrapatera | Ninguna | A, D, G, S |
| Troll entrenado | 1 | 115.000 | Golpe mortífero, Regeneración, Lanzar compañero, Proyectil de vómito, Realmente estúpido, Siempre hambriento | S | A, G, P |
