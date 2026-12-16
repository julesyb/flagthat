import type { FactText } from '../factPool/types';

// Translations of the fact pool, keyed by fact id. See ../factPool for the English source.
export const factTextEs: Record<string, FactText> = {
  // ─── flags ───
  nepal_shape: {
    q: '¿Qué país tiene la única bandera nacional que no es un rectángulo?',
    fact: 'La bandera de Nepal son dos triángulos, uno encima del otro. Todas las demás banderas nacionales son rectángulos o cuadrados.',
  },
  canada_leaf: {
    q: '¿Qué país tiene una hoja de arce en su bandera?',
    fact: 'Canadá adoptó la bandera de la hoja de arce en 1965. Antes usaba una bandera roja con la Union Jack en la esquina.',
  },
  japan_sun: {
    q: '¿Qué bandera es un círculo rojo sobre fondo blanco?',
    fact: 'La bandera de Japón se llama Hinomaru, el círculo del sol. Bangladés y Palaos también usan un solo círculo, en otros colores.',
  },
  us_stars: {
    q: '¿Cuántas estrellas tiene la bandera de Estados Unidos?',
    a: ['50', '48', '51', '52'],
    fact: 'Una estrella por cada uno de los 50 estados. La bandera actual es de 1960, después de que Hawái se convirtiera en estado.',
  },
  us_stripes: {
    q: '¿Qué representan las 13 franjas de la bandera de Estados Unidos?',
    a: ['Las 13 colonias originales', 'Los 13 primeros presidentes', 'Los 13 estados más grandes', 'Los 13 años fundacionales'],
    fact: 'Las 13 franjas representan las 13 colonias británicas que declararon la independencia en 1776.',
  },
  switzerland_square: {
    q: '¿Cuál de estos países tiene una bandera cuadrada?',
    fact: 'Solo dos países tienen bandera cuadrada: Suiza y la Ciudad del Vaticano.',
  },
  bhutan_dragon: {
    q: '¿La bandera de qué país muestra un dragón?',
    fact: 'La bandera de Bután muestra a Druk, el dragón del trueno. El nombre que el país se da a sí mismo significa Tierra del Dragón del Trueno.',
  },
  mexico_eagle: {
    q: '¿Qué bandera muestra un águila comiéndose una serpiente sobre un nopal?',
    fact: 'Según la leyenda azteca, el pueblo debía fundar su ciudad donde viera un águila comiéndose una serpiente sobre un nopal. Esa ciudad es hoy Ciudad de México.',
  },
  italy_tricolour: {
    q: 'Verde, blanco y rojo en tres franjas verticales, sin escudo. ¿Qué país es?',
    fact: 'La bandera de Italia es verde, blanca y roja. México usa los mismos colores con un escudo, e Irlanda cambia el rojo por naranja.',
  },
  france_tricolour: {
    q: 'Azul, blanco y rojo en tres franjas verticales. ¿Qué país es?',
    fact: 'La tricolor de Francia viene de la Revolución francesa. Países Bajos, Rusia y Luxemburgo usan los mismos colores en franjas horizontales.',
  },
  germany_colours: {
    q: '¿Qué bandera tiene franjas horizontales negra, roja y dorada?',
    fact: 'La bandera de Alemania es negra, roja y dorada. Bélgica usa negro, amarillo y rojo en franjas verticales.',
  },
  israel_star: {
    q: '¿Qué bandera tiene una estrella azul de seis puntas?',
    fact: 'La bandera de Israel muestra la estrella de David entre dos franjas azules. Se adoptó en 1948.',
  },
  union_jack_australia: {
    q: '¿Cuál de estos países sigue teniendo la Union Jack en su bandera?',
    fact: 'Además del Reino Unido, cuatro países siguen llevando la Union Jack en su bandera: Australia, Nueva Zelanda, Fiyi y Tuvalu.',
  },
  most_common_colour: {
    q: '¿Qué color aparece en más banderas nacionales?',
    a: ['Rojo', 'Azul', 'Verde', 'Amarillo'],
    fact: 'El rojo aparece en unas tres de cada cuatro banderas nacionales. Le siguen el blanco y el azul.',
  },
  china_stars: {
    q: '¿Cuántas estrellas tiene la bandera de China?',
    a: ['Cinco', 'Una', 'Cuatro', 'Siete'],
    fact: 'La bandera de China tiene una estrella grande y cuatro pequeñas. La grande representa al Partido Comunista.',
  },
  croatia_checks: {
    q: '¿Qué bandera tiene un escudo ajedrezado rojo y blanco?',
    fact: 'El ajedrezado de Croacia tiene 25 casillas rojas y blancas. Es un símbolo croata desde la Edad Media.',
  },
  cyprus_map: {
    q: '¿Cuál de estas banderas muestra el mapa de su propio país?',
    fact: 'Chipre y Kosovo son los dos únicos países con su propia silueta en la bandera. Chipre eligió el naranja cobrizo y evitó el azul y el rojo de Grecia y Turquía.',
  },
  cambodia_temple: {
    q: '¿La bandera de qué país muestra un templo famoso?',
    fact: 'La bandera de Camboya muestra Angkor Wat, el mayor monumento religioso del mundo.',
  },
  mozambique_rifle: {
    q: '¿Qué bandera muestra un fusil AK-47?',
    fact: 'La bandera de Mozambique tiene un AK-47 cruzado con una azada sobre un libro abierto. Es la única bandera nacional con un fusil de asalto moderno.',
  },
  indonesia_monaco: {
    q: '¿La bandera de qué país es casi idéntica a la de Indonesia?',
    fact: 'Indonesia y Mónaco tienen las dos rojo sobre blanco. Solo cambian las proporciones. Polonia tiene los mismos dos colores al revés.',
  },
  brazil_motto: {
    q: '¿Qué significan las palabras de la bandera de Brasil?',
    a: ['Orden y Progreso', 'Unidad y Libertad', 'Dios y Patria', 'Paz y Justicia'],
    fact: 'La banda dice «Ordem e Progresso», Orden y Progreso. Las estrellas muestran el cielo de Río de Janeiro el 15 de noviembre de 1889.',
  },
  brazil_stars: {
    q: '¿Qué representan las 27 estrellas de la bandera de Brasil?',
    a: ['Sus estados y su distrito capital', 'Sus héroes fundadores', 'Sus ciudades más grandes', 'Sus ríos principales'],
    fact: 'La bandera de Brasil tiene 27 estrellas: una por cada uno de los 26 estados y otra por el Distrito Federal.',
  },
  southern_cross: {
    q: '¿Qué grupo de estrellas aparece en las banderas de Australia y Nueva Zelanda?',
    a: ['La Cruz del Sur', 'La Osa Mayor', 'Orión', 'Las Pléyades'],
    fact: 'La Cruz del Sur aparece en cinco banderas nacionales: Australia, Brasil, Nueva Zelanda, Papúa Nueva Guinea y Samoa.',
  },
  purple_rare: {
    q: '¿Qué color casi no aparece en las banderas nacionales?',
    a: ['Morado', 'Naranja', 'Negro', 'Celeste'],
    fact: 'El tinte morado fue en otro tiempo carísimo. Hoy muy pocas banderas lo usan: Dominica tiene un loro morado y Nicaragua un arcoíris con una franja morada.',
  },
  lebanon_cedar: {
    q: '¿Qué país tiene un cedro en su bandera?',
    fact: 'El cedro es símbolo del Líbano desde hace miles de años. Su madera era muy apreciada en todo el mundo antiguo.',
  },
  uganda_crane: {
    q: '¿Qué bandera muestra una grulla sobre una sola pata?',
    fact: 'La grulla coronada gris es el ave nacional de Uganda. En la bandera levanta una pata para mostrar que el país avanza.',
  },
  kenya_shield: {
    q: '¿Qué bandera muestra un escudo masái y dos lanzas?',
    fact: 'El escudo y las lanzas de la bandera de Kenia representan la defensa de la libertad.',
  },
  saudi_sword: {
    q: '¿Qué bandera muestra una espada bajo una línea de escritura árabe?',
    fact: 'El texto de la bandera de Arabia Saudita es la profesión de fe islámica. Por eso la bandera nunca se iza a media asta.',
  },
  albania_eagle: {
    q: '¿Qué bandera es un águila negra de dos cabezas sobre fondo rojo?',
    fact: 'El águila de Albania viene del estandarte de Skanderbeg, el héroe nacional del país en el siglo XV.',
  },
  sri_lanka_lion: {
    q: '¿Qué bandera muestra un león con una espada?',
    fact: 'El león de la bandera de Sri Lanka representa al pueblo cingalés. Las franjas verde y naranja representan a las comunidades musulmana y tamil.',
  },
  south_africa_colours: {
    q: '¿Cuántos colores tiene la bandera de Sudáfrica?',
    a: ['Seis', 'Tres', 'Cuatro', 'Cinco'],
    fact: 'La bandera de Sudáfrica tiene seis colores: rojo, blanco, azul, verde, amarillo y negro. Se adoptó en 1994.',
  },
  no_crescent: {
    q: '¿Cuál de estas banderas no tiene una media luna?',
    fact: 'La bandera de Marruecos es una estrella verde de cinco puntas sobre rojo. Turquía, Pakistán y Argelia muestran una media luna y una estrella.',
  },
  no_nordic_cross: {
    q: '¿Cuál de estos países no tiene una cruz en su bandera?',
    fact: 'Dinamarca, Suecia, Noruega, Finlandia e Islandia usan la cruz nórdica. La bandera de Estonia son tres franjas: azul, negra y blanca.',
  },
  ireland_ivory_coast: {
    q: '¿La bandera de qué país es la de Irlanda vista en un espejo?',
    fact: 'Irlanda es verde, blanco y naranja. Costa de Marfil es naranja, blanco y verde.',
  },
  netherlands_luxembourg: {
    q: '¿Qué bandera parece la de Países Bajos con un azul más claro?',
    fact: 'La bandera de Luxemburgo tiene las mismas franjas roja, blanca y azul que la de Países Bajos. Su azul es más claro y la bandera es más larga.',
  },
  liberia_star: {
    q: '¿Qué bandera africana tiene franjas rojas y blancas y una sola estrella blanca sobre azul?',
    fact: 'Liberia fue fundada por esclavos liberados de Estados Unidos, y su bandera sigue el modelo estadounidense. La capital, Monrovia, lleva el nombre del presidente James Monroe.',
  },
  sun_of_may: {
    q: 'Además de Argentina, ¿qué país tiene en su bandera un sol con cara?',
    fact: 'El Sol de Mayo aparece en las banderas de Argentina y Uruguay. Recuerda la revolución de mayo de 1810 contra el dominio español.',
  },
  vatican_keys: {
    q: '¿Qué bandera muestra dos llaves cruzadas?',
    fact: 'Las llaves de oro y plata de la bandera de la Ciudad del Vaticano son las llaves de san Pedro.',
  },
  south_korea_symbol: {
    q: '¿Qué representa el círculo rojo y azul de la bandera de Corea del Sur?',
    a: ['El yin y el yang', 'El sol naciente', 'Una flor de loto', 'La luna llena'],
    fact: 'El círculo de la bandera de Corea del Sur es el taegeuk: el yin y el yang, fuerzas opuestas en equilibrio.',
  },
  vexillology: {
    q: '¿Cómo se llama el estudio de las banderas?',
    a: ['Vexilología', 'Heráldica', 'Numismática', 'Cartografía'],
    fact: 'La vexilología es el estudio de las banderas. La palabra viene de «vexillum», un estandarte que llevaban los soldados romanos.',
  },
  eu_stars: {
    q: '¿Cuántas estrellas tiene la bandera de la Unión Europea?',
    a: ['12', '15', '27', '50'],
    fact: 'La bandera europea tiene 12 estrellas. Representan la unidad, no a los miembros, así que el número no cambia cuando entran países.',
  },
  red_cross_swiss: {
    q: 'El emblema de la Cruz Roja es la bandera de un país con los colores invertidos. ¿De cuál?',
    fact: 'La Cruz Roja se fundó en Ginebra en 1863. Su emblema es la bandera de Suiza al revés: una cruz roja sobre blanco.',
  },
  georgia_crosses: {
    q: '¿Qué bandera tiene cinco cruces rojas sobre blanco?',
    fact: 'La bandera de Georgia tiene una cruz grande y cuatro pequeñas. El diseño se remonta a la Edad Media y volvió en 2004.',
  },
  moon_flags: {
    q: '¿Cuántas banderas de Estados Unidos se plantaron en la Luna?',
    a: ['Seis', 'Una', 'Tres', 'Doce'],
    fact: 'Seis misiones Apolo dejaron cada una una bandera en la Luna. Décadas de sol probablemente las han dejado blancas.',
  },
  romania_chad: {
    q: '¿La bandera de qué país es casi idéntica a la de Rumanía?',
    fact: 'Chad y Rumanía usan franjas verticales azul, amarilla y roja. El azul de Chad es un poco más oscuro.',
  },
  libya_green: {
    q: '¿Qué país tuvo una bandera totalmente verde, sin nada más?',
    fact: 'De 1977 a 2011 la bandera de Libia fue verde lisa. Era la única bandera nacional de un solo color y sin dibujo.',
  },
  paraguay_two_sides: {
    q: '¿Qué bandera tiene un emblema distinto en el anverso y en el reverso?',
    fact: 'La bandera de Paraguay muestra el escudo nacional en el anverso y el sello de Hacienda en el reverso.',
  },
  philippines_war: {
    q: '¿Qué país iza su bandera al revés en tiempo de guerra?',
    fact: 'En tiempo de paz, la bandera de Filipinas ondea con la franja azul arriba. En tiempo de guerra se le da la vuelta para que el rojo quede arriba.',
  },
  jamaica_colours: {
    q: '¿Cuál es la única bandera nacional sin rojo, blanco ni azul?',
    fact: 'La bandera de Jamaica es verde, dorada y negra. Todas las demás banderas nacionales tienen al menos rojo, blanco o azul.',
  },
  dominica_parrot: {
    q: '¿Qué bandera muestra un loro morado?',
    fact: 'La bandera de Dominica muestra el loro sisserou, que solo vive en esa isla. Es una de las pocas banderas con morado.',
  },
  kiribati_bird: {
    q: '¿Qué bandera muestra un ave volando sobre un sol naciente y olas del mar?',
    fact: 'La bandera de Kiribati muestra un ave fragata sobre un sol naciente. Las tres líneas onduladas representan sus tres grupos de islas.',
  },
  png_bird: {
    q: '¿Qué bandera muestra un ave del paraíso?',
    fact: 'La bandera de Papúa Nueva Guinea la diseñó en 1971 Susan Karike, una colegiala de 15 años.',
  },
  barbados_trident: {
    q: '¿Qué bandera muestra la cabeza de un tridente?',
    fact: 'El tridente de la bandera de Barbados tiene el mango roto. Simboliza la ruptura con el dominio colonial en 1966.',
  },
  lesotho_hat: {
    q: '¿Qué bandera muestra un sombrero de paja tradicional?',
    fact: 'La bandera de Lesoto muestra un mokorotlo, el sombrero cónico de paja del pueblo basoto.',
  },
  kazakhstan_eagle: {
    q: '¿Qué bandera muestra un águila volando bajo un sol, sobre azul cielo?',
    fact: 'La bandera de Kazajistán muestra un águila esteparia bajo un sol de 32 rayos, sobre fondo azul cielo.',
  },
  turkmenistan_carpet: {
    q: '¿Qué bandera tiene a un lado una franja con dibujos de alfombras?',
    fact: 'La bandera de Turkmenistán lleva cinco dibujos de alfombra, uno por cada una de sus tribus principales. Es una de las banderas nacionales más detalladas.',
  },
  belize_woodcutters: {
    q: '¿Qué bandera muestra a dos leñadores junto a un árbol?',
    fact: 'La bandera de Belice muestra a dos leñadores y una caoba. El comercio de madera fue el origen de la colonia.',
  },
  zimbabwe_bird: {
    q: '¿Qué bandera muestra un ave tallada en piedra hallada en unas ruinas antiguas?',
    fact: 'El ave de Zimbabue es una talla en esteatita de las ruinas del Gran Zimbabue, una ciudad construida hace unos 900 años.',
  },
  india_wheel: {
    q: '¿Cuántos radios tiene la rueda del centro de la bandera de la India?',
    a: ['24', '8', '12', '36'],
    fact: 'La rueda de la bandera de la India es el Ashoka Chakra. Tiene 24 radios.',
  },
  greece_stripes: {
    q: '¿Cuántas franjas tiene la bandera de Grecia?',
    a: ['Nueve', 'Cinco', 'Siete', 'Once'],
    fact: 'La bandera de Grecia tiene nueve franjas. Se dice que corresponden a las nueve sílabas de «Libertad o muerte» en griego.',
  },
  nz_red_stars: {
    q: '¿Cómo se distingue la bandera de Nueva Zelanda de la de Australia?',
    a: ['Sus estrellas son rojas', 'No tiene la Union Jack', 'Su fondo es verde', 'Tiene más estrellas'],
    fact: 'La bandera de Nueva Zelanda tiene cuatro estrellas rojas con borde blanco. La de Australia tiene seis estrellas blancas.',
  },
  ethiopia_colours: {
    q: '¿De qué país vienen el verde, el amarillo y el rojo de muchas banderas africanas?',
    fact: 'Etiopía resistió el dominio colonial, así que muchos países africanos recién independizados tomaron su verde, amarillo y rojo.',
  },
  portugal_sphere: {
    q: '¿Qué es el globo dorado de la bandera de Portugal?',
    a: ['Un instrumento de navegación', 'Una corona real', 'El sol', 'Una bala de cañón'],
    fact: 'Es una esfera armilar, un instrumento que usaban los marinos para leer las estrellas. Recuerda la época de los descubrimientos de Portugal.',
  },
  bangladesh_circle: {
    q: '¿Por qué el círculo rojo de la bandera de Bangladés está un poco descentrado?',
    a: ['Para que parezca centrado al ondear', 'Para marcar la capital', 'Fue un error de impresión', 'Para seguir la salida del sol'],
    fact: 'El círculo de la bandera de Bangladés está un poco desplazado hacia el mástil. Cuando la bandera ondea, parece centrado.',
  },
  olympic_colours: {
    q: '¿Por qué se eligieron los colores de los anillos olímpicos?',
    a: ['Toda bandera nacional tenía al menos uno', 'Cada color representa un continente', 'Uno por cada país fundador', 'Uno por cada deporte original'],
    fact: 'Azul, amarillo, negro, verde y rojo sobre blanco: en 1913 todas las banderas nacionales del mundo tenían al menos uno de estos colores.',
  },
  un_flag_plant: {
    q: '¿Qué planta rodea el mapa del mundo en la bandera de las Naciones Unidas?',
    a: ['Ramas de olivo', 'Hojas de laurel', 'Trigo', 'Hojas de palmera'],
    fact: 'La bandera de las Naciones Unidas muestra un mapa del mundo entre dos ramas de olivo, símbolo de paz.',
  },
  grenada_nutmeg: {
    q: '¿Qué bandera muestra una nuez moscada?',
    fact: 'Granada es conocida como la Isla de las Especias y es uno de los mayores productores de nuez moscada del mundo. Hay una nuez moscada a la izquierda de su bandera.',
  },
  kyrgyzstan_yurt: {
    q: '¿Qué muestra el símbolo del centro de la bandera de Kirguistán?',
    a: ['El techo de una yurta', 'La cúpula de una mezquita', 'Un pico de montaña', 'Una rueda de carro'],
    fact: 'Es un tunduk, la corona de madera de lo alto de una yurta, vista desde dentro. Está dentro de un sol de 40 rayos.',
  },
  qatar_ratio: {
    q: '¿Cuál es la única bandera nacional más del doble de ancha que de alta?',
    fact: 'La bandera de Catar tiene una proporción de 11 a 28, la más alargada de todas las banderas nacionales.',
  },
  spain_pillars: {
    q: '¿Qué representan las dos columnas de la bandera de España?',
    a: ['Las Columnas de Hércules', 'Las puertas de Madrid', 'Dos reyes fundadores', 'Los Pirineos'],
    fact: 'Son las Columnas de Hércules, el nombre antiguo de las dos orillas del estrecho de Gibraltar.',
  },

  // ─── records ───
  largest_country: {
    q: '¿Cuál es el país más grande del mundo?',
    fact: 'Rusia ocupa unos 17 millones de kilómetros cuadrados, unas 1,7 veces el tamaño de Canadá, el segundo más grande.',
  },
  smallest_country: {
    q: '¿Cuál es el país más pequeño del mundo?',
    fact: 'La Ciudad del Vaticano ocupa menos de medio kilómetro cuadrado. Se puede cruzar a pie en unos 20 minutos.',
  },
  most_people: {
    q: '¿Qué país tiene más habitantes?',
    fact: 'La India superó a China en 2023 y hoy tiene más de 1400 millones de habitantes.',
  },
  largest_ocean: {
    q: '¿Cuál es el océano más grande?',
    a: ['Pacífico', 'Atlántico', 'Índico', 'Ártico'],
    fact: 'El Pacífico cubre cerca de un tercio del planeta. Es más grande que todas las tierras emergidas juntas.',
  },
  highest_mountain: {
    q: '¿Cuál es la montaña más alta del mundo?',
    a: ['El Everest', 'El K2', 'El Kilimanjaro', 'El Denali'],
    fact: 'El Everest se eleva 8849 metros sobre el nivel del mar, en la frontera entre Nepal y China.',
  },
  largest_continent: {
    q: '¿Cuál es el continente más grande?',
    a: ['Asia', 'África', 'América del Norte', 'Antártida'],
    fact: 'Asia tiene cerca del 30 por ciento de las tierras del mundo y cerca del 60 por ciento de su población.',
  },
  smallest_continent: {
    q: '¿Cuál es el continente más pequeño?',
    a: ['Australia', 'Europa', 'Antártida', 'América del Sur'],
    fact: 'Australia es el continente más pequeño. También es el único continente ocupado casi por completo por un solo país.',
  },
  africa_most_countries: {
    q: '¿Qué continente tiene más países?',
    a: ['África', 'Asia', 'Europa', 'América del Sur'],
    fact: 'África tiene 54 países, más que ningún otro continente.',
  },
  largest_rainforest: {
    q: '¿Cuál es la selva tropical más grande del mundo?',
    a: ['La Amazonía', 'La del Congo', 'La de Borneo', 'La de Daintree'],
    fact: 'La selva amazónica ocupa unos 5,5 millones de kilómetros cuadrados. Cerca del 60 por ciento está en Brasil.',
  },
  great_barrier_reef: {
    q: '¿Frente a la costa de qué país está el mayor arrecife de coral del mundo?',
    fact: 'La Gran Barrera de Coral se extiende unos 2300 kilómetros a lo largo de la costa de Australia. Se puede ver desde el espacio.',
  },
  tallest_building: {
    q: '¿Qué país tiene el edificio más alto del mundo?',
    fact: 'El Burj Khalifa, en Dubái, mide 828 metros. Es el edificio más alto del mundo desde 2010.',
  },
  largest_island: {
    q: '¿Cuál es la isla más grande del mundo?',
    a: ['Groenlandia', 'Madagascar', 'Borneo', 'Gran Bretaña'],
    fact: 'Groenlandia es la isla más grande, con unos 2,1 millones de kilómetros cuadrados. Australia es mayor, pero cuenta como continente.',
  },
  most_visited: {
    q: '¿Qué país recibe más visitantes extranjeros cada año?',
    fact: 'Francia recibe unos 100 millones de visitantes extranjeros al año, más que ningún otro país.',
  },
  coldest_continent: {
    q: '¿En qué continente se midió la temperatura más baja de la historia?',
    a: ['Antártida', 'Asia', 'América del Norte', 'Europa'],
    fact: 'La base Vostok, en la Antártida, registró 89,2 grados Celsius bajo cero en julio de 1983.',
  },
  longest_mountain_range: {
    q: '¿Cuál es la cordillera más larga en tierra firme?',
    a: ['Los Andes', 'El Himalaya', 'Las Montañas Rocosas', 'Los Alpes'],
    fact: 'Los Andes recorren unos 7000 kilómetros por el oeste de América del Sur, a través de siete países.',
  },
  everest_border: {
    q: 'El Everest está en la frontera entre Nepal y ¿qué otro país?',
    fact: 'La cumbre del Everest está en la frontera entre Nepal y China. Los escaladores pueden subir por cualquiera de los dos lados.',
  },
  largest_africa: {
    q: '¿Cuál es el país más grande de África?',
    fact: 'Argelia pasó a ser el país más grande de África en 2011, cuando Sudán del Sur se separó de Sudán.',
  },
  longest_coastline: {
    q: '¿Qué país tiene la costa más larga?',
    fact: 'La costa de Canadá mide unos 243.000 kilómetros, con mucho la más larga de todos los países.',
  },
  most_lakes: {
    q: '¿Qué país tiene más lagos?',
    fact: 'Canadá tiene más lagos que ningún otro país. Según algunos recuentos, más que todo el resto del mundo junto.',
  },
  china_one_timezone: {
    q: '¿Cuántos husos horarios usa China?',
    a: ['Uno', 'Tres', 'Cuatro', 'Cinco'],
    fact: 'China es lo bastante ancha para cinco husos horarios, pero usa uno solo: la hora de Pekín. En el extremo oeste el sol puede salir a las 10 de la mañana.',
  },
  russia_timezones: {
    q: '¿Cuántos husos horarios tiene Rusia?',
    a: ['11', '5', '7', '9'],
    fact: 'Rusia abarca 11 husos horarios. Cuando en el oeste es hora de desayunar, en el extremo este ya es de noche.',
  },
  longest_border: {
    q: '¿Qué dos países comparten la frontera más larga del mundo?',
    a: ['Canadá y Estados Unidos', 'Rusia y Kazajistán', 'Argentina y Chile', 'China y Mongolia'],
    fact: 'La frontera entre Canadá y Estados Unidos mide 8891 kilómetros, contando la frontera con Alaska.',
  },
  highest_capital: {
    q: '¿En qué país está la sede de gobierno más alta del mundo?',
    fact: 'La Paz, sede del gobierno de Bolivia, está a unos 3640 metros sobre el nivel del mar. Los visitantes suelen notar que les falta el aire.',
  },
  lowest_land: {
    q: 'La tierra más baja del planeta está en la orilla de ¿qué masa de agua?',
    a: ['El mar Muerto', 'El mar Caspio', 'El mar Rojo', 'El mar de Aral'],
    fact: 'La orilla del mar Muerto está a unos 430 metros bajo el nivel del mar, la tierra más baja del planeta.',
  },
  deepest_ocean: {
    q: '¿Dónde está el punto más profundo del océano?',
    a: ['La fosa de las Marianas', 'La fosa de Puerto Rico', 'La fosa de Java', 'La fosa de Tonga'],
    fact: 'La fosa de las Marianas, en el Pacífico, tiene casi 11 kilómetros de profundidad. El Everest cabría dentro y sobrarían 2 kilómetros.',
  },
  largest_lake: {
    q: '¿Cuál es el lago más grande del mundo?',
    a: ['El mar Caspio', 'El lago Superior', 'El lago Victoria', 'El lago Baikal'],
    fact: 'El mar Caspio es un lago, el más grande del mundo. Es más grande que Alemania.',
  },
  angel_falls: {
    q: '¿Qué país tiene la cascada más alta del mundo?',
    fact: 'El Salto Ángel, en Venezuela, tiene una caída de 979 metros. Gran parte del agua se convierte en niebla antes de llegar al suelo.',
  },
  driest_desert: {
    q: 'El desierto más seco fuera de los polos, el de Atacama, ¿en qué país está?',
    fact: 'Algunas zonas del desierto de Atacama, en Chile, han pasado años sin lluvia medible. Las agencias espaciales prueban allí sus vehículos para Marte.',
  },
  coldest_town: {
    q: '¿Qué país tiene el pueblo habitado todo el año más frío del mundo?',
    fact: 'Oimiakón, en Siberia, ha llegado a 67,7 grados Celsius bajo cero. Viven allí unas 500 personas.',
  },
  thin_country: {
    q: '¿Qué país mide más de 4000 km de largo pero solo unos 180 km de ancho de media?',
    fact: 'Chile se extiende unos 4300 kilómetros de norte a sur. Su anchura media es de unos 180 kilómetros.',
  },
  least_crowded: {
    q: '¿Qué país tiene menos habitantes para su tamaño?',
    fact: 'Mongolia tiene unas dos personas por kilómetro cuadrado. Tiene más caballos que personas.',
  },
  newest_country: {
    q: '¿Cuál es el país más nuevo del mundo?',
    fact: 'Sudán del Sur se independizó de Sudán el 9 de julio de 2011.',
  },
  largest_caribbean: {
    q: '¿Cuál es el país más grande del Caribe?',
    fact: 'Cuba es la isla más grande del Caribe, con unos 1250 kilómetros de punta a punta.',
  },
  largest_in_europe: {
    q: '¿Cuál es el país más grande situado por completo en Europa?',
    fact: 'Ucrania ocupa unos 600.000 kilómetros cuadrados, el país más grande que está por completo en Europa. Rusia es mayor, pero la mayor parte está en Asia.',
  },
  smaller_than_central_park: {
    q: '¿Qué país es más pequeño que Central Park, en Nueva York?',
    fact: 'Mónaco ocupa unos 2 kilómetros cuadrados. Central Park ocupa 3,4.',
  },
  salt_flat: {
    q: '¿Qué país tiene el salar más grande del mundo?',
    fact: 'El Salar de Uyuni, en Bolivia, ocupa más de 10.000 kilómetros cuadrados. Después de la lluvia se convierte en un espejo gigante.',
  },
  kilimanjaro: {
    q: 'El Kilimanjaro, la montaña más alta de África, ¿en qué país está?',
    fact: 'El Kilimanjaro, en Tanzania, mide 5895 metros. Es la montaña más alta del mundo que no forma parte de una cordillera.',
  },
  mont_blanc: {
    q: 'El Mont Blanc, el pico más alto de los Alpes, está en la frontera entre Francia y ¿qué país?',
    fact: 'El Mont Blanc mide unos 4800 metros y está en la frontera entre Francia e Italia. Por debajo pasa un túnel de carretera.',
  },
  seventeen_thousand_islands: {
    q: '¿Qué país está formado por más de 17.000 islas?',
    fact: 'Indonesia tiene más de 17.000 islas. Unas 6000 de ellas están habitadas.',
  },
  lake_victoria: {
    q: '¿Cuál es el lago más grande de África?',
    a: ['El lago Victoria', 'El lago Tanganica', 'El lago Malaui', 'El lago Chad'],
    fact: 'El lago Victoria lo comparten Tanzania, Uganda y Kenia. Tiene más o menos el tamaño de Irlanda.',
  },
  sahara_size: {
    q: '¿El Sahara tiene más o menos el tamaño de qué país?',
    a: ['Estados Unidos', 'India', 'México', 'Francia'],
    fact: 'El Sahara ocupa unos 9 millones de kilómetros cuadrados, casi lo mismo que Estados Unidos o China.',
  },
  krakatoa: {
    q: 'El sonido más fuerte jamás registrado salió de un volcán. ¿En qué país?',
    fact: 'Cuando el Krakatoa, en Indonesia, entró en erupción en 1883, la explosión se oyó a unos 4800 kilómetros.',
  },
  most_crowded: {
    q: '¿Cuál es el país más densamente poblado del mundo?',
    fact: 'Mónaco reúne a unas 38.000 personas en 2 kilómetros cuadrados.',
  },
  longest_place_name: {
    q: 'Un pueblo con un nombre de 58 caracteres que empieza por «Llanfair», ¿en qué parte del Reino Unido está?',
    a: ['Gales', 'Escocia', 'Inglaterra', 'Irlanda del Norte'],
    fact: 'Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch está en Gales. El nombre se alargó en la década de 1860 para atraer visitantes.',
  },
  largest_desert: {
    q: '¿Cuál es el desierto más grande del mundo?',
    a: ['La Antártida', 'El Sahara', 'El Gobi', 'El desierto de Arabia'],
    fact: 'Un desierto se define por la poca lluvia o nieve que recibe, no por el calor. La Antártida es el más grande, por delante del Ártico y el Sahara.',
  },
  france_timezones: {
    q: '¿Qué país abarca más husos horarios?',
    fact: 'Contando sus territorios de ultramar, Francia abarca 12 husos horarios, uno más que Rusia.',
  },
  most_neighbours: {
    q: '¿Qué dos países limitan cada uno con 14 países, más que ningún otro?',
    a: ['China y Rusia', 'Brasil y Alemania', 'India y China', 'Rusia y Brasil'],
    fact: 'China y Rusia comparten fronteras terrestres con 14 países cada uno.',
  },
  largest_landlocked: {
    q: '¿Cuál es el país más grande sin costa en ningún océano?',
    fact: 'Kazajistán es el noveno país más grande del mundo y el más grande sin salida al mar.',
  },
  deepest_lake: {
    q: '¿Cuál es el lago más profundo del mundo?',
    a: ['El lago Baikal', 'El lago Tanganica', 'El mar Caspio', 'El lago Superior'],
    fact: 'El lago Baikal, en Siberia, tiene 1642 metros de profundidad. Contiene cerca de una quinta parte del agua dulce no helada del mundo.',
  },
  hottest_temperature: {
    q: '¿En qué país se registró la temperatura del aire más alta jamás medida?',
    fact: 'El Valle de la Muerte, en California, llegó a 56,7 grados Celsius en julio de 1913.',
  },
  most_languages: {
    q: '¿Qué país tiene más idiomas?',
    fact: 'En Papúa Nueva Guinea se hablan unos 840 idiomas, más que en ningún otro país.',
  },
  most_pyramids: {
    q: '¿Qué país tiene más pirámides?',
    fact: 'Sudán tiene más de 200 pirámides, unas el doble que Egipto. Las construyó el reino de Kush.',
  },
  oldest_republic: {
    q: '¿Qué país dice ser la república más antigua del mundo?',
    fact: 'San Marino sitúa su fundación en el año 301. Está rodeado por completo por Italia.',
  },
  smallest_africa: {
    q: '¿Cuál es el país más pequeño de África?',
    fact: 'Seychelles es un grupo de 115 islas del océano Índico con unos 120.000 habitantes.',
  },
  no_rivers: {
    q: '¿Cuál de estos países no tiene ríos permanentes?',
    fact: 'Arabia Saudita es el país más grande sin ríos permanentes. Sus cauces solo se llenan después de la lluvia.',
  },
  largest_cave: {
    q: '¿Qué país tiene la cueva más grande del mundo?',
    fact: 'La cueva Son Doong, en Vietnam, es tan grande que cabría un edificio de 40 plantas. Tiene su propio río y su propia selva.',
  },
  mauna_kea: {
    q: 'Medida desde la base hasta la cima, ¿cuál es la montaña más alta de la Tierra?',
    a: ['El Mauna Kea', 'El Everest', 'El Denali', 'El Kilimanjaro'],
    fact: 'El Mauna Kea, en Hawái, se eleva más de 10.000 metros desde el fondo del mar. La mayor parte está bajo el agua.',
  },
  aconcagua: {
    q: '¿En qué país está la montaña más alta fuera de Asia?',
    fact: 'El Aconcagua, en Argentina, mide 6961 metros, el pico más alto fuera de Asia.',
  },
  k2_border: {
    q: 'El K2, la segunda montaña más alta, está en la frontera entre China y ¿qué país?',
    fact: 'El K2 mide 8611 metros y está en la frontera entre Pakistán y China. Es más difícil de escalar que el Everest.',
  },
  danube_countries: {
    q: '¿Qué río atraviesa diez países, más que ningún otro?',
    a: ['El Danubio', 'El Nilo', 'El Rin', 'El Amazonas'],
    fact: 'El Danubio atraviesa diez países y cuatro capitales: Viena, Bratislava, Budapest y Belgrado.',
  },
  bangkok_long_name: {
    q: '¿Qué capital tiene un nombre oficial completo de 168 letras?',
    a: ['Bangkok', 'Reikiavik', 'Kuala Lumpur', 'Ulán Bator'],
    fact: 'El nombre ceremonial de Bangkok es el nombre de lugar más largo de todas las capitales. Sus habitantes lo abrevian como Krung Thep.',
  },
  lowest_country: {
    q: '¿Cuál es el país más bajo del mundo?',
    fact: 'El punto natural más alto de Maldivas está a unos 2,4 metros sobre el mar.',
  },
  double_landlocked: {
    q: 'Solo dos países están rodeados únicamente por países sin salida al mar. Liechtenstein y ¿cuál otro?',
    fact: 'Desde Uzbekistán o Liechtenstein hay que cruzar al menos dos fronteras para llegar a un océano.',
  },
  four_hemispheres: {
    q: '¿Cuál es el único país que está en los cuatro hemisferios?',
    fact: 'Las islas de Kiribati se reparten a ambos lados del ecuador y del meridiano 180, así que el país está en el norte, el sur, el este y el oeste.',
  },
  chimborazo: {
    q: '¿En qué país está la cima más alejada del centro de la Tierra?',
    fact: 'La Tierra está abultada en el ecuador, así que la cima del Chimborazo, en Ecuador, está más lejos del centro del planeta que la cima del Everest.',
  },
  all_above_1000m: {
    q: '¿Cuál es el único país que está entero por encima de los 1000 metros?',
    fact: 'El punto más bajo de Lesoto está a unos 1400 metros sobre el nivel del mar, el punto más bajo más alto de todos los países.',
  },
  lightning_lake: {
    q: 'El lugar con más rayos de la Tierra es un lago. ¿En qué país?',
    fact: 'Sobre el lago de Maracaibo, en Venezuela, se forman tormentas casi todas las noches del año. Los marinos usaban antes los relámpagos para orientarse.',
  },

  // ─── nature ───
  kangaroos: {
    q: '¿Qué país tiene más canguros que personas?',
    fact: 'Australia tiene unos 27 millones de habitantes y, en un buen año, más de 40 millones de canguros.',
  },
  pandas: {
    q: 'Los pandas gigantes solo viven en libertad en un país. ¿Cuál?',
    fact: 'Quedan menos de 2000 pandas gigantes en libertad, todos en los bosques de montaña del centro de China.',
  },
  kiwi_bird: {
    q: 'El kiwi, un ave que no puede volar, ¿de qué país es?',
    fact: 'El kiwi solo vive en Nueva Zelanda. Pone uno de los huevos más grandes en proporción a su cuerpo de todas las aves.',
  },
  polar_bears: {
    q: '¿Dónde viven los osos polares?',
    a: ['En el Ártico', 'En la Antártida', 'En los dos polos', 'En ningún polo'],
    fact: 'Los osos polares viven en el Ártico y los pingüinos en el sur. En libertad nunca se encuentran.',
  },
  dead_sea_float: {
    q: '¿Por qué se flota con tanta facilidad en el mar Muerto?',
    a: ['Es muy salado', 'Es muy cálido', 'Es muy poco profundo', 'Tiene corrientes fuertes'],
    fact: 'El mar Muerto es casi diez veces más salado que el océano. La sal hace que el agua sea lo bastante densa para sostenerte.',
  },
  water_cover: {
    q: '¿Qué parte de la superficie de la Tierra está cubierta de agua?',
    a: ['Cerca del 70 por ciento', 'Cerca del 50 por ciento', 'Cerca del 60 por ciento', 'Cerca del 90 por ciento'],
    fact: 'El agua cubre cerca del 71 por ciento de la superficie de la Tierra. Casi toda es agua salada.',
  },
  midnight_sun: {
    q: '¿En cuál de estos países el sol no se pone en toda la noche en verano?',
    fact: 'Al norte del círculo polar ártico el sol no se pone durante semanas en verano. En el norte de Noruega esto dura de mayo a julio.',
  },
  ring_of_fire: {
    q: 'El Cinturón de Fuego es una cadena de volcanes alrededor de ¿qué océano?',
    a: ['El Pacífico', 'El Atlántico', 'El Índico', 'El Ártico'],
    fact: 'Cerca de tres cuartas partes de los volcanes del mundo y la mayoría de sus terremotos están en el Cinturón de Fuego del Pacífico.',
  },
  amazon_most_water: {
    q: '¿Qué río lleva más agua?',
    a: ['El Amazonas', 'El Nilo', 'El Congo', 'El Misisipi'],
    fact: 'El Amazonas lleva cerca de una quinta parte de toda el agua de los ríos que llega a los océanos.',
  },
  smallest_ocean: {
    q: '¿Cuál es el océano más pequeño?',
    a: ['Ártico', 'Índico', 'Atlántico', 'Pacífico'],
    fact: 'El océano Ártico es el más pequeño y el menos profundo. Buena parte está cubierta de hielo todo el año.',
  },
  gorillas: {
    q: '¿En qué continente viven los gorilas en libertad?',
    a: ['África', 'Asia', 'América del Sur', 'Australia'],
    fact: 'Todos los gorilas en libertad viven en el centro de África. Los gorilas de montaña solo se encuentran en Ruanda, Uganda y la RD del Congo.',
  },
  fjords: {
    q: '¿Cuál de estos países es famoso por sus fiordos?',
    fact: 'Noruega tiene más de 1000 fiordos, entrantes profundos del mar excavados por glaciares. La palabra fiordo viene del noruego.',
  },
  sheep_nz: {
    q: '¿Qué país tiene más de cuatro ovejas por persona?',
    fact: 'Nueva Zelanda tiene unos 5 millones de habitantes y más de 23 millones de ovejas. En los años ochenta la proporción era de 22 a una.',
  },
  no_snakes: {
    q: '¿Cuál de estos países no tiene serpientes terrestres?',
    fact: 'Nueva Zelanda no tiene ninguna serpiente terrestre. Irlanda e Islandia tampoco.',
  },
  lemurs: {
    q: 'Los lémures solo viven en libertad en un país. ¿Cuál?',
    fact: 'Las más de 100 especies de lémur viven todas en Madagascar. La mayor parte de su fauna no existe en ningún otro lugar.',
  },
  komodo: {
    q: 'El dragón de Komodo, el lagarto más grande del mundo, ¿en qué país vive?',
    fact: 'Los dragones de Komodo viven en unas pocas islas de Indonesia. Pueden llegar a medir 3 metros.',
  },
  tigers: {
    q: '¿Qué país tiene más tigres en libertad?',
    fact: 'En la India vive cerca de tres cuartas partes de los tigres en libertad del mundo.',
  },
  orangutans: {
    q: '¿Dónde viven los orangutanes en libertad?',
    a: ['En Borneo y Sumatra', 'En Madagascar', 'En la cuenca del Congo', 'En la Amazonía'],
    fact: 'Los orangutanes solo viven en las islas de Borneo y Sumatra. Su nombre significa «persona del bosque» en malayo.',
  },
  unicorn_scotland: {
    q: '¿Qué nación tiene el unicornio como animal nacional?',
    a: ['Escocia', 'Gales', 'Islandia', 'Irlanda'],
    fact: 'El unicornio es símbolo de Escocia desde el siglo XII. Dos unicornios sostienen el antiguo escudo real escocés.',
  },
  nile_direction: {
    q: '¿En qué dirección fluye el Nilo?',
    a: ['Norte', 'Sur', 'Este', 'Oeste'],
    fact: 'El Nilo fluye hacia el norte, desde las tierras altas de África oriental hasta el mar Mediterráneo.',
  },
  himalayas_formed: {
    q: 'El Himalaya se formó cuando ¿qué masa de tierra chocó contra Asia?',
    a: ['India', 'Australia', 'Arabia', 'África'],
    fact: 'La India empezó a empujar contra Asia hace unos 50 millones de años. Sigue moviéndose, y el Himalaya sigue creciendo.',
  },
  fresh_water: {
    q: '¿Qué parte del agua de la Tierra es agua dulce?',
    a: ['Cerca del 3 por ciento', 'Cerca del 10 por ciento', 'Cerca del 25 por ciento', 'Cerca del 50 por ciento'],
    fact: 'Solo cerca del 3 por ciento del agua de la Tierra es dulce, y la mayor parte está congelada en el hielo.',
  },
  most_forest: {
    q: '¿Qué país tiene más bosque?',
    fact: 'Rusia tiene cerca de una quinta parte de todos los bosques del mundo, más que Brasil y Canadá.',
  },
  gobi: {
    q: 'El desierto de Gobi se extiende por China y ¿qué otro país?',
    fact: 'El Gobi ocupa el sur de Mongolia y el norte de China. En invierno la temperatura puede bajar a 40 grados Celsius bajo cero.',
  },
  tsunami_word: {
    q: '¿De qué idioma viene la palabra tsunami?',
    a: ['Japonés', 'Hawaiano', 'Malayo', 'Tailandés'],
    fact: 'Tsunami significa «ola de puerto» en japonés.',
  },
  mediterranean_meaning: {
    q: '¿Qué significa el nombre Mediterráneo?',
    a: ['En medio de la tierra', 'Agua cálida', 'Gran mar', 'Mar azul'],
    fact: 'Mediterráneo viene del latín «en medio de la tierra». El mar está entre Europa, África y Asia.',
  },
  greenland_ice: {
    q: '¿Qué parte de Groenlandia está cubierta de hielo?',
    a: ['Cerca del 80 por ciento', 'Cerca del 20 por ciento', 'Cerca del 50 por ciento', 'Toda'],
    fact: 'Cerca del 80 por ciento de Groenlandia está bajo el hielo. Islandia, pese a su nombre, solo tiene hielo en cerca del 10 por ciento.',
  },
  fake_sea: {
    q: '¿Cuál de estos mares no existe?',
    a: ['Mar Morado', 'Mar Negro', 'Mar Rojo', 'Mar Amarillo'],
    fact: 'El mar Negro, el mar Rojo, el mar Amarillo y el mar Blanco existen. No hay ningún mar Morado.',
  },
  geyser_word: {
    q: 'La palabra géiser viene de una fuente termal de ¿qué país?',
    fact: 'Geysir es una fuente termal de Islandia. Todos los demás géiseres del mundo llevan su nombre.',
  },
  mosquito_free: {
    q: '¿Qué país no tuvo ningún mosquito hasta 2025?',
    fact: 'Islandia no tuvo mosquitos hasta que se encontraron unos pocos en 2025. La Antártida es ahora el único lugar sin ellos.',
  },
  galapagos_penguin: {
    q: '¿Cuál es el único pingüino que vive al norte del ecuador?',
    a: ['El pingüino de Galápagos', 'El pingüino emperador', 'El pingüino rey', 'El pingüino azul'],
    fact: 'Unos pocos pingüinos de Galápagos viven justo al norte del ecuador, en la isla Isabela. Las corrientes oceánicas frías mantienen el agua lo bastante fresca.',
  },
  wild_camels: {
    q: '¿Qué país tiene la mayor población de camellos salvajes del mundo?',
    fact: 'Los camellos llegaron a Australia en el siglo XIX y hoy viven en libertad en el interior. Australia incluso exporta camellos a Oriente Medio.',
  },
  iceland_plates: {
    q: 'Islandia está en el límite entre ¿qué dos placas tectónicas?',
    a: ['Norteamericana y euroasiática', 'Africana y euroasiática', 'Pacífica y norteamericana', 'Euroasiática y arábiga'],
    fact: 'En Islandia se puede caminar entre las placas norteamericana y euroasiática. Se separan unos 2 centímetros al año.',
  },
  everest_growth: {
    q: '¿Cuánto crece el Everest cada año?',
    a: ['Unos 4 milímetros', 'Unos 4 centímetros', 'Unos 40 centímetros', 'Se está encogiendo'],
    fact: 'El Everest sube unos 4 milímetros al año porque la India sigue empujando contra Asia.',
  },
  sahara_sand: {
    q: '¿Qué parte del Sahara está cubierta de dunas de arena?',
    a: ['Cerca del 25 por ciento', 'Cerca del 50 por ciento', 'Cerca del 75 por ciento', 'Casi todo'],
    fact: 'Las dunas de arena solo cubren cerca de una cuarta parte del Sahara. La mayor parte es roca y grava.',
  },
  antarctica_ice_water: {
    q: '¿Qué parte del agua dulce del mundo está congelada en la Antártida?',
    a: ['Cerca del 70 por ciento', 'Cerca del 10 por ciento', 'Cerca del 30 por ciento', 'Cerca del 50 por ciento'],
    fact: 'La capa de hielo antártica contiene cerca del 70 por ciento del agua dulce del mundo. En algunos puntos el hielo tiene más de 4 kilómetros de espesor.',
  },
  kalahari: {
    q: '¿En qué país está la mayor parte del desierto del Kalahari?',
    fact: 'El Kalahari cubre cerca del 70 por ciento de Botsuana y llega hasta Namibia y Sudáfrica.',
  },
  amazon_bridges: {
    q: '¿Cuántos puentes cruzan el cauce principal del río Amazonas?',
    a: ['Ninguno', 'Tres', 'Doce', 'Más de cincuenta'],
    fact: 'Ningún puente cruza el cauce principal del Amazonas. Pasa sobre todo por selva con pocas carreteras, y la gente lo cruza en barco.',
  },
  congo_equator: {
    q: '¿Qué gran río cruza dos veces el ecuador?',
    a: ['El Congo', 'El Nilo', 'El Amazonas', 'El Níger'],
    fact: 'El río Congo traza un gran arco y cruza el ecuador dos veces. También es el río más profundo del mundo.',
  },
  victoria_falls: {
    q: 'Las cataratas Victoria están en la frontera entre Zambia y ¿qué país?',
    fact: 'Las cataratas Victoria están entre Zambia y Zimbabue. Su nombre local, Mosi-oa-Tunya, significa «el humo que truena».',
  },
  sargasso: {
    q: '¿Qué mar no tiene costa?',
    a: ['El mar de los Sargazos', 'El mar del Coral', 'El mar Arábigo', 'El mar Caspio'],
    fact: 'El mar de los Sargazos está en medio del Atlántico. Sus límites son corrientes oceánicas, no tierra.',
  },
  okavango: {
    q: 'El río Okavango nunca llega al mar. ¿Dónde termina?',
    a: ['En un desierto', 'En el lago Victoria', 'En una cueva subterránea', 'En el Nilo'],
    fact: 'El Okavango se abre en un enorme delta interior en Botsuana y se filtra en el Kalahari.',
  },
  socotra: {
    q: 'La isla de Socotra, famosa por sus árboles de sangre de dragón, ¿a qué país pertenece?',
    fact: 'Socotra pertenece a Yemen. Cerca de un tercio de sus plantas no crecen en ningún otro lugar, entre ellas un árbol de savia rojo oscuro.',
  },
  door_to_hell: {
    q: 'Un cráter de gas que arde desde los años setenta, llamado la Puerta del Infierno, ¿en qué país está?',
    fact: 'El cráter de gas de Darvaza, en Turkmenistán, mide unos 70 metros de ancho. Lleva ardiendo desde 1971.',
  },

  // ─── geography ───
  istanbul_two_continents: {
    q: '¿Qué ciudad está en dos continentes?',
    a: ['Estambul', 'El Cairo', 'Moscú', 'Atenas'],
    fact: 'Estambul está a ambos lados del Bósforo, con una parte de la ciudad en Europa y otra en Asia.',
  },
  australia_continent: {
    q: '¿Qué país es también un continente?',
    fact: 'Australia es el único país que ocupa todo un continente.',
  },
  italy_boot: {
    q: '¿Qué país tiene forma de bota?',
    fact: 'Italia tiene forma de bota de tacón alto. La isla de Sicilia está justo frente a la punta.',
  },
  antarctica_no_countries: {
    q: '¿Qué continente no tiene países?',
    a: ['La Antártida', 'Australia', 'Europa', 'América del Sur'],
    fact: 'La Antártida no tiene países ni habitantes permanentes. Un tratado de 1959 la reserva para la paz y la ciencia.',
  },
  panama_canal: {
    q: '¿Qué dos océanos une el canal de Panamá?',
    a: ['Atlántico y Pacífico', 'Atlántico e Índico', 'Pacífico e Índico', 'Ártico y Atlántico'],
    fact: 'El canal de Panamá ahorra a los barcos un viaje de unos 13.000 kilómetros alrededor de América del Sur.',
  },
  australia_capital: {
    q: '¿Cuál es la capital de Australia?',
    a: ['Canberra', 'Sídney', 'Melbourne', 'Perth'],
    fact: 'Canberra se construyó como nueva capital porque Sídney y Melbourne no se ponían de acuerdo sobre cuál de las dos debía serlo.',
  },
  canada_capital: {
    q: '¿Cuál es la capital de Canadá?',
    a: ['Ottawa', 'Toronto', 'Vancouver', 'Montreal'],
    fact: 'La reina Victoria eligió Ottawa como capital en 1857. Toronto es la ciudad más grande.',
  },
  rome_country_inside: {
    q: '¿Qué ciudad tiene un país entero dentro?',
    a: ['Roma', 'París', 'Madrid', 'Viena'],
    fact: 'La Ciudad del Vaticano es un país que está por completo dentro de la ciudad de Roma.',
  },
  venice_islands: {
    q: '¿Qué ciudad está construida sobre más de 100 islas pequeñas?',
    a: ['Venecia', 'Ámsterdam', 'Lisboa', 'Dubrovnik'],
    fact: 'Venecia se asienta sobre 118 islas pequeñas unidas por unos 400 puentes. No tiene calles para coches.',
  },
  haiti_island: {
    q: '¿Con qué país comparte isla Haití?',
    fact: 'Haití y la República Dominicana comparten la isla de La Española.',
  },
  niagara: {
    q: '¿En la frontera entre qué dos países están las cataratas del Niágara?',
    a: ['Canadá y Estados Unidos', 'Brasil y Argentina', 'Zambia y Zimbabue', 'Noruega y Suecia'],
    fact: 'Las cataratas del Niágara son tres saltos de agua en la frontera entre Canadá y Estados Unidos. El mayor, la catarata Horseshoe, está sobre todo en Canadá.',
  },
  machu_picchu: {
    q: '¿En qué país está Machu Picchu?',
    fact: 'Los incas construyeron Machu Picchu en el siglo XV, en lo alto de los Andes de Perú. El resto del mundo supo de él en 1911.',
  },
  taj_mahal: {
    q: '¿En qué país está el Taj Mahal?',
    fact: 'El Taj Mahal, en Agra, India, lo mandó construir el emperador Shah Jahan como tumba para su esposa. Se tardó unos 20 años.',
  },
  dubai: {
    q: '¿En qué país está la ciudad de Dubái?',
    fact: 'Dubái es la ciudad más grande de los Emiratos Árabes Unidos. La capital es Abu Dabi.',
  },
  egypt_continent: {
    q: '¿En qué continente está la mayor parte de Egipto?',
    a: ['África', 'Asia', 'Europa', 'América del Sur'],
    fact: 'Egipto está en el extremo noreste de África. Una pequeña parte, la península del Sinaí, está en Asia.',
  },
  emerald_isle: {
    q: '¿Qué país es conocido como la Isla Esmeralda?',
    fact: 'Irlanda se llama la Isla Esmeralda por sus campos verdes, fruto de un clima suave y mucha lluvia.',
  },
  uk_countries: {
    q: '¿Cuántos países forman el Reino Unido?',
    a: ['Cuatro', 'Dos', 'Tres', 'Cinco'],
    fact: 'El Reino Unido está formado por Inglaterra, Escocia, Gales e Irlanda del Norte.',
  },
  bali: {
    q: '¿A qué país pertenece la isla de Bali?',
    fact: 'Bali es una de las más de 17.000 islas de Indonesia.',
  },
  gibraltar_strait: {
    q: '¿Qué dos continentes están a solo 14 km en el estrecho de Gibraltar?',
    a: ['Europa y África', 'Europa y Asia', 'Asia y África', 'América del Norte y del Sur'],
    fact: 'En el estrecho de Gibraltar, España y Marruecos están a 14 kilómetros. En un día despejado se ve una costa desde la otra.',
  },
  no_letter: {
    q: '¿Por cuál de estas letras no empieza el nombre en inglés de ningún país?',
    a: ['X', 'Q', 'Y', 'O'],
    fact: 'En inglés, ningún país empieza por X ni por W. Qatar (Catar), Yemen y Oman (Omán) son los únicos que empiezan por Q, Y y O.',
  },
  christ_redeemer: {
    q: '¿Sobre qué ciudad se alza el Cristo Redentor?',
    a: ['Río de Janeiro', 'Lisboa', 'Buenos Aires', 'Ciudad de México'],
    fact: 'El Cristo Redentor mide 30 metros y está en lo alto de un monte sobre Río de Janeiro. Se terminó en 1931.',
  },
  turkey_capital: {
    q: '¿Cuál es la capital de Turquía?',
    a: ['Ankara', 'Estambul', 'Esmirna', 'Antalya'],
    fact: 'Ankara pasó a ser la capital de Turquía en 1923. Estambul es mucho más grande, pero no es la capital.',
  },
  brazil_capital: {
    q: '¿Cuál es la capital de Brasil?',
    a: ['Brasilia', 'Río de Janeiro', 'São Paulo', 'Salvador'],
    fact: 'Brasilia se construyó desde cero en los años cincuenta y pasó a ser la capital en 1960. Vista desde el aire, tiene forma de avión.',
  },
  south_africa_capitals: {
    q: '¿Cuántas capitales tiene Sudáfrica?',
    a: ['Tres', 'Una', 'Dos', 'Cuatro'],
    fact: 'Sudáfrica tiene tres capitales: Pretoria para el gobierno, Ciudad del Cabo para el parlamento y Bloemfontein para los tribunales.',
  },
  europe_and_asia: {
    q: '¿Cuál de estos países está en Europa y en Asia?',
    fact: 'La mayor parte de Turquía está en Asia. Una pequeña parte, que incluye media Estambul, está en Europa.',
  },
  egypt_asia: {
    q: '¿Qué país africano tiene también territorio en Asia?',
    fact: 'La península del Sinaí, en Egipto, está al este del canal de Suez, en Asia.',
  },
  named_after_equator: {
    q: '¿Qué país debe su nombre a la línea que divide la Tierra en dos hemisferios?',
    fact: 'Ecuador se llama así por la línea del ecuador, que pasa justo al norte de la capital, Quito.',
  },
  prime_meridian: {
    q: 'El meridiano de Greenwich, cero grados de longitud, ¿por qué ciudad pasa?',
    a: ['Londres', 'París', 'Lisboa', 'Madrid'],
    fact: 'El meridiano cero pasa por el Real Observatorio de Greenwich, en Londres. Los relojes de todo el mundo se ajustan a partir de él.',
  },
  lesotho_surrounded: {
    q: '¿Qué país está rodeado por completo por Sudáfrica?',
    fact: 'Lesoto está por completo dentro de Sudáfrica. Solo otros dos países están dentro de un único vecino: San Marino y la Ciudad del Vaticano.',
  },
  south_america_landlocked: {
    q: '¿Cuántos países de América del Sur no tienen costa?',
    a: ['Dos', 'Ninguno', 'Uno', 'Cuatro'],
    fact: 'Bolivia y Paraguay son los únicos países sin salida al mar de América.',
  },
  bering_strait: {
    q: 'En su punto más cercano, ¿a qué distancia están Rusia y Estados Unidos?',
    a: ['Unos 4 km', 'Unos 80 km', 'Unos 400 km', 'Unos 1500 km'],
    fact: 'Dos islas del estrecho de Bering, una rusa y otra estadounidense, están a menos de 4 kilómetros. En el reloj las separan 21 horas.',
  },
  suez_canal: {
    q: '¿Qué dos mares une el canal de Suez?',
    a: ['El Mediterráneo y el mar Rojo', 'El mar Negro y el mar Caspio', 'El mar Rojo y el golfo Pérsico', 'El Atlántico y el Mediterráneo'],
    fact: 'El canal de Suez, en Egipto, une el Mediterráneo con el mar Rojo, así que los barcos entre Europa y Asia no tienen que rodear África.',
  },
  switzerland_capital: {
    q: '¿Qué ciudad es la sede del gobierno suizo?',
    a: ['Berna', 'Zúrich', 'Ginebra', 'Basilea'],
    fact: 'El gobierno suizo tiene su sede en Berna. Zúrich es la ciudad más grande.',
  },
  nz_capital: {
    q: '¿Cuál es la capital de Nueva Zelanda?',
    a: ['Wellington', 'Auckland', 'Christchurch', 'Queenstown'],
    fact: 'Wellington es la capital de país más austral del mundo.',
  },
  northernmost_capital: {
    q: '¿Cuál es la capital de país más septentrional?',
    a: ['Reikiavik', 'Oslo', 'Helsinki', 'Moscú'],
    fact: 'Reikiavik, la capital de Islandia, está a unos 64 grados de latitud norte. En invierno, los días allí duran unas cuatro horas.',
  },
  stan_meaning: {
    q: '¿Qué significa la terminación «-stán» en nombres como Kazajistán?',
    a: ['Tierra de', 'Pueblo de', 'Montaña', 'Este'],
    fact: 'La terminación «-stán» significa «tierra de» en persa. Kazajistán es la tierra de los kazajos.',
  },
  netherlands_sea_level: {
    q: '¿Qué parte de Países Bajos está bajo el nivel del mar?',
    a: ['Cerca de una cuarta parte', 'Cerca de una décima parte', 'Cerca de la mitad', 'Cerca de tres cuartas partes'],
    fact: 'Cerca de una cuarta parte de Países Bajos está bajo el nivel del mar. Diques, dunas y bombas mantienen el agua fuera.',
  },
  easter_island: {
    q: '¿A qué país pertenecen la isla de Pascua y sus gigantescas cabezas de piedra?',
    fact: 'La isla de Pascua pertenece a Chile, que está a unos 3500 kilómetros. Tiene casi 1000 estatuas de piedra llamadas moáis.',
  },
  galapagos: {
    q: '¿A qué país pertenecen las islas Galápagos?',
    fact: 'Las Galápagos están a unos 1000 kilómetros de la costa de Ecuador. Su fauna ayudó a Charles Darwin a formar su teoría de la evolución.',
  },
  greenland_denmark: {
    q: '¿De qué reino forma parte Groenlandia?',
    fact: 'Groenlandia se gobierna a sí misma, pero forma parte del Reino de Dinamarca. Es unas 50 veces más grande que Dinamarca.',
  },
  canary_islands: {
    q: '¿A qué país pertenecen las islas Canarias?',
    fact: 'Las islas Canarias pertenecen a España, pero están frente a la costa de Marruecos. Su nombre viene de los perros, no de los pájaros.',
  },
  petra: {
    q: 'Petra, una ciudad tallada en roca rosada, ¿en qué país está?',
    fact: 'Petra, en Jordania, se talló en arenisca hace más de 2000 años. Fue la capital de los comerciantes nabateos.',
  },
  chichen_itza: {
    q: '¿En qué país está la pirámide maya de Chichén Itzá?',
    fact: 'Chichén Itzá está en la península de Yucatán, en México. En cada equinoccio, las sombras sobre la pirámide principal forman una serpiente.',
  },
  transylvania: {
    q: '¿De qué país es región Transilvania?',
    fact: 'Transilvania está en el centro de Rumanía. La historia de Drácula se inspiró en Vlad el Empalador, un príncipe del siglo XV.',
  },
  serengeti: {
    q: '¿En qué país está la mayor parte del Serengueti?',
    fact: 'Cada año más de un millón de ñus cruzan el Serengueti, en Tanzania, en busca de pasto fresco.',
  },
  ha_long_bay: {
    q: 'La bahía de Ha Long, con miles de islas de piedra caliza, ¿en qué país está?',
    fact: 'La bahía de Ha Long, en Vietnam, tiene unas 1600 islas. Su nombre significa «dragón que desciende».',
  },
  patagonia: {
    q: '¿Qué dos países comparten la Patagonia?',
    a: ['Argentina y Chile', 'Perú y Bolivia', 'Brasil y Uruguay', 'Colombia y Venezuela'],
    fact: 'La Patagonia ocupa el extremo sur de América del Sur, en Argentina y Chile. Vive poca gente allí.',
  },
  lake_titicaca: {
    q: 'El lago Titicaca lo comparten Perú y ¿qué otro país?',
    fact: 'El lago Titicaca está a 3800 metros de altura en los Andes, entre Perú y Bolivia. Es el lago más alto por el que pueden navegar barcos grandes.',
  },
  matterhorn: {
    q: 'El Cervino (Matterhorn) está en la frontera entre Suiza y ¿qué país?',
    fact: 'El Cervino está en la frontera entre Suiza e Italia. Se dice que su forma inspiró la chocolatina Toblerone.',
  },
  thousand_lakes: {
    q: '¿Qué país es conocido como el País de los Mil Lagos?',
    fact: 'Finlandia tiene unos 188.000 lagos, muchos más de mil.',
  },
  fire_and_ice: {
    q: '¿Qué país es conocido como la Tierra de Fuego y Hielo?',
    fact: 'Islandia tiene glaciares y volcanes activos. Cerca de una décima parte del país está cubierta de hielo.',
  },
  casablanca: {
    q: '¿En qué país está la ciudad de Casablanca?',
    fact: 'Casablanca es la ciudad más grande de Marruecos. La capital es Rabat.',
  },
  cliffs_of_moher: {
    q: '¿En qué país están los acantilados de Moher?',
    fact: 'Los acantilados de Moher se extienden unos 14 kilómetros por la costa oeste de Irlanda y se alzan más de 200 metros sobre el Atlántico.',
  },
  drives_on_left: {
    q: '¿En cuál de estos países se circula por la izquierda?',
    fact: 'Cerca de un tercio de la población mundial circula por la izquierda, por ejemplo en Japón, la India, el Reino Unido y Australia.',
  },
  eternal_city: {
    q: '¿Qué ciudad es conocida como la Ciudad Eterna?',
    a: ['Roma', 'Atenas', 'Jerusalén', 'El Cairo'],
    fact: 'Roma se llama la Ciudad Eterna desde la Antigüedad. Según la tradición, se fundó en el año 753 a. C.',
  },
  brazil_no_border: {
    q: 'Brasil limita con todos los países de América del Sur menos dos. ¿Cuáles?',
    a: ['Chile y Ecuador', 'Perú y Chile', 'Ecuador y Bolivia', 'Chile y Uruguay'],
    fact: 'Brasil limita con diez de los otros doce países y territorios de América del Sur. Solo Chile y Ecuador no tienen frontera con él.',
  },
  equator_count: {
    q: '¿Por cuántos países pasa el ecuador?',
    a: ['13', '7', '9', '21'],
    fact: 'El ecuador pasa por las tierras o las aguas de 13 países, de Ecuador a Kiribati.',
  },
  equator_and_capricorn: {
    q: '¿Cuál es el único país que cruzan a la vez el ecuador y el trópico de Capricornio?',
    fact: 'El ecuador cruza el norte de Brasil y el trópico de Capricornio pasa por São Paulo, en el sur.',
  },
  first_new_day: {
    q: '¿Qué país es el primero en ver cada nuevo día?',
    fact: 'Las islas de la Línea, en Kiribati, van 14 horas por delante de la hora de Greenwich, el reloj más adelantado del mundo.',
  },
  three_enclaves: {
    q: 'Tres países están por completo dentro de otro país. Lesoto, la Ciudad del Vaticano y ¿cuál más?',
    fact: 'San Marino está rodeado por Italia por todos lados. La Ciudad del Vaticano también.',
  },
  borneo_three: {
    q: '¿Qué isla se reparten tres países?',
    a: ['Borneo', 'Nueva Guinea', 'La Española', 'Irlanda'],
    fact: 'Borneo está dividida entre Indonesia, Malasia y Brunéi. Es la tercera isla más grande del mundo.',
  },
  myanmar_capital: {
    q: '¿Cuál es la capital de Myanmar?',
    a: ['Naipyidó', 'Rangún', 'Mandalay', 'Bago'],
    fact: 'Myanmar trasladó su capital de Rangún a Naipyidó, una ciudad de nueva construcción, en 2005.',
  },
  nigeria_capital: {
    q: '¿Cuál es la capital de Nigeria?',
    a: ['Abuya', 'Lagos', 'Kano', 'Ibadán'],
    fact: 'Abuya sustituyó a Lagos como capital de Nigeria en 1991. Se construyó en el centro del país.',
  },
  kazakhstan_capital: {
    q: '¿Cuál es la capital de Kazajistán?',
    a: ['Astaná', 'Almaty', 'Taskent', 'Biskek'],
    fact: 'Astaná ha cambiado de nombre varias veces. De 2019 a 2022 se llamó Nur-Sultán.',
  },
  river_capitals: {
    q: '¿Qué dos capitales están una frente a otra a ambos lados de un río?',
    a: ['Kinshasa y Brazzaville', 'Viena y Budapest', 'Buenos Aires y Santiago', 'Helsinki y Estocolmo'],
    fact: 'Kinshasa y Brazzaville están en orillas opuestas del río Congo, a pocos kilómetros.',
  },
  monrovia_president: {
    q: '¿Qué país tiene una capital con el nombre de un presidente de Estados Unidos?',
    fact: 'Monrovia, la capital de Liberia, lleva el nombre de James Monroe, el quinto presidente de Estados Unidos.',
  },
  spanish_in_africa: {
    q: '¿Cuál es el único país africano con el español como lengua oficial?',
    fact: 'Guinea Ecuatorial fue colonia española hasta 1968. El español sigue siendo su principal lengua oficial.',
  },
  dutch_south_america: {
    q: '¿Qué país de América del Sur tiene el neerlandés como lengua oficial?',
    fact: 'Surinam fue colonia neerlandesa hasta 1975. Es el país más pequeño de América del Sur.',
  },
  english_central_america: {
    q: '¿Cuál es el único país de América Central con el inglés como lengua oficial?',
    fact: 'Belice fue una colonia británica llamada Honduras Británica hasta 1973. Se independizó en 1981.',
  },
  zanzibar: {
    q: '¿De qué país forma parte la isla de Zanzíbar?',
    fact: 'El nombre Tanzania une los dos territorios que la formaron en 1964: Tanganica y Zanzíbar.',
  },
  timbuktu: {
    q: '¿En qué país está la ciudad de Tombuctú?',
    fact: 'Tombuctú, en Malí, fue un rico centro de comercio y saber en el siglo XIV. Sus bibliotecas aún guardan miles de manuscritos antiguos.',
  },
  cappadocia: {
    q: 'Capadocia, famosa por sus torres de roca y sus globos aerostáticos, ¿en qué país está?',
    fact: 'En Capadocia, en el centro de Turquía, la gente excavó casas, iglesias y ciudades subterráneas enteras en la roca blanda.',
  },
  borobudur: {
    q: 'Borobudur, el mayor templo budista del mundo, ¿en qué país está?',
    fact: 'Borobudur se construyó en la isla de Java, en Indonesia, hace unos 1200 años. Pasó siglos oculto bajo ceniza volcánica y selva.',
  },
  iguazu: {
    q: 'Las cataratas del Iguazú están en la frontera entre Brasil y ¿qué país?',
    fact: 'Las cataratas del Iguazú son una cadena de unos 275 saltos de agua en la frontera entre Brasil y Argentina.',
  },
  long_white_cloud: {
    q: '¿Qué país es conocido como la Tierra de la Larga Nube Blanca?',
    fact: 'Aotearoa, el nombre maorí de Nueva Zelanda, suele traducirse como «tierra de la larga nube blanca».',
  },
  plitvice: {
    q: 'Los lagos de Plitvice, una cadena de 16 lagos unidos por cascadas, ¿en qué país están?',
    fact: 'Los lagos de Plitvice, en Croacia, bajan por un valle uno tras otro. El color del agua cambia con la luz.',
  },
  no_capital: {
    q: '¿Qué país no tiene capital oficial?',
    fact: 'Nauru es tan pequeño que nunca nombró una capital. Las oficinas del gobierno están en el distrito de Yaren.',
  },
  pacific_sunrise: {
    q: '¿En qué país se puede ver salir el sol sobre el Pacífico y ponerse sobre el Atlántico?',
    fact: 'Panamá se curva en forma de S, así que en algunos puntos el Pacífico queda al este y el lado atlántico al oeste.',
  },
  nepal_time: {
    q: '¿Qué país adelanta sus relojes 5 horas y 45 minutos respecto a Greenwich?',
    fact: 'Nepal es uno de los pocos lugares con un desfase horario de 45 minutos. Va 15 minutos por delante de la India.',
  },
  samoa_date_line: {
    q: '¿Qué país se saltó el 30 de diciembre de 2011 al cruzar la línea internacional de cambio de fecha?',
    fact: 'Samoa pasó del 29 al 31 de diciembre de 2011 para que su semana laboral coincidiera con la de Australia y Nueva Zelanda.',
  },
  sweden_switch: {
    q: '¿Qué país pasó de circular por la izquierda a circular por la derecha de un día para otro en 1967?',
    fact: 'Suecia cambió de lado a las 5 de la mañana del 3 de septiembre de 1967, un día conocido como Dagen H.',
  },
  pearl_of_africa: {
    q: '¿Qué país es conocido como la Perla de África?',
    fact: 'Winston Churchill llamó a Uganda la Perla de África tras una visita en 1907.',
  },
  lalibela: {
    q: 'En la ciudad de Lalibela hay once iglesias excavadas hacia abajo en la roca maciza. ¿En qué país?',
    fact: 'Las iglesias de Lalibela, en Etiopía, se tallaron en el suelo hace unos 800 años. Todavía se usan.',
  },
  pink_lake: {
    q: 'El lago Retba, un lago que se vuelve rosa, ¿en qué país está?',
    fact: 'El lago Retba, en Senegal, se vuelve rosa en la estación seca. El color se debe a unas algas amantes de la sal.',
  },

  // ─── history ───
  statue_of_liberty: {
    q: '¿Qué país regaló la Estatua de la Libertad a Estados Unidos?',
    fact: 'La Estatua de la Libertad fue un regalo de Francia. Cruzó el Atlántico en 350 piezas y se inauguró en Nueva York en 1886.',
  },
  constantinople: {
    q: '¿Qué ciudad se llamaba antes Constantinopla?',
    a: ['Estambul', 'Atenas', 'El Cairo', 'Bagdad'],
    fact: 'Constantinopla fue la capital de los imperios bizantino y otomano. Se llama oficialmente Estambul desde 1930.',
  },
  persia: {
    q: '¿Qué país se llamaba antes Persia?',
    fact: 'En 1935 Persia pidió al mundo que la llamara Irán. Así la habían llamado siempre sus propios habitantes.',
  },
  pompeii: {
    q: '¿Qué ciudad romana quedó sepultada por el Vesubio en el año 79?',
    a: ['Pompeya', 'Atenas', 'Cartago', 'Troya'],
    fact: 'La ceniza del Vesubio sepultó Pompeya en un solo día. La ciudad permaneció oculta casi 1700 años.',
  },
  machu_picchu_builders: {
    q: '¿Qué pueblo construyó Machu Picchu?',
    a: ['Los incas', 'Los aztecas', 'Los mayas', 'Los romanos'],
    fact: 'Los incas construyeron Machu Picchu hacia 1450 y lo abandonaron cerca de un siglo después. Los españoles nunca lo encontraron.',
  },
  named_after_columbus: {
    q: '¿Qué país lleva el nombre de Cristóbal Colón?',
    fact: 'Colombia lleva el nombre de Colón, que nunca pisó su territorio.',
  },
  burma: {
    q: '¿Qué país se llamaba antes Birmania?',
    fact: 'Birmania pasó a llamarse Myanmar en 1989. Los dos nombres vienen de la misma palabra en birmano.',
  },
  first_olympics: {
    q: '¿Qué país organizó los primeros Juegos Olímpicos modernos, en 1896?',
    fact: 'Los primeros Juegos Olímpicos modernos se celebraron en Atenas en 1896, con 14 países participantes.',
  },
  rising_sun: {
    q: '¿Qué país es conocido como el País del Sol Naciente?',
    fact: 'El nombre japonés de Japón, Nihon, significa «origen del sol».',
  },
  great_wall_purpose: {
    q: '¿Por qué se construyó la Gran Muralla China?',
    a: ['Para frenar a invasores del norte', 'Para detener inundaciones', 'Para marcar una ruta comercial', 'Para contener el desierto'],
    fact: 'La Gran Muralla se construyó a lo largo de unos 2000 años para protegerse de los ataques del norte. No se puede ver desde la Luna.',
  },
  named_after_silver: {
    q: '¿Qué país lleva el nombre de la plata?',
    fact: 'Argentina viene de «argentum», plata en latín. Los primeros exploradores creían que la región estaba llena de ella.',
  },
  named_after_bolivar: {
    q: '¿Qué país lleva el nombre del líder independentista Simón Bolívar?',
    fact: 'Bolivia tomó el nombre de Simón Bolívar en 1825. Bolívar ayudó a liberar a seis países del dominio español.',
  },
  ceylon: {
    q: '¿Qué país se llamaba antes Ceilán?',
    fact: 'Ceilán pasó a ser Sri Lanka en 1972. El nombre antiguo sigue vivo en el té de Ceilán.',
  },
  siam: {
    q: '¿Qué país se llamaba antes Siam?',
    fact: 'Siam cambió su nombre por el de Tailandia en 1939. El nombre significa «tierra de los libres».',
  },
  never_colonised_thailand: {
    q: '¿Qué país del Sudeste Asiático nunca fue colonizado por una potencia europea?',
    fact: 'Tailandia siguió siendo independiente mientras Gran Bretaña y Francia se quedaban con las tierras a ambos lados.',
  },
  alaska_sale: {
    q: '¿Qué país vendió Alaska a Estados Unidos?',
    fact: 'Rusia vendió Alaska en 1867 por 7,2 millones de dólares, unos dos centavos por acre.',
  },
  berlin_wall: {
    q: '¿En qué año cayó el Muro de Berlín?',
    a: ['1989', '1979', '1985', '1991'],
    fact: 'El Muro de Berlín dividió la ciudad durante 28 años. Se abrió el 9 de noviembre de 1989.',
  },
  czechoslovakia: {
    q: 'En 1993 Checoslovaquia se dividió en la República Checa y ¿qué otro país?',
    fact: 'Checoslovaquia se dividió de forma pacífica en la República Checa y Eslovaquia el 1 de enero de 1993.',
  },
  new_amsterdam: {
    q: 'Nueva York se llamó antes Nueva Ámsterdam. ¿Qué país la fundó?',
    fact: 'Los neerlandeses fundaron Nueva Ámsterdam en la década de 1620. Los ingleses la tomaron en 1664 y la llamaron Nueva York.',
  },
  saigon: {
    q: '¿Qué ciudad se llamaba antes Saigón?',
    a: ['Ciudad Ho Chi Minh', 'Hanói', 'Bangkok', 'Nom Pen'],
    fact: 'Saigón pasó a llamarse Ciudad Ho Chi Minh en 1976. Mucha gente allí la sigue llamando Saigón.',
  },
  vikings_america: {
    q: '¿Qué europeos llegaron a América del Norte unos 500 años antes que Colón?',
    a: ['Los vikingos', 'Los romanos', 'Los portugueses', 'Los griegos'],
    fact: 'Los vikingos fundaron un asentamiento en Terranova, Canadá, hacia el año 1000.',
  },
  paper_money: {
    q: '¿Qué país fue el primero en usar papel moneda?',
    fact: 'El papel moneda se usó por primera vez en China hace más de 1000 años. Europa lo adoptó unos 600 años después.',
  },
  costa_rica_no_army: {
    q: '¿Qué país abolió su ejército en 1948?',
    fact: 'Costa Rica no tiene ejército desde 1948. Ese dinero va a la educación y la sanidad.',
  },
  australia_name: {
    q: '¿Qué significa la palabra latina de la que viene el nombre Australia?',
    a: ['Del sur', 'Dorada', 'Isla', 'Lejana'],
    fact: 'Los mapas antiguos mostraban una tierra desconocida del sur, «Terra Australis», mucho antes de que ningún europeo viera Australia.',
  },
  montenegro_meaning: {
    q: '¿Qué país debe su nombre a una montaña negra?',
    fact: 'Montenegro significa monte negro. El nombre alude a los bosques oscuros del monte Lovćen.',
  },
  costa_rica_meaning: {
    q: '¿Qué país debe su nombre a un litoral lleno de riquezas?',
    fact: 'El nombre Costa Rica alude a las riquezas de su costa. Los exploradores esperaban encontrar oro allí y encontraron muy poco.',
  },
  sierra_leone_meaning: {
    q: '¿Qué país debe su nombre a unas montañas del león?',
    fact: 'Un explorador portugués llamó a esas colinas Serra Lyoa, Montañas del León, en 1462. El nombre quizá venga de truenos que sonaban como rugidos.',
  },
  singapore_meaning: {
    q: '¿Qué país tiene un nombre que significa Ciudad del León?',
    fact: 'Singapur significa Ciudad del León en sánscrito. Allí nunca han vivido leones. El animal de la leyenda probablemente era un tigre.',
  },
  bangladesh_split: {
    q: 'Bangladés se independizó en 1971. ¿De qué país formaba parte antes?',
    fact: 'Bangladés fue Pakistán Oriental hasta 1971. Lo separaban del resto de Pakistán 1600 kilómetros de territorio indio.',
  },
  zaire: {
    q: '¿Qué país se llamó Zaire de 1971 a 1997?',
    fact: 'La RD del Congo se llamó Zaire durante 26 años. Zaire era un nombre antiguo del río Congo.',
  },
  rhodesia: {
    q: '¿Qué país se llamó Rodesia hasta 1980?',
    fact: 'Rodesia pasó a ser Zimbabue en 1980. El nuevo nombre viene del Gran Zimbabue, una antigua ciudad de piedra en ruinas.',
  },
  swaziland: {
    q: '¿Qué país dejó de llamarse Suazilandia en 2018?',
    fact: 'El rey cambió el nombre de Suazilandia por Esuatini en 2018, en parte porque en inglés la gente lo confundía con Suiza.',
  },
  edo: {
    q: '¿Qué ciudad se llamó Edo hasta 1868?',
    a: ['Tokio', 'Kioto', 'Osaka', 'Nara'],
    fact: 'Edo pasó a llamarse Tokio, «capital del este», cuando el emperador se trasladó allí desde Kioto en 1868.',
  },
  not_yugoslavia: {
    q: '¿Cuál de estos países nunca formó parte de Yugoslavia?',
    fact: 'Yugoslavia se dividió en siete países. Albania nunca fue uno de ellos.',
  },
  soviet_republics: {
    q: '¿En cuántos países se dividió la Unión Soviética?',
    a: ['15', '9', '12', '21'],
    fact: 'La Unión Soviética desapareció en 1991 y sus 15 repúblicas se convirtieron en países independientes. Rusia es con mucho el más grande.',
  },
  panama_split: {
    q: '¿De qué país se separó Panamá en 1903?',
    fact: 'Panamá se separó de Colombia en 1903 con ayuda de Estados Unidos, que quería construir el canal.',
  },
  eritrea_split: {
    q: '¿De qué país se independizó Eritrea en 1993?',
    fact: 'Eritrea se separó de Etiopía en 1993 tras una guerra de 30 años. Desde entonces Etiopía no tiene costa.',
  },
  singapore_expelled: {
    q: '¿Qué país se independizó en 1965 al ser expulsado de Malasia?',
    fact: 'Singapur es el único país de la época moderna que se independizó en contra de su voluntad.',
  },
  women_vote: {
    q: '¿Qué país fue el primero en dar el voto a las mujeres, en 1893?',
    fact: 'Nueva Zelanda dio el derecho al voto a todas las mujeres en 1893, el primer país autónomo en hacerlo.',
  },
  tenochtitlan: {
    q: '¿Sobre qué ciudad azteca se construyó Ciudad de México?',
    a: ['Tenochtitlan', 'Cuzco', 'Chichén Itzá', 'Tikal'],
    fact: 'Tenochtitlan estaba en una isla de un lago. El lago se desecó, y Ciudad de México sigue hundiéndose poco a poco en su lecho blando.',
  },
  tulips: {
    q: '¿De qué país llegaron los tulipanes a Países Bajos?',
    fact: 'Los tulipanes llegaron a Países Bajos desde el Imperio otomano, hoy Turquía, en el siglo XVI. En menos de un siglo, un solo bulbo podía costar tanto como una casa.',
  },
  oldest_monarchy: {
    q: '¿Qué país tiene la monarquía ininterrumpida más antigua del mundo?',
    fact: 'La familia imperial de Japón reina desde hace más de 1500 años y, según la tradición, desde el 660 a. C.',
  },
  named_after_philip: {
    q: '¿Qué país lleva el nombre de un príncipe español que después fue rey?',
    fact: 'Los exploradores españoles dieron nombre a las islas en 1543 en honor del príncipe Felipe, que en 1556 se convirtió en el rey Felipe II de España.',
  },
  little_venice: {
    q: '¿Qué país tiene un nombre que significa pequeña Venecia?',
    fact: 'Los exploradores vieron casas sobre pilotes en el lago de Maracaibo y llamaron a esa tierra Venezuela, pequeña Venecia.',
  },
  canada_name: {
    q: '¿Qué significa la palabra iroquesa de la que viene el nombre Canadá?',
    a: ['Aldea', 'Tierra fría', 'Río grande', 'Arce'],
    fact: 'La palabra «kanata» significa aldea. El explorador Jacques Cartier la tomó como nombre de todo el país.',
  },
  great_wall_length: {
    q: '¿Cuánto mide la Gran Muralla China, contando todos sus tramos?',
    a: ['Unos 21.000 km', 'Unos 2000 km', 'Unos 6000 km', 'Unos 50.000 km'],
    fact: 'Todos los tramos de la Gran Muralla suman unos 21.000 kilómetros, más de la mitad de la vuelta a la Tierra.',
  },
  named_after_woman: {
    q: '¿Qué país lleva el nombre de una santa?',
    fact: 'Santa Lucía lleva el nombre de santa Lucía de Siracusa, que vivió hace unos 1700 años.',
  },
  upper_volta: {
    q: '¿Qué país se llamó Alto Volta hasta 1984?',
    fact: 'Alto Volta pasó a llamarse Burkina Faso en 1984. El nombre significa «tierra de gente honesta».',
  },
  pakistan_acronym: {
    q: '¿El nombre de qué país se inventó en 1933 a partir de los nombres de sus regiones?',
    fact: 'Pakistán toma letras de Punyab, Afgania, Kashmir (Cachemira), Sind y Baluchistán. También significa «tierra de los puros».',
  },
  shortest_war: {
    q: 'La guerra más corta de la historia duró unos 38 minutos. ¿Qué país luchó contra Zanzíbar?',
    fact: 'La guerra entre el Reino Unido y Zanzíbar empezó y terminó la mañana del 27 de agosto de 1896.',
  },
  named_after_prawns: {
    q: '¿Qué país lleva el nombre de unos crustáceos?',
    fact: 'Unos marinos portugueses encontraron un río lleno de camarones y lo llamaron Rio dos Camarões. El nombre se convirtió en Camerún.',
  },
  christiania: {
    q: '¿Qué capital se llamó Christiania hasta 1925?',
    a: ['Oslo', 'Copenhague', 'Estocolmo', 'Helsinki'],
    fact: 'Oslo pasó a llamarse Christiania en 1624, por un rey danés. Recuperó su antiguo nombre en 1925.',
  },
  norway_independence: {
    q: '¿Con qué país puso fin Noruega a su unión en 1905?',
    fact: 'Noruega estuvo unida a Dinamarca unos 400 años y después a Suecia hasta 1905.',
  },

  // ─── culture ───
  brazil_language: {
    q: '¿Cuál es la lengua principal de Brasil?',
    a: ['Portugués', 'Español', 'Brasileño', 'Francés'],
    fact: 'Brasil es el único país de América donde se habla portugués, y tiene más hablantes de portugués que ningún otro país.',
  },
  lego: {
    q: '¿De qué país es LEGO?',
    fact: 'LEGO se fundó en Dinamarca en 1932. El nombre viene del danés «leg godt», juega bien.',
  },
  reggae: {
    q: '¿De qué país viene el reggae?',
    fact: 'El reggae nació en Jamaica a finales de los años sesenta. Bob Marley lo llevó por todo el mundo.',
  },
  haka: {
    q: '¿De qué país es el haka, una danza tradicional?',
    fact: 'El haka es una danza ceremonial del pueblo maorí. La selección de rugby de Nueva Zelanda baila uno antes de cada partido.',
  },
  yen: {
    q: '¿Qué país usa el yen?',
    fact: 'El yen es la moneda de Japón desde 1871. La palabra significa «redondo».',
  },
  sushi: {
    q: '¿De qué país viene el sushi?',
    fact: 'El sushi nació como una forma de conservar el pescado en arroz fermentado. El estilo fresco que se conoce hoy empezó en Tokio en la década de 1820.',
  },
  most_coffee: {
    q: '¿Qué país produce más café?',
    fact: 'Brasil lleva más de 150 años produciendo más café que ningún otro país, cerca de un tercio del total mundial.',
  },
  most_native_speakers: {
    q: '¿Qué idioma tiene más hablantes nativos?',
    a: ['Chino mandarín', 'Inglés', 'Español', 'Hindi'],
    fact: 'El chino mandarín tiene más de 900 millones de hablantes nativos. El inglés tiene más hablantes si se cuentan los que lo hablan como segunda lengua.',
  },
  oktoberfest: {
    q: '¿En qué ciudad se celebra el Oktoberfest?',
    a: ['Múnich', 'Berlín', 'Viena', 'Hamburgo'],
    fact: 'El Oktoberfest se celebra en Múnich, Alemania. Pese a su nombre, que alude a octubre, casi todo transcurre en septiembre.',
  },
  pizza: {
    q: '¿De qué ciudad italiana viene la pizza moderna?',
    a: ['Nápoles', 'Roma', 'Venecia', 'Milán'],
    fact: 'La pizza tal como se conoce hoy viene de Nápoles. La Margarita, con los colores de la bandera italiana, lleva el nombre de una reina.',
  },
  city_of_light: {
    q: '¿Qué ciudad es conocida como la Ciudad de la Luz?',
    a: ['París', 'Las Vegas', 'Tokio', 'Viena'],
    fact: 'París fue una de las primeras ciudades de Europa en iluminar sus calles, y un centro del saber en el Siglo de las Luces.',
  },
  hawaiian_pizza: {
    q: '¿En qué país se inventó la pizza hawaiana?',
    fact: 'La pizza hawaiana se inventó en 1962 en Ontario, Canadá. La creó Sam Panopoulos, nacido en Grecia.',
  },
  sauna_word: {
    q: '¿De qué idioma viene la palabra sauna?',
    a: ['Finés', 'Sueco', 'Ruso', 'Alemán'],
    fact: 'Finlandia tiene unos 3 millones de saunas para 5,6 millones de habitantes.',
  },
  most_official_language: {
    q: '¿Qué idioma es lengua oficial en más países?',
    a: ['Inglés', 'Francés', 'Español', 'Árabe'],
    fact: 'El inglés es lengua oficial en más de 55 países. El francés es el segundo.',
  },
  switzerland_languages: {
    q: '¿Cuántas lenguas nacionales tiene Suiza?',
    a: ['Cuatro', 'Una', 'Dos', 'Tres'],
    fact: 'Suiza tiene cuatro lenguas nacionales: alemán, francés, italiano y romanche.',
  },
  most_spanish_speakers: {
    q: '¿Qué país tiene más hispanohablantes?',
    fact: 'México tiene unos 130 millones de hispanohablantes, más del doble que España.',
  },
  no_euro: {
    q: '¿Cuál de estos países no usa el euro?',
    fact: 'Suecia está en la Unión Europea, pero conservó su propia moneda, la corona.',
  },
  land_of_smiles: {
    q: '¿Qué país es conocido como el País de las Sonrisas?',
    fact: 'Tailandia lleva décadas promocionándose ante los visitantes como el País de las Sonrisas.',
  },
  buenos_aires_meaning: {
    q: '¿Qué capital tiene un nombre que alude al buen aire?',
    a: ['Buenos Aires', 'Bogotá', 'Lima', 'Santiago'],
    fact: 'El nombre Buenos Aires alude al buen aire o a los vientos favorables. Los marinos le dieron el nombre de su patrona.',
  },
  windmills: {
    q: '¿Qué país es famoso por sus molinos de viento, sus tulipanes y sus zuecos?',
    fact: 'Países Bajos llegó a tener unos 10.000 molinos de viento. Muchos se construyeron para sacar el agua de tierras bajo el nivel del mar.',
  },
  aztec_chocolate: {
    q: 'Los aztecas tomaban el chocolate como una bebida amarga. ¿En qué país actual vivían?',
    fact: 'Los aztecas tomaban el chocolate frío, amargo y con chile. El azúcar se añadió más tarde, en Europa.',
  },
  panama_hat: {
    q: '¿En qué país se hacen los sombreros de Panamá?',
    fact: 'Los sombreros de Panamá siempre se han tejido en Ecuador. Recibieron ese nombre porque se enviaban a través de Panamá.',
  },
  dollar_ecuador: {
    q: '¿Qué país de América del Sur usa el dólar estadounidense como moneda?',
    fact: 'Ecuador renunció a su propia moneda, el sucre, y adoptó el dólar en 2000.',
  },
  spain_anthem: {
    q: '¿Qué país tiene un himno nacional sin letra?',
    fact: 'El himno de España, la Marcha Real, no tiene letra oficial. En los partidos, el público lo tararea.',
  },
  village_named_hell: {
    q: 'Un pueblo llamado Hell, infierno en inglés, se congela cada invierno. ¿En qué país está?',
    fact: 'Hell es un pueblo de Noruega con estación de tren. En invierno la temperatura puede bajar a 20 grados Celsius bajo cero.',
  },
  ethiopian_calendar: {
    q: '¿Qué país usa un calendario de 13 meses?',
    fact: 'El calendario de Etiopía tiene 12 meses de 30 días y un decimotercer mes corto. Va entre siete y ocho años por detrás del calendario occidental.',
  },
  most_bicycles: {
    q: '¿Qué país tiene más bicicletas que habitantes?',
    fact: 'Países Bajos tiene unos 23 millones de bicicletas para 18 millones de habitantes.',
  },
  greek_anthem: {
    q: '¿Qué país tiene un himno nacional de 158 estrofas?',
    fact: 'El himno de Grecia, el Himno a la Libertad, es un poema de 158 estrofas. Normalmente solo se cantan las dos primeras.',
  },
  bhutan_tv: {
    q: '¿Qué país no permitió la televisión hasta 1999?',
    fact: 'Bután fue el último país del mundo en introducir la televisión, en 1999. Internet llegó el mismo año.',
  },
  city_named_batman: {
    q: '¿En qué país hay una ciudad llamada Batman?',
    fact: 'Batman es una ciudad de unos 450.000 habitantes del sureste de Turquía. Lleva el nombre del río Batman.',
  },
  addis_ababa_meaning: {
    q: '¿Qué capital tiene un nombre que significa Flor Nueva?',
    a: ['Adís Abeba', 'Nairobi', 'Kampala', 'Acra'],
    fact: 'Adís Abeba, la capital de Etiopía, significa «flor nueva» en amhárico. La ciudad se fundó en 1886.',
  },
  kuala_lumpur_meaning: {
    q: '¿Qué capital tiene un nombre que significa Confluencia Fangosa?',
    a: ['Kuala Lumpur', 'Yakarta', 'Manila', 'Hanói'],
    fact: 'Kuala Lumpur, la capital de Malasia, nació como un campamento minero de estaño donde se unen dos ríos fangosos.',
  },

  // ─── second batch ───
  // ─── flags ───
  wales_dragon: {
    q: '¿Qué parte del Reino Unido tiene un dragón rojo en su bandera?',
    a: ['Gales', 'Escocia', 'Inglaterra', 'Irlanda del Norte'],
    fact: 'El dragón rojo representa a Gales desde hace más de 1000 años. Gales es la única parte del Reino Unido que no aparece en la Union Jack.',
  },
  union_jack_crosses: {
    q: '¿Las cruces de cuántos santos patronos combina la Union Jack?',
    a: ['Tres', 'Dos', 'Cuatro', 'Cinco'],
    fact: 'La Union Jack superpone las cruces de san Jorge de Inglaterra, san Andrés de Escocia y san Patricio de Irlanda.',
  },
  sweden_cross: {
    q: '¿Qué bandera es una cruz amarilla sobre azul?',
    fact: 'La bandera de Suecia es una cruz nórdica amarilla sobre azul. Ucrania usa los mismos dos colores en dos franjas.',
  },
  ukraine_stripes: {
    q: 'Azul arriba, amarillo abajo. ¿Qué bandera es?',
    fact: 'La bandera de Ucrania se suele describir como un cielo azul sobre campos de trigo dorado.',
  },
  turkey_crescent: {
    q: '¿Qué bandera es una media luna y una estrella blancas sobre rojo liso?',
    fact: 'La bandera de Turquía es una media luna y una estrella blancas sobre rojo. La de Túnez se parece, pero las pone dentro de un círculo blanco.',
  },
  argentina_sun: {
    q: 'Celeste, blanco y celeste, con un sol en el centro. ¿Qué bandera es?',
    fact: 'La bandera de Argentina tiene un sol dorado con cara, el Sol de Mayo, en el centro de su franja blanca.',
  },
  finland_cross: {
    q: '¿Qué bandera es una cruz azul sobre blanco?',
    fact: 'La bandera de Finlandia es una cruz azul sobre blanco. Se suele decir que el azul representa sus lagos y el blanco la nieve.',
  },
  india_wheel_colours: {
    q: '¿Qué bandera es azafrán, blanca y verde con una rueda azul en el centro?',
    fact: 'La bandera de la India es azafrán, blanca y verde. La de Níger usa colores parecidos con un círculo naranja en lugar de una rueda.',
  },
  stars_and_stripes: {
    q: '¿Qué apodo se suele dar a la bandera de Estados Unidos?',
    a: ['Barras y estrellas', 'La Union Jack', 'La Tricolor', 'La Red Ensign'],
    fact: 'La bandera de Estados Unidos se conoce como las barras y estrellas. Otro apodo es Old Glory.',
  },
  vietnam_star: {
    q: '¿Qué bandera es una sola estrella amarilla sobre rojo?',
    fact: 'La bandera de Vietnam es una estrella amarilla sobre rojo. La de Marruecos tiene una estrella verde sobre rojo.',
  },
  most_stars: {
    q: '¿Qué bandera nacional tiene más estrellas?',
    fact: 'La bandera de Estados Unidos tiene 50 estrellas. Le sigue Brasil, con 27.',
  },
  belgium_stripes: {
    q: 'Negro, amarillo y rojo en franjas verticales. ¿Qué bandera es?',
    fact: 'La bandera de Bélgica es negra, amarilla y roja en franjas verticales. La de Alemania es negra, roja y dorada en franjas horizontales.',
  },
  poland_white_red: {
    q: '¿Qué bandera es blanca arriba y roja abajo?',
    fact: 'La bandera de Polonia es blanco sobre rojo. Indonesia y Mónaco tienen los mismos dos colores al revés.',
  },
  nepal_moon_sun: {
    q: '¿Qué dos figuras hay dentro de la bandera de Nepal?',
    a: ['Una luna y un sol', 'Dos estrellas', 'Una espada y un escudo', 'Un árbol y un río'],
    fact: 'La bandera de Nepal muestra una luna y un sol, con el deseo de que el país dure tanto como ellos.',
  },
  canada_leaf_points: {
    q: '¿Cuántas puntas tiene la hoja de arce de la bandera de Canadá?',
    a: ['11', '7', '9', '13'],
    fact: 'La hoja de la bandera de Canadá es un diseño simplificado con 11 puntas. Las hojas de arce reales tienen más.',
  },
  australia_stars: {
    q: '¿Cuántas estrellas tiene la bandera de Australia?',
    a: ['Seis', 'Cuatro', 'Cinco', 'Siete'],
    fact: 'La bandera de Australia tiene seis estrellas: cinco en la Cruz del Sur y una gran estrella de siete puntas bajo la Union Jack.',
  },
  cuba_triangle: {
    q: '¿Qué bandera tiene franjas azules y blancas y una estrella blanca sobre un triángulo rojo?',
    fact: 'La bandera de Cuba se diseñó en 1849. La de Puerto Rico usa el mismo diseño con los colores intercambiados.',
  },
  czech_triangle: {
    q: '¿Qué bandera tiene un triángulo azul que entra en franjas blanca y roja?',
    fact: 'La República Checa conservó la antigua bandera de Checoslovaquia cuando los dos países se separaron en 1993.',
  },
  austria_stripes: {
    q: 'Rojo, blanco y rojo en tres franjas horizontales iguales. ¿Qué bandera es?',
    fact: 'La bandera de Austria es una de las más antiguas del mundo. Según la leyenda, viene de la túnica blanca de un duque empapada en sangre salvo bajo el cinturón.',
  },
  thailand_stripes: {
    q: '¿Qué bandera tiene franjas roja, blanca y azul, con una franja azul ancha en el centro?',
    fact: 'La bandera de Tailandia ondea desde 1917. La de Costa Rica tiene el mismo diseño con el azul y el rojo intercambiados.',
  },
  guatemala_quetzal: {
    q: '¿Qué bandera muestra un ave llamada quetzal?',
    fact: 'El quetzal es el ave nacional de Guatemala. La moneda del país también se llama quetzal.',
  },
  colombia_yellow: {
    q: 'Franjas amarilla, azul y roja, la amarilla el doble de ancha, y sin escudo. ¿Qué bandera es?',
    fact: 'La bandera de Colombia tiene una franja amarilla ancha. Ecuador usa las mismas franjas y añade su escudo.',
  },
  ghana_star: {
    q: '¿Qué bandera tiene una estrella negra en el centro de una franja dorada?',
    fact: 'La estrella negra de la bandera de Ghana representa la libertad africana. La selección de fútbol de Ghana se apoda las Estrellas Negras.',
  },
  malaysia_stripes: {
    q: '¿Qué bandera tiene 14 franjas rojas y blancas?',
    fact: 'La bandera de Malasia tiene 14 franjas, por sus 13 estados y el gobierno federal. La de Estados Unidos tiene 13.',
  },
  kosovo_map: {
    q: '¿Qué bandera muestra un mapa dorado del país bajo seis estrellas blancas?',
    fact: 'La bandera de Kosovo muestra su propia silueta. Las seis estrellas representan a sus principales grupos étnicos.',
  },
  bosnia_triangle: {
    q: '¿Qué bandera tiene un triángulo amarillo y una fila de estrellas blancas sobre azul?',
    fact: 'El triángulo de la bandera de Bosnia y Herzegovina sigue más o menos la forma del país.',
  },
  dominican_bible: {
    q: '¿Qué bandera muestra una Biblia abierta?',
    fact: 'La bandera de la República Dominicana es la única bandera nacional con una Biblia en su diseño.',
  },
  honduras_stars: {
    q: '¿Qué bandera tiene cinco estrellas azules en el centro de una franja blanca?',
    fact: 'Las cinco estrellas de la bandera de Honduras representan las cinco naciones de la antigua República Federal de Centroamérica.',
  },
  chile_lone_star: {
    q: '¿Qué bandera tiene una franja blanca, una franja roja y una estrella blanca sobre un cuadrado azul?',
    fact: 'La bandera de Chile se llama La Estrella Solitaria.',
  },
  somalia_star: {
    q: '¿Qué bandera es una sola estrella blanca sobre celeste?',
    fact: 'Las cinco puntas de la estrella de la bandera de Somalia representan las cinco regiones donde vive el pueblo somalí.',
  },
  palau_moon: {
    q: '¿Qué bandera es un círculo amarillo sobre celeste?',
    fact: 'El círculo amarillo de la bandera de Palaos es una luna llena. Está un poco descentrado, como el círculo rojo de Bangladés.',
  },
  armenia_stripes: {
    q: 'Franjas horizontales roja, azul y naranja. ¿Qué bandera es?',
    fact: 'La bandera de Armenia es roja, azul y naranja. Se suele decir que el naranja representa el trabajo duro del país.',
  },
  moldova_romania: {
    q: '¿La bandera de qué país parece la de Rumanía con un escudo en el centro?',
    fact: 'La bandera de Moldavia es azul, amarilla y roja con un águila en el centro. La de Andorra también se parece.',
  },
  seychelles_rays: {
    q: '¿Qué bandera tiene cinco bandas de colores que se abren en abanico desde la esquina inferior izquierda?',
    fact: 'Seychelles adoptó su bandera en abanico en 1996. Las bandas se abren para mostrar un país que avanza hacia el futuro.',
  },
  laos_circle: {
    q: '¿Qué bandera tiene un círculo blanco sobre una banda azul entre dos franjas rojas?',
    fact: 'El círculo blanco de la bandera de Laos se suele interpretar como la luna llena sobre el río Mekong.',
  },
  lithuania_stripes: {
    q: 'Franjas horizontales amarilla, verde y roja, de arriba abajo. ¿Qué bandera es?',
    fact: 'La bandera de Lituania es amarilla, verde y roja. Bolivia usa los mismos colores en el orden rojo, amarillo, verde.',
  },
  mauritius_stripes: {
    q: '¿Qué bandera tiene cuatro franjas horizontales iguales: roja, azul, amarilla y verde?',
    fact: 'Las cuatro franjas de Mauricio representan la lucha por la libertad, el océano Índico, la luz de la independencia y las tierras de cultivo de la isla.',
  },
  mongolia_soyombo: {
    q: '¿Qué bandera muestra el soyombo, un símbolo del fuego, el sol y la luna?',
    fact: 'El soyombo de la bandera de Mongolia lo creó en 1686 un monje budista. También es una letra de la escritura soyombo.',
  },

  // ─── records ───
  largest_south_america: {
    q: '¿Cuál es el país más grande de América del Sur?',
    fact: 'Brasil ocupa casi la mitad de América del Sur y limita con todos los demás países de la región salvo Chile y Ecuador.',
  },
  most_people_africa: {
    q: '¿Qué país de África tiene más habitantes?',
    fact: 'Nigeria tiene más de 220 millones de habitantes, cerca de una de cada siete personas de África.',
  },
  driest_continent: {
    q: '¿Cuál es el continente más seco?',
    a: ['Antártida', 'África', 'Australia', 'Asia'],
    fact: 'La Antártida es el continente más seco. Australia es el más seco de los habitados.',
  },
  tallest_statue: {
    q: '¿Qué país tiene la estatua más alta del mundo?',
    fact: 'La Estatua de la Unidad, en la India, mide 182 metros, cerca del doble que la Estatua de la Libertad con su pedestal.',
  },
  largest_in_asia: {
    q: '¿Cuál es el país más grande situado por completo en Asia?',
    fact: 'China ocupa unos 9,6 millones de kilómetros cuadrados. Rusia es mayor, pero una parte está en Europa.',
  },
  longest_river_europe: {
    q: '¿Cuál es el río más largo de Europa?',
    a: ['Volga', 'Danubio', 'Rin', 'Támesis'],
    fact: 'El Volga mide unos 3500 kilómetros, todos dentro de Rusia, y desemboca en el mar Caspio.',
  },
  longest_river_asia: {
    q: '¿Cuál es el río más largo de Asia?',
    a: ['Yangtsé', 'Mekong', 'Ganges', 'Indo'],
    fact: 'El Yangtsé, en China, mide unos 6300 kilómetros, el tercer río más largo del mundo.',
  },
  highest_north_america: {
    q: '¿Cuál es la montaña más alta de América del Norte?',
    a: ['Denali', 'Monte Whitney', 'Monte Logan', 'Pico de Orizaba'],
    fact: 'El Denali, en Alaska, se eleva 6190 metros. Su nombre significa «el alto» en la lengua koyukón.',
  },
  largest_middle_east: {
    q: '¿Cuál es el país más grande de Oriente Medio?',
    fact: 'Arabia Saudita ocupa unos 2,15 millones de kilómetros cuadrados, la mayor parte de la península arábiga.',
  },
  longest_river_us: {
    q: '¿Cuál es el río más largo de Estados Unidos?',
    a: ['Misuri', 'Misisipi', 'Colorado', 'Ohio'],
    fact: 'El Misuri es un poco más largo que el Misisipi. Se une al Misisipi justo al norte de San Luis.',
  },
  smallest_asia: {
    q: '¿Cuál es el país más pequeño de Asia?',
    fact: 'Maldivas tiene unos 300 kilómetros cuadrados de tierra, repartidos en más de 1000 islas de coral.',
  },
  smallest_americas: {
    q: '¿Cuál es el país más pequeño de América?',
    fact: 'San Cristóbal y Nieves ocupa 261 kilómetros cuadrados en dos islas del Caribe.',
  },
  smallest_oceania: {
    q: '¿Cuál es el país más pequeño de Oceanía?',
    fact: 'Nauru ocupa 21 kilómetros cuadrados. Es el tercer país más pequeño del mundo, después de la Ciudad del Vaticano y Mónaco.',
  },
  longest_rail_tunnel: {
    q: '¿Qué país tiene el túnel ferroviario más largo del mundo?',
    fact: 'El túnel de base de San Gotardo, en Suiza, recorre 57 kilómetros bajo los Alpes. Se inauguró en 2016.',
  },
  largest_central_america: {
    q: '¿Cuál es el país más grande de América Central?',
    fact: 'Nicaragua ocupa unos 130.000 kilómetros cuadrados y tiene los dos lagos más grandes de América Central.',
  },
  largest_lake_europe: {
    q: '¿Cuál es el lago más grande de Europa?',
    a: ['El lago Ladoga', 'El lago Lemán', 'El lago Vänern', 'El lago Balaton'],
    fact: 'El lago Ladoga, cerca de San Petersburgo, en Rusia, ocupa unos 17.700 kilómetros cuadrados.',
  },
  largest_pyramid: {
    q: '¿En qué país está la pirámide más grande del mundo por volumen?',
    fact: 'La Gran Pirámide de Cholula, en México, tiene más volumen que cualquiera de Egipto. Parece una colina con una iglesia encima.',
  },
  highest_town: {
    q: '¿En qué país está la ciudad más alta del mundo, a unos 5100 metros?',
    fact: 'La Rinconada, en Perú, es un pueblo minero de oro en lo alto de los Andes. Allí viven decenas de miles de personas.',
  },

  // ─── nature ───
  bald_eagle: {
    q: '¿De qué país es ave nacional el águila calva?',
    fact: 'El águila calva es símbolo de Estados Unidos desde 1782. No es calva: tiene la cabeza cubierta de plumas blancas.',
  },
  koala: {
    q: 'Los koalas solo viven en libertad en un país. ¿Cuál?',
    fact: 'Los koalas viven en el este de Australia y casi solo comen hojas de eucalipto. Duermen hasta 20 horas al día.',
  },
  platypus: {
    q: 'El ornitorrinco, un mamífero que pone huevos, ¿en qué país vive?',
    fact: 'El ornitorrinco solo vive en el este de Australia. Cuando el primero llegó a Gran Bretaña, los científicos pensaron que era falso.',
  },
  maple_syrup: {
    q: '¿Qué país produce la mayor parte del jarabe de arce del mundo?',
    fact: 'Canadá produce cerca de tres cuartas partes del jarabe de arce del mundo, sobre todo en Quebec.',
  },
  hanami: {
    q: 'El hanami, hacer un pícnic bajo los cerezos en flor, es una costumbre de primavera de ¿qué país?',
    fact: 'En Japón se sigue de cerca cada primavera el pronóstico de los cerezos, mientras la floración avanza hacia el norte por las islas.',
  },
  northern_lights: {
    q: '¿En cuál de estos países se puede ver la aurora boreal?',
    fact: 'La aurora boreal brilla cuando partículas del sol chocan con la alta atmósfera. Se ve mejor cerca del círculo polar ártico.',
  },
  mount_fuji: {
    q: '¿En qué país está el monte Fuji?',
    fact: 'El monte Fuji es un volcán activo de 3776 metros. Su última erupción fue en 1707.',
  },
  uluru: {
    q: 'Uluru, una enorme roca roja en el desierto, ¿en qué país está?',
    fact: 'Uluru se alza 348 metros sobre la llanura en el centro de Australia. Es sagrado para el pueblo anangu.',
  },
  grand_canyon: {
    q: '¿En qué país está el Gran Cañón?',
    fact: 'El Gran Cañón, en Arizona, lo excavó el río Colorado. En algunos puntos tiene 1,8 kilómetros de profundidad.',
  },
  great_lakes: {
    q: '¿Cuántos Grandes Lagos hay en América del Norte?',
    a: ['Cinco', 'Tres', 'Cuatro', 'Siete'],
    fact: 'Los cinco Grandes Lagos son el Superior, el Míchigan, el Hurón, el Erie y el Ontario. Juntos tienen cerca de una quinta parte del agua dulce superficial del mundo.',
  },
  thames: {
    q: '¿Por qué ciudad pasa el río Támesis?',
    a: ['Londres', 'París', 'Dublín', 'Ámsterdam'],
    fact: 'El Támesis recorre unos 350 kilómetros por el sur de Inglaterra y atraviesa el centro de Londres.',
  },
  seine: {
    q: '¿Qué río pasa por París?',
    a: ['Sena', 'Rin', 'Loira', 'Támesis'],
    fact: 'El Sena atraviesa París camino del canal de la Mancha. Treinta y siete puentes lo cruzan en la ciudad.',
  },
  rafflesia: {
    q: 'La flor individual más grande del mundo, la rafflesia, ¿en cuál de estos países crece?',
    fact: 'La rafflesia puede medir un metro de ancho y huele a carne podrida, lo que atrae a las moscas que llevan su polen.',
  },
  baobab: {
    q: 'Madagascar es famosa por sus avenidas de ¿qué árbol?',
    a: ['Baobab', 'Secuoya', 'Roble', 'Cedro'],
    fact: 'Seis de las nueve especies de baobab crecen en Madagascar. Sus troncos gruesos almacenan agua para la estación seca.',
  },
  redwoods: {
    q: 'Los árboles más altos del mundo, las secuoyas rojas, ¿en qué país crecen?',
    fact: 'El árbol más alto conocido es una secuoya roja de California de unos 116 metros. Su ubicación exacta se mantiene en secreto.',
  },
  dodo: {
    q: 'El dodo solo vivía en una isla. ¿De qué país forma parte hoy?',
    fact: 'El dodo vivía en Mauricio. Había desaparecido a finales del siglo XVII, menos de un siglo después de la llegada de los marinos.',
  },
  tornadoes: {
    q: '¿Qué país tiene más tornados?',
    fact: 'Estados Unidos tiene unos 1200 tornados al año, más que ningún otro país.',
  },
  typhoons: {
    q: 'Huracanes y tifones son el mismo tipo de tormenta. ¿Dónde se llaman tifones?',
    a: ['En el Pacífico noroeste', 'En el Atlántico', 'En el océano Índico', 'En el Mediterráneo'],
    fact: 'La misma tormenta es un huracán en el Atlántico, un tifón en el Pacífico noroeste y un ciclón en el océano Índico.',
  },
  etna: {
    q: 'El Etna, uno de los volcanes más activos del mundo, ¿en qué país está?',
    fact: 'El Etna, en la isla de Sicilia, entra en erupción a menudo. Los agricultores cultivan uvas en su rico suelo volcánico.',
  },
  table_mountain: {
    q: '¿Sobre qué ciudad se alza la montaña de la Mesa, con su cima plana?',
    a: ['Ciudad del Cabo', 'Río de Janeiro', 'Sídney', 'Lisboa'],
    fact: 'La montaña de la Mesa se alza sobre Ciudad del Cabo, en Sudáfrica. Cuando las nubes caen por la cima, los vecinos lo llaman el mantel.',
  },
  ganges: {
    q: 'El Ganges, río sagrado del hinduismo, ¿por qué país pasa la mayor parte de su recorrido?',
    fact: 'El Ganges recorre unos 2500 kilómetros por el norte de la India y entra en Bangladés, donde llega al mar.',
  },
  yellowstone: {
    q: 'El primer parque nacional del mundo, Yellowstone, ¿en qué país está?',
    fact: 'Yellowstone se convirtió en parque nacional en 1872. Tiene cerca de la mitad de todos los géiseres de la Tierra.',
  },
  ireland_snakes: {
    q: '¿Cuál de estos países no tiene serpientes autóctonas?',
    fact: 'La leyenda atribuye a san Patricio la expulsión de las serpientes de Irlanda. En realidad, ninguna llegó después de la última glaciación.',
  },
  lake_michigan: {
    q: '¿Cuál de los Grandes Lagos está por completo en Estados Unidos?',
    a: ['El lago Míchigan', 'El lago Superior', 'El lago Erie', 'El lago Ontario'],
    fact: 'El lago Míchigan es el único de los Grandes Lagos que está por completo dentro de Estados Unidos. Los otros cuatro los comparte con Canadá.',
  },
  botswana_elephants: {
    q: '¿Qué país tiene más elefantes en libertad?',
    fact: 'Botsuana tiene unos 130.000 elefantes, cerca de un tercio de todos los elefantes de África.',
  },
  three_deserts: {
    q: 'Atacama, Gobi y Kalahari son ejemplos de ¿qué?',
    a: ['Un desierto', 'Una selva tropical', 'Un humedal', 'Una tundra'],
    fact: 'Los tres son desiertos: Atacama en Chile, Gobi en Mongolia y China, y Kalahari en el sur de África.',
  },

  // ─── geography ───
  hawaii: {
    q: '¿De qué país forma parte Hawái?',
    fact: 'Hawái se convirtió en el estado número 50 de Estados Unidos en 1959. Es el único estado formado solo por islas.',
  },
  tasmania: {
    q: '¿De qué país es Tasmania un estado insular?',
    fact: 'Tasmania está a unos 240 kilómetros al sur de la Australia continental. Es el hogar del demonio de Tasmania.',
  },
  sicily: {
    q: '¿A qué país pertenece la isla de Sicilia?',
    fact: 'Sicilia es la isla más grande del Mediterráneo. Está justo frente a la punta de la bota italiana.',
  },
  nz_main_islands: {
    q: '¿Cómo se llaman las dos islas principales de Nueva Zelanda?',
    a: ['Isla Norte e Isla Sur', 'Isla Este e Isla Oeste', 'Isla Superior e Isla Inferior', 'Isla Grande e Isla Pequeña'],
    fact: 'Las dos islas principales de Nueva Zelanda se llaman simplemente Isla Norte e Isla Sur.',
  },
  seven_continents: {
    q: '¿Cuántos continentes hay según el recuento más común?',
    a: ['Siete', 'Cinco', 'Seis', 'Ocho'],
    fact: 'El recuento más común es de siete continentes. Algunos países enseñan seis o cinco al unir algunos de ellos.',
  },
  five_oceans: {
    q: '¿Cuántos océanos hay?',
    a: ['Cinco', 'Tres', 'Cuatro', 'Siete'],
    fact: 'Hay cinco océanos: Pacífico, Atlántico, Índico, Austral y Ártico.',
  },
  equator_crosses: {
    q: '¿Cuál de estos continentes cruza el ecuador?',
    a: ['África', 'Europa', 'América del Norte', 'Australia'],
    fact: 'El ecuador cruza América del Sur, África y las islas de Asia. No toca Europa, América del Norte ni Australia.',
  },
  big_apple: {
    q: '¿Qué ciudad tiene el apodo de la Gran Manzana?',
    a: ['Nueva York', 'Chicago', 'Los Ángeles', 'Boston'],
    fact: 'A Nueva York la llaman la Gran Manzana desde los años veinte. El apodo se extendió a partir de los periodistas de carreras de caballos.',
  },
  big_ben: {
    q: '¿En qué ciudad está el Big Ben?',
    a: ['Londres', 'París', 'Berlín', 'Dublín'],
    fact: 'Big Ben es el nombre de la gran campana. La torre que la alberga es la torre Elizabeth, en Londres.',
  },
  colosseum: {
    q: '¿En qué ciudad está el Coliseo?',
    a: ['Roma', 'Atenas', 'Estambul', 'Nápoles'],
    fact: 'El Coliseo de Roma se inauguró en el año 80 y tenía capacidad para unas 50.000 personas.',
  },
  acropolis: {
    q: '¿En qué país está la Acrópolis?',
    fact: 'La Acrópolis se alza sobre una colina rocosa encima de Atenas. El Partenón, en lo alto, se terminó en el 432 a. C.',
  },
  stonehenge: {
    q: '¿En qué país está Stonehenge?',
    fact: 'Stonehenge, en Inglaterra, se construyó hace unos 5000 años. Algunas de sus piedras se trajeron de Gales, a unos 250 kilómetros.',
  },
  sydney_opera: {
    q: '¿En qué país está la Ópera de Sídney?',
    fact: 'La Ópera de Sídney se inauguró en 1973. La diseñó un arquitecto danés, Jørn Utzon.',
  },
  golden_gate: {
    q: '¿En qué ciudad está el puente Golden Gate?',
    a: ['San Francisco', 'Nueva York', 'Los Ángeles', 'Seattle'],
    fact: 'El puente Golden Gate se inauguró en 1937. Su color se llama naranja internacional.',
  },
  kremlin: {
    q: '¿En qué ciudad está el Kremlin?',
    a: ['Moscú', 'San Petersburgo', 'Kiev', 'Minsk'],
    fact: 'Kremlin significa fortaleza. El Kremlin de Moscú es el más conocido de los muchos kremlins de las ciudades rusas.',
  },
  forbidden_city: {
    q: '¿En qué ciudad está la Ciudad Prohibida?',
    a: ['Pekín', 'Shanghái', 'Tokio', 'Seúl'],
    fact: 'La Ciudad Prohibida de Pekín fue el hogar de los emperadores chinos durante unos 500 años. Tiene más de 8000 habitaciones.',
  },
  scotland_capital: {
    q: '¿Cuál es la capital de Escocia?',
    a: ['Edimburgo', 'Glasgow', 'Aberdeen', 'Inverness'],
    fact: 'Edimburgo es la capital de Escocia. Glasgow es su ciudad más grande.',
  },
  japan_main_islands: {
    q: '¿De cuántas islas principales está formado sobre todo Japón?',
    a: ['Cuatro', 'Dos', 'Tres', 'Seis'],
    fact: 'Las cuatro islas principales de Japón son Honshu, Hokkaido, Kyushu y Shikoku. Hay además unas 14.000 islas más pequeñas.',
  },
  corsica: {
    q: '¿A qué país pertenece la isla de Córcega?',
    fact: 'Córcega pertenece a Francia. Napoleón Bonaparte nació allí en 1769.',
  },
  crete: {
    q: '¿A qué país pertenece la isla de Creta?',
    fact: 'Creta es la isla griega más grande. Los minoicos construyeron palacios allí hace unos 4000 años.',
  },
  the_hague: {
    q: 'Ámsterdam es la capital de Países Bajos, pero ¿dónde tiene su sede el gobierno?',
    a: ['La Haya', 'Róterdam', 'Utrecht', 'Bruselas'],
    fact: 'El parlamento y el gobierno neerlandeses tienen su sede en La Haya. También la Corte Internacional de Justicia, el principal tribunal de las Naciones Unidas.',
  },
  windy_city: {
    q: '¿Qué ciudad tiene el apodo de la Ciudad de los Vientos?',
    a: ['Chicago', 'Seattle', 'Boston', 'Denver'],
    fact: 'El apodo de Chicago puede venir de los vientos del lago o de sus políticos charlatanes, «long-winded» en inglés. Nadie lo sabe con certeza.',
  },
  eiffel_year: {
    q: '¿Para la exposición universal de qué año se construyó la torre Eiffel?',
    a: ['1889', '1789', '1900', '1925'],
    fact: 'La torre Eiffel se construyó para la Exposición Universal de París de 1889. Solo debía durar 20 años.',
  },
  sagrada_familia: {
    q: 'La Sagrada Familia, una iglesia que sigue en obras tras más de 140 años, ¿en qué ciudad está?',
    a: ['Barcelona', 'Madrid', 'Lisboa', 'Sevilla'],
    fact: 'Las obras de la Sagrada Familia de Barcelona empezaron en 1882. Su arquitecto, Antoni Gaudí, le dedicó más de 40 años.',
  },
  angkor_wat: {
    q: '¿En qué país está Angkor Wat?',
    fact: 'Angkor Wat, en Camboya, se construyó en el siglo XII. Es el mayor monumento religioso del mundo.',
  },
  sphinx: {
    q: '¿Junto a las pirámides de qué ciudad está la Gran Esfinge?',
    a: ['Guiza', 'Luxor', 'Alejandría', 'Asuán'],
    fact: 'La Gran Esfinge de Guiza tiene unos 4500 años. Tiene cuerpo de león y cabeza de hombre.',
  },
  neuschwanstein: {
    q: 'Neuschwanstein, el castillo que inspiró a Disney, ¿en qué país está?',
    fact: 'Neuschwanstein se construyó en el siglo XIX para el rey Luis II de Baviera, en el sur de Alemania.',
  },
  petronas: {
    q: '¿En qué ciudad están las Torres Petronas?',
    a: ['Kuala Lumpur', 'Singapur', 'Bangkok', 'Yakarta'],
    fact: 'Las Torres Petronas de Kuala Lumpur fueron los edificios más altos del mundo de 1998 a 2004.',
  },
  hagia_sophia: {
    q: '¿En qué ciudad está Santa Sofía?',
    a: ['Estambul', 'Atenas', 'Roma', 'El Cairo'],
    fact: 'Santa Sofía, en Estambul, se terminó en el año 537. Ha sido catedral, mezquita y museo.',
  },
  bolivia_two_capitals: {
    q: 'Sucre es la capital oficial de Bolivia. ¿Qué ciudad es la sede del gobierno?',
    a: ['La Paz', 'Santa Cruz', 'Cochabamba', 'Potosí'],
    fact: 'Bolivia reparte su capitalidad: Sucre acoge el tribunal supremo y La Paz, al presidente y al parlamento.',
  },
  alhambra: {
    q: '¿En qué país está el palacio de la Alhambra?',
    fact: 'La Alhambra de Granada, en España, la construyeron gobernantes musulmanes en los siglos XIII y XIV.',
  },

  // ─── history ───
  first_in_space: {
    q: '¿Qué país envió a la primera persona al espacio?',
    a: ['La Unión Soviética', 'Estados Unidos', 'China', 'Francia'],
    fact: 'Yuri Gagarin, de la Unión Soviética, dio la vuelta a la Tierra el 12 de abril de 1961. El vuelo duró 108 minutos.',
  },
  moon_landing: {
    q: '¿En qué año caminaron por primera vez personas sobre la Luna?',
    a: ['1969', '1959', '1972', '1965'],
    fact: 'Neil Armstrong y Buzz Aldrin llegaron a la Luna el 20 de julio de 1969.',
  },
  columbus_year: {
    q: '¿En qué año llegó Colón por primera vez a América?',
    a: ['1492', '1592', '1392', '1500'],
    fact: 'Colón desembarcó en las Bahamas en octubre de 1492. Creía que había llegado a Asia.',
  },
  us_independence: {
    q: '¿En qué año declaró Estados Unidos su independencia?',
    a: ['1776', '1789', '1812', '1676'],
    fact: 'La Declaración de Independencia se aprobó el 4 de julio de 1776, que hoy se celebra como Día de la Independencia.',
  },
  vikings_home: {
    q: '¿De qué parte de Europa venían los vikingos?',
    a: ['Escandinavia', 'Los Balcanes', 'La península ibérica', 'Los Alpes'],
    fact: 'Los vikingos venían de lo que hoy son Dinamarca, Noruega y Suecia. Navegaron hasta Canadá y Bagdad.',
  },
  un_headquarters: {
    q: '¿En qué ciudad está la sede de las Naciones Unidas?',
    a: ['Nueva York', 'Ginebra', 'París', 'Bruselas'],
    fact: 'La sede de las Naciones Unidas en Nueva York se inauguró en 1952. Su recinto tiene un estatus especial: la policía local no puede entrar sin permiso.',
  },
  gold_coast: {
    q: '¿Qué país se llamaba antes Costa de Oro?',
    fact: 'Costa de Oro pasó a ser Ghana en 1957, una de las primeras colonias africanas en lograr la independencia.',
  },
  german_reunification: {
    q: '¿En qué año volvieron a unirse Alemania Oriental y Alemania Occidental?',
    a: ['1990', '1989', '1991', '1985'],
    fact: 'Alemania se reunificó el 3 de octubre de 1990, menos de un año después de la apertura del Muro de Berlín.',
  },
  titanic_built: {
    q: '¿En qué ciudad se construyó el Titanic?',
    a: ['Belfast', 'Liverpool', 'Southampton', 'Glasgow'],
    fact: 'El Titanic se construyó en Belfast y zarpó de Southampton en abril de 1912.',
  },
  great_pyramid_age: {
    q: '¿Qué antigüedad tiene la Gran Pirámide de Guiza?',
    a: ['Unos 4500 años', 'Unos 2000 años', 'Unos 1000 años', 'Unos 10.000 años'],
    fact: 'La Gran Pirámide se construyó hace unos 4500 años. Fue el edificio más alto del mundo durante casi 4000 años.',
  },
  ancient_wonder: {
    q: '¿Cuál de las siete maravillas del mundo antiguo sigue en pie?',
    a: ['La Gran Pirámide de Guiza', 'El Coloso de Rodas', 'El Faro de Alejandría', 'Los Jardines Colgantes de Babilonia'],
    fact: 'La Gran Pirámide de Guiza es la más antigua de las siete maravillas y la única que sigue en pie.',
  },
  euro_cash: {
    q: '¿En qué año empezaron a usarse las monedas y los billetes de euro?',
    a: ['2002', '1999', '1995', '2008'],
    fact: 'Las monedas y los billetes de euro llegaron el 1 de enero de 2002. El euro existía para los bancos desde 1999.',
  },
  marco_polo: {
    q: '¿De qué ciudad era el viajero Marco Polo?',
    a: ['Venecia', 'Roma', 'Génova', 'Florencia'],
    fact: 'Marco Polo salió de Venecia en 1271 y pasó unos 17 años en China.',
  },
  india_independence: {
    q: '¿En qué año se independizó la India?',
    a: ['1947', '1857', '1950', '1919'],
    fact: 'La India se independizó del Reino Unido el 15 de agosto de 1947.',
  },
  holland_name: {
    q: '¿A qué país se le suele llamar Holanda, aunque Holanda es solo una parte?',
    fact: 'Holanda son dos de las doce provincias de Países Bajos. El gobierno pide que se use el nombre completo.',
  },
  formosa: {
    q: '¿Qué isla se llamaba antes Formosa?',
    a: ['Taiwán', 'Sri Lanka', 'Madagascar', 'Borneo'],
    fact: 'Formosa viene del portugués «Ilha Formosa», isla hermosa. Ese nombre se usó en Europa durante siglos.',
  },
  abyssinia: {
    q: '¿Qué país se conocía antes en Europa como Abisinia?',
    fact: 'En Europa se llamó Abisinia a Etiopía durante siglos. Es uno de los países más antiguos del mundo.',
  },
  first_woman_pm: {
    q: '¿Qué país tuvo la primera mujer primera ministra del mundo?',
    fact: 'Sirimavo Bandaranaike se convirtió en primera ministra de Sri Lanka, entonces Ceilán, en 1960.',
  },
  magellan: {
    q: 'La primera vuelta al mundo, dirigida por Magallanes, ¿para qué país navegó?',
    fact: 'Fernando de Magallanes era portugués, pero navegó para España. Murió durante el viaje, y solo uno de los cinco barcos volvió a casa, en 1522.',
  },
  dahomey: {
    q: '¿Qué país se llamaba antes Dahomey?',
    fact: 'Dahomey fue un reino de África occidental famoso por su ejército de mujeres guerreras. El país tomó el nombre de Benín en 1975.',
  },
  rio_capital: {
    q: '¿Qué país europeo se gobernó desde Río de Janeiro durante 13 años?',
    fact: 'La familia real portuguesa huyó a Brasil en 1808. Río de Janeiro fue la capital del imperio portugués hasta 1821.',
  },

  // ─── culture ───
  kimchi: {
    q: 'El kimchi, col fermentada y picante, ¿de qué país viene?',
    fact: 'En Corea el kimchi se come con casi todas las comidas. Muchas familias tienen una nevera solo para él.',
  },
  paella: {
    q: '¿De qué país viene la paella?',
    fact: 'La paella viene de Valencia, en España. Lleva el nombre de la sartén ancha y plana en la que se cocina.',
  },
  world_cup_most: {
    q: '¿Qué país ganó cinco veces el Mundial de fútbol masculino entre 1958 y 2002?',
    fact: 'Brasil ganó el Mundial en 1958, 1962, 1970, 1994 y 2002.',
  },
  sumo: {
    q: 'El sumo es el deporte nacional de ¿qué país?',
    fact: 'El sumo forma parte de la vida japonesa desde hace más de 1000 años. Muchos campeones recientes son de Mongolia.',
  },
  yoga: {
    q: '¿En qué país nació el yoga?',
    fact: 'El yoga nació en la India hace más de 2000 años. La palabra viene del sánscrito «unir».',
  },
  flamenco: {
    q: '¿De qué país vienen la música y el baile flamencos?',
    fact: 'El flamenco viene de Andalucía, en el sur de España. Mezcla tradiciones gitanas, moriscas y españolas.',
  },
  samba: {
    q: 'La samba es la música del carnaval de ¿qué país?',
    fact: 'Las escuelas de samba pasan todo el año preparándose para el desfile del carnaval de Río de Janeiro.',
  },
  kpop: {
    q: '¿De qué país viene el K-pop?',
    fact: 'K-pop es la abreviatura de pop coreano. Sus grupos se entrenan durante años antes de sacar su primera canción.',
  },
  pound_sterling: {
    q: '¿Qué moneda usa el Reino Unido?',
    a: ['La libra', 'El euro', 'El dólar', 'El franco'],
    fact: 'La libra esterlina es la moneda más antigua que sigue en uso, con más de 1200 años de historia.',
  },
  rupee: {
    q: '¿Qué moneda usa la India?',
    a: ['La rupia', 'El yuan', 'El baht', 'El ringgit'],
    fact: 'Los billetes indios muestran la cantidad en 17 idiomas.',
  },
  yuan: {
    q: '¿Qué moneda usa China?',
    a: ['El yuan', 'El yen', 'El won', 'La rupia'],
    fact: 'La moneda de China es el renminbi, que significa «dinero del pueblo». Su unidad principal es el yuan.',
  },
  peso_mexico: {
    q: '¿Qué moneda usa México?',
    a: ['El peso', 'El real', 'El dólar', 'El sol'],
    fact: 'México usa el peso. El signo $ se usó para el peso antes que para el dólar estadounidense.',
  },
  konnichiwa: {
    q: '¿En qué idioma «konnichiwa» significa hola?',
    a: ['Japonés', 'Chino', 'Coreano', 'Tailandés'],
    fact: 'Konnichiwa es un saludo diurno en japonés. Por la mañana se dice ohayō.',
  },
  namaste: {
    q: '¿En cuál de estos idiomas «namaste» es un saludo?',
    a: ['Hindi', 'Tailandés', 'Persa', 'Turco'],
    fact: 'Namaste se dice con las palmas juntas. Significa «me inclino ante ti».',
  },
  ciao: {
    q: '¿En qué idioma «ciao» significa hola y adiós?',
    a: ['Italiano', 'Español', 'Portugués', 'Francés'],
    fact: 'Ciao viene de una antigua expresión veneciana que significa «tu servidor».',
  },
  poutine: {
    q: 'La poutine, patatas fritas con queso en grano y salsa, ¿de qué país viene?',
    fact: 'La poutine se sirvió por primera vez en Quebec, Canadá, en los años cincuenta.',
  },
  haggis: {
    q: '¿De qué nación es plato nacional el haggis?',
    a: ['Escocia', 'Irlanda', 'Gales', 'Inglaterra'],
    fact: 'En Escocia el haggis se come cada 25 de enero en la Noche de Burns, después de leerle un poema.',
  },
  pho: {
    q: 'El pho, una sopa de fideos, ¿de qué país viene?',
    fact: 'El pho se preparó por primera vez en el norte de Vietnam a principios del siglo XX. A menudo se toma para desayunar.',
  },
  tea_per_person: {
    q: '¿En qué país se bebe más té por persona?',
    fact: 'En Turquía cada persona bebe unos 3 kilos de té al año, servido en vasitos con forma de tulipán.',
  },
  coffee_per_person: {
    q: '¿En qué país se bebe más café por persona?',
    fact: 'Cada finlandés bebe unos 12 kilos de café al año. La mayoría de los lugares de trabajo incluyen dos pausas para el café en la jornada.',
  },
  bollywood: {
    q: '¿En qué ciudad se hacen sobre todo las películas de Bollywood?',
    a: ['Mumbai', 'Delhi', 'Calcuta', 'Chennai'],
    fact: 'El nombre Bollywood mezcla Bombay, el antiguo nombre de Mumbai, con Hollywood.',
  },
  nollywood: {
    q: '¿De qué país es la industria del cine llamada Nollywood?',
    fact: 'Nollywood, en Nigeria, hace más películas al año que Hollywood, a menudo con presupuestos muy pequeños.',
  },
  rouble: {
    q: '¿Qué moneda usa Rusia?',
    a: ['El rublo', 'El esloti', 'La corona', 'El lev'],
    fact: 'El rublo es una de las monedas más antiguas de Europa, en uso desde el siglo XIV.',
  },
  swiss_franc: {
    q: '¿Qué moneda usa Suiza?',
    a: ['El franco', 'El euro', 'La corona', 'El marco'],
    fact: 'Suiza usa el franco suizo. No está en la Unión Europea y nunca adoptó el euro.',
  },
  rand: {
    q: '¿Qué moneda usa Sudáfrica?',
    a: ['El rand', 'El chelín', 'El naira', 'El dinar'],
    fact: 'El rand lleva el nombre del Witwatersrand, la cordillera cercana a Johannesburgo donde se encontró oro en 1886.',
  },
  real_brazil: {
    q: '¿Qué moneda usa Brasil?',
    a: ['El real', 'El peso', 'El escudo', 'El sol'],
    fact: 'Brasil usa el real desde 1994. Sus billetes muestran animales como el jaguar y el tití león dorado.',
  },
  won: {
    q: '¿Qué moneda usa Corea del Sur?',
    a: ['El won', 'El yen', 'El yuan', 'El baht'],
    fact: 'Won, yen y yuan vienen de la misma palabra china, que significa redondo.',
  },
  baht: {
    q: '¿Qué moneda usa Tailandia?',
    a: ['El baht', 'La rupia', 'El dong', 'El peso'],
    fact: 'El baht fue al principio una unidad de peso para la plata. Todos los billetes tailandeses muestran al rey.',
  },
  lira: {
    q: '¿Qué moneda usa Turquía?',
    a: ['La lira', 'El dinar', 'El riyal', 'El euro'],
    fact: 'En 2005 Turquía quitó seis ceros a su moneda. Una lira nueva sustituyó a 1.000.000 de las antiguas.',
  },
  shekel: {
    q: '¿Qué moneda usa Israel?',
    a: ['El séquel', 'El dinar', 'La libra', 'La lira'],
    fact: 'El séquel era una unidad de peso en la Antigüedad, mencionada en la Biblia.',
  },
  jambo: {
    q: '¿En qué idioma «jambo» significa hola?',
    a: ['Suajili', 'Zulú', 'Amhárico', 'Yoruba'],
    fact: 'El suajili lo hablan decenas de millones de personas en África oriental, de Kenia y Tanzania a Uganda.',
  },
  aloha: {
    q: '¿En qué idioma «aloha» significa hola y adiós?',
    a: ['Hawaiano', 'Maorí', 'Samoano', 'Tahitiano'],
    fact: 'Aloha también significa amor y bondad. El hawaiano solo tiene 13 letras.',
  },
  kia_ora: {
    q: '¿En qué idioma «kia ora» es un saludo?',
    a: ['Maorí', 'Hawaiano', 'Fiyiano', 'Tongano'],
    fact: 'Kia ora significa «que estés bien» en maorí. Se usa en toda Nueva Zelanda, tanto en inglés como en maorí.',
  },
  sawasdee: {
    q: '¿En qué idioma «sawasdee» significa hola?',
    a: ['Tailandés', 'Vietnamita', 'Jemer', 'Malayo'],
    fact: 'En tailandés, por cortesía, los hombres añaden «khrap» y las mujeres «kha» al final de sawasdee.',
  },
  portuguese_africa: {
    q: '¿En cuál de estos países africanos el portugués es la lengua oficial?',
    fact: 'El portugués es oficial en Angola, Mozambique, Guinea-Bisáu, Cabo Verde y Santo Tomé y Príncipe, y desde 2010 también en Guinea Ecuatorial.',
  },
  french_americas: {
    q: '¿En cuál de estos países el francés es lengua oficial?',
    fact: 'Haití tiene dos lenguas oficiales, el francés y el criollo haitiano. La mayoría de la gente habla criollo en casa.',
  },
  zloty: {
    q: '¿Qué moneda usa Polonia?',
    a: ['El esloti', 'El forinto', 'La corona', 'El euro'],
    fact: 'Złoty, esloti, significa dorado en polaco. Polonia está en la Unión Europea, pero conservó su propia moneda.',
  },
  dong: {
    q: '¿Qué moneda usa Vietnam?',
    a: ['El dong', 'El kip', 'El riel', 'El baht'],
    fact: 'Vietnam usa el dong. Los precios suelen llegar a cientos de miles, así que un café puede costar 50.000 dong.',
  },
  india_languages: {
    q: '¿Cuántos idiomas figuran oficialmente en la constitución de la India?',
    a: ['22', '2', '10', '40'],
    fact: 'La constitución de la India recoge 22 idiomas. El gobierno nacional usa el hindi y el inglés.',
  },
  // ─── fun (third batch) ───
  nepal_flag_geometry: {
    q: '¿La constitución de qué país explica paso a paso la geometría para dibujar su bandera?',
    fact: 'La constitución de Nepal explica paso a paso, con medidas exactas, cómo dibujar su bandera de dos banderines.',
  },
  brazil_flag_sky: {
    q: '¿Las estrellas de la bandera de Brasil muestran el cielo sobre qué ciudad el día en que se convirtió en república?',
    a: ['Río de Janeiro', 'São Paulo', 'Brasilia', 'Salvador'],
    fact: 'Las estrellas de la bandera de Brasil son el cielo de Río de Janeiro en la mañana del 15 de noviembre de 1889, el día en que Brasil se convirtió en república.',
  },
  philippines_sun_rays: {
    q: '¿Qué representan los ocho rayos del sol de la bandera de Filipinas?',
    a: ['Ocho provincias que se alzaron contra España', 'Ocho islas principales', 'Ocho líderes fundadores', 'Ocho idiomas oficiales'],
    fact: 'Cada rayo del sol representa una de las ocho provincias que se alzaron primero contra el dominio español en 1896.',
  },
  us_flag_versions: {
    q: '¿Cuántas versiones oficiales ha tenido la bandera de Estados Unidos?',
    a: ['27', '13', '50', '5'],
    fact: 'La bandera de Estados Unidos ha tenido 27 versiones oficiales, que sumaban estrellas a medida que se unían estados. La de 50 estrellas ondea desde 1960.',
  },
  saudi_half_mast: {
    q: '¿Cuál de estas banderas nunca se iza a media asta?',
    fact: 'La bandera de Arabia Saudí lleva la profesión de fe islámica, así que nunca se baja a media asta, ni siquiera en señal de luto.',
  },
  union_jack_upside_down: {
    q: '¿Cuál de estas banderas se puede izar al revés por error?',
    fact: 'Las franjas rojas en diagonal de la Union Jack no están centradas, así que tiene una posición correcta. A menudo se iza al revés sin que nadie lo note.',
  },
  mauritania_red_stripes: {
    q: '¿Qué país añadió en 2017 dos franjas rojas a su bandera verde con media luna y estrella?',
    fact: 'En 2017 Mauritania añadió una franja roja arriba y otra abajo en su bandera, por la sangre de quienes lucharon por la independencia.',
  },
  bolivia_wiphala: {
    q: '¿Qué país tiene una segunda bandera oficial, un mosaico de cuadrados de siete colores?',
    fact: 'Desde 2009 la constitución de Bolivia reconoce la wiphala, un damero de siete colores de los Andes, como símbolo del Estado junto a su bandera roja, amarilla y verde.',
  },
  swiss_ships_flag: {
    q: '¿Con qué forma llevan la bandera suiza los barcos suizos en el mar?',
    a: ['Un rectángulo', 'Un cuadrado', 'Un triángulo', 'Un círculo'],
    fact: 'La bandera de Suiza es cuadrada en tierra, pero los barcos suizos llevan una versión rectangular para que encaje con las demás banderas en el mar.',
  },
  bahrain_points: {
    q: '¿Qué representan las cinco puntas blancas de la bandera de Baréin?',
    a: ['Los cinco pilares del islam', 'Cinco islas', 'Cinco familias gobernantes', 'Cinco tribus antiguas'],
    fact: 'Desde 2002 la bandera de Baréin tiene cinco puntas blancas en su borde rojo, una por cada uno de los cinco pilares del islam.',
  },
  malta_george_cross: {
    q: '¿Qué bandera muestra una medalla concedida a todo el país por su valor en la Segunda Guerra Mundial?',
    fact: 'El rey Jorge VI concedió la Cruz de Jorge a toda la isla de Malta en 1942 por resistir el asedio. Aparece en la esquina de la bandera de Malta.',
  },
  mongolia_horses: {
    q: '¿Cuál de estos países tiene más caballos que personas?',
    fact: 'Mongolia tiene unos 3,5 millones de habitantes y más de 4 millones de caballos. Los niños suelen aprender a montar antes de poder caminar lejos.',
  },
  japan_vending: {
    q: '¿Qué país tiene más o menos una máquina expendedora por cada 30 personas?',
    fact: 'Japón tiene unos 4 millones de máquinas expendedoras, que venden sopa caliente, paraguas, huevos y mucho más.',
  },
  finland_saunas: {
    q: '¿Qué país tiene unos 3 millones de saunas, más de una por cada dos personas?',
    fact: 'Finlandia tiene unos 3 millones de saunas para 5,6 millones de habitantes. Hay una incluso dentro del edificio del Parlamento.',
  },
  swiss_shelters: {
    q: '¿Qué país tiene una plaza en un refugio nuclear para cada persona que vive en él?',
    fact: 'Por ley, Suiza reserva una plaza en un refugio antiatómico para todas las personas del país. Muchas casas tienen uno en el sótano.',
  },
  iceland_no_army: {
    q: '¿Qué miembro de la OTAN no tiene ejército propio?',
    fact: 'Islandia lleva siglos sin ejército permanente. Tiene guardia costera y policía, y fue miembro fundador de la OTAN en 1949.',
  },
  oldest_company: {
    q: 'La empresa más antigua de la que hay registro, una constructora de templos fundada en el año 578, ¿en qué país está?',
    fact: 'Kongō Gumi construye templos budistas en Japón desde 578. La dirigió la misma familia durante más de 1400 años.',
  },
  longest_bridge: {
    q: '¿En qué país está el puente más largo del mundo, de unos 164 km?',
    fact: 'El Gran Puente Danyang-Kunshan, en China, lleva una línea de tren de alta velocidad a lo largo de unos 164 km, sobre todo sobre arrozales y lagos.',
  },
  deepest_hole: {
    q: '¿En qué país está el agujero más profundo jamás excavado por el ser humano, de más de 12 km?',
    fact: 'El pozo superprofundo de Kola, en Rusia, llegó a 12.262 metros en 1989. Mide solo unos 23 cm de ancho.',
  },
  longest_place_name_nz: {
    q: '¿En qué país hay una colina con un nombre de 85 letras?',
    fact: 'Una colina de Nueva Zelanda tiene un nombre maorí de 85 letras que empieza por Taumata. Los vecinos la llaman simplemente colina Taumata.',
  },
  coldest_capital: {
    q: '¿Cuál es la capital más fría del mundo, de media a lo largo del año?',
    a: ['Ulán Bator', 'Moscú', 'Reikiavik', 'Ottawa'],
    fact: 'Ulán Bator, la capital de Mongolia, tiene una media anual bajo cero. En invierno, las noches suelen bajar de 30 grados bajo cero.',
  },
  shortest_flight: {
    q: '¿En qué país está el vuelo regular más corto del mundo, de un minuto y medio más o menos?',
    fact: 'El vuelo entre las islas escocesas de Westray y Papa Westray dura unos 90 segundos. El récord es de 53 segundos.',
  },
  longest_railway: {
    q: 'La línea de tren más larga del mundo va de Moscú a ¿qué ciudad?',
    a: ['Vladivostok', 'Pekín', 'San Petersburgo', 'Novosibirsk'],
    fact: 'El Transiberiano recorre unos 9300 km de Moscú a Vladivostok. El viaje dura alrededor de una semana.',
  },
  wombat_cubes: {
    q: '¿Qué animal australiano hace excrementos en forma de cubo?',
    a: ['El wombat', 'El koala', 'El canguro', 'El ornitorrinco'],
    fact: 'Los wombats hacen excrementos en forma de cubo y los apilan sobre rocas y troncos para marcar su territorio. Los cubos no ruedan.',
  },
  banana_exports: {
    q: '¿Qué país vende más plátanos al extranjero que ningún otro?',
    fact: 'Ecuador exporta más plátanos que ningún otro país. La India cultiva más, pero se come casi todos en casa.',
  },
  pink_dolphins: {
    q: '¿En qué río viven delfines rosados?',
    a: ['El Amazonas', 'El Nilo', 'El Danubio', 'El Misisipi'],
    fact: 'Los delfines del Amazonas se vuelven más rosados con la edad. Pueden doblar el cuello para nadar entre árboles inundados.',
  },
  christmas_island_crabs: {
    q: 'Cada año, decenas de millones de cangrejos rojos marchan hacia el mar en la isla de Navidad. ¿A qué país pertenece?',
    fact: 'La isla de Navidad pertenece a Australia. Durante la migración de los cangrejos se cierran carreteras y se construyen puentes solo para ellos.',
  },
  snow_monkeys: {
    q: '¿En qué país viven los monos que se bañan en aguas termales en invierno?',
    fact: 'Los macacos de las nieves de Japón entran en calor en aguas termales de montaña. Viven más al norte que ningún otro mono.',
  },
  baikal_water: {
    q: '¿Qué parte del agua dulce superficial no congelada del mundo está en el lago Baikal?',
    a: ['Una quinta parte', 'La mitad', 'Una décima parte', 'Una centésima parte'],
    fact: 'El lago Baikal, en Rusia, guarda alrededor de una quinta parte del agua dulce superficial no congelada del mundo, más que todos los Grandes Lagos juntos.',
  },
  cano_cristales: {
    q: '¿En qué país está Caño Cristales, un río que se vuelve rojo, amarillo, verde y azul?',
    fact: 'A Caño Cristales, en Colombia, lo llaman el río de los cinco colores. Una planta de su lecho se vuelve rojo intenso unos meses al año.',
  },
  pamukkale: {
    q: '¿En qué país está Pamukkale, con terrazas blancas de piscinas minerales templadas?',
    fact: 'Pamukkale significa castillo de algodón en turco. Sus terrazas blancas están hechas de minerales que deja el agua de las fuentes termales.',
  },
  glowworm_caves: {
    q: '¿En qué país están las cuevas de Waitomo, iluminadas por miles de gusanos luminosos?',
    fact: 'Las cuevas de Waitomo, en Nueva Zelanda, brillan en azul por miles de diminutos gusanos luminosos en el techo. Los visitantes los ven desde barcas a oscuras.',
  },
  green_sahara: {
    q: 'Hace unos 6000 años, ¿qué era gran parte del Sahara?',
    a: ['Praderas con lagos', 'Una capa de hielo', 'Fondo marino', 'Un denso pinar'],
    fact: 'El Sahara fue verde hasta hace unos 5000 años, con lagos, hipopótamos y jirafas. Las pinturas rupestres de la zona aún los muestran.',
  },
  sahara_dust: {
    q: '¿El polvo de qué desierto ayuda a alimentar la selva amazónica?',
    a: ['El Sahara', 'El Gobi', 'El Atacama', 'El Kalahari'],
    fact: 'El viento lleva polvo del Sahara a través del Atlántico. Deja minerales que ayudan a crecer a las plantas del Amazonas.',
  },
  lake_natron: {
    q: '¿En qué país está el lago Natron, tan salado y caliente que pocos animales pueden vivir en él?',
    fact: 'El lago Natron, en Tanzania, puede ser rojo y superar los 40 grados. Pocos animales lo soportan, pero millones de flamencos se reproducen allí.',
  },
  longest_cave: {
    q: '¿En qué país está el sistema de cuevas más largo que se conoce?',
    fact: 'Mammoth Cave, en Estados Unidos, tiene más de 680 km de galerías cartografiadas. Son Doong, en Vietnam, es la cueva más grande por tamaño.',
  },
  lake_nyos: {
    q: 'En 1986, ¿en qué país un lago liberó de repente una nube de gas mortal?',
    fact: 'El lago Nyos, en Camerún, liberó una enorme nube de dióxido de carbono en 1986. Ahora unos tubos dejan salir el gas poco a poco.',
  },
  antarctic_ice_depth: {
    q: 'En su punto más grueso, ¿qué espesor tiene más o menos el hielo de la Antártida?',
    a: ['Unos 4,8 km', 'Unos 500 m', 'Unos 50 m', 'Unos 20 km'],
    fact: 'El hielo antártico llega a casi 4,8 km de espesor en algunos puntos. Si se derritiera entero, el mar subiría unos 58 metros.',
  },
  snake_island: {
    q: '¿Frente a la costa de qué país está la isla de las Serpientes, prohibida a los visitantes por sus serpientes venenosas?',
    fact: 'La isla de las Serpientes de Brasil es el hogar de la cabeza de lanza dorada, una serpiente venenosa que no vive en ningún otro lugar. Solo pueden desembarcar científicos y la Armada.',
  },
  coco_de_mer: {
    q: '¿En qué país crece de forma silvestre la semilla más grande del mundo, el coco de mar?',
    fact: 'La palmera del coco de mar solo crece de forma silvestre en Seychelles. Su semilla puede pesar más de 20 kg.',
  },
  russia_pluto: {
    q: '¿Qué país tiene más superficie que el planeta enano Plutón?',
    fact: 'Rusia ocupa unos 17,1 millones de kilómetros cuadrados. Plutón tiene unos 16,7 millones de kilómetros cuadrados de superficie.',
  },
  africa_size: {
    q: '¿Qué continente es más grande que China, la India y Estados Unidos juntos?',
    a: ['África', 'América del Sur', 'Europa', 'La Antártida'],
    fact: 'África ocupa más de 30 millones de kilómetros cuadrados. La mayoría de los mapas del mundo la hacen parecer mucho más pequeña de lo que es.',
  },
  rome_north: {
    q: '¿Cuál de estas ciudades está más al norte que Nueva York?',
    a: ['Roma', 'El Cairo', 'Ciudad de México', 'Tokio'],
    fact: 'Roma está un poco más al norte que Nueva York. Las corrientes marinas cálidas hacen que gran parte de Europa sea más templada que otros lugares a la misma latitud.',
  },
  point_nemo: {
    q: '¿En qué océano está el punto Nemo, el lugar del océano más alejado de cualquier tierra?',
    a: ['El Pacífico', 'El Atlántico', 'El Índico', 'El Antártico'],
    fact: 'El punto Nemo, en el Pacífico Sur, está a unos 2700 km de la tierra más cercana. Allí se hunden a propósito naves espaciales viejas.',
  },
  pheasant_island: {
    q: 'La isla de los Faisanes cambia de manos cada seis meses entre Francia y ¿qué otro país?',
    fact: 'La isla de los Faisanes, en un río de la frontera, pertenece a España medio año y a Francia el otro medio.',
  },
  baarle: {
    q: 'En el pueblo de Baarle, la frontera atraviesa cafés y casas. ¿Qué dos países la comparten?',
    a: ['Bélgica y Países Bajos', 'Francia y España', 'Alemania y Austria', 'Suecia y Noruega'],
    fact: 'Baarle es un mosaico de tierras belgas y neerlandesas. Una casa pertenece al país en el que está su puerta principal.',
  },
  gambia_senegal: {
    q: '¿Qué país está rodeado por Senegal por todos lados salvo su corta costa?',
    fact: 'Gambia sigue el río Gambia tierra adentro y nunca mide más de unos 50 km de ancho.',
  },
  tristan_da_cunha: {
    q: '¿A qué país pertenece Tristán de Acuña, a menudo llamada la isla habitada más remota?',
    fact: 'Tristán de Acuña es una isla británica del Atlántico Sur, a unos 2400 km del pueblo más cercano. Viven allí menos de 300 personas.',
  },
  france_brazil_border: {
    q: '¿Con qué país tiene Francia su frontera terrestre más larga?',
    fact: 'La Guayana Francesa, parte de Francia en América del Sur, comparte unos 730 km de frontera con Brasil. Es más larga que la frontera con España.',
  },
  turkey_in_asia: {
    q: '¿Qué parte de Turquía está en Asia, más o menos?',
    a: ['Un 97%', 'La mitad', 'Un 75%', 'Un 10%'],
    fact: 'Alrededor del 97% de Turquía está en Asia. Solo la pequeña zona en torno a Estambul y Edirne está en Europa.',
  },
  sri_lanka_capital: {
    q: 'Colombo es la ciudad más grande de Sri Lanka. ¿Cuál es su capital oficial?',
    a: ['Sri Jayawardenepura Kotte', 'Kandy', 'Galle', 'Jaffna'],
    fact: 'El Parlamento de Sri Lanka está en Sri Jayawardenepura Kotte, justo al lado de Colombo.',
  },
  mexico_city_sinking: {
    q: '¿Qué capital se hunde hasta 50 cm al año porque se bombea el agua que hay debajo?',
    a: ['Ciudad de México', 'Lima', 'Madrid', 'El Cairo'],
    fact: 'Ciudad de México se construyó sobre el lecho de un antiguo lago. Al bombear el agua del subsuelo, algunas zonas se hunden hasta 50 cm al año.',
  },
  spain_time_zone: {
    q: '¿Qué país usa la hora de Europa Central aunque la mayor parte está al oeste de Greenwich?',
    fact: 'España adelantó sus relojes para igualarlos con Alemania en 1940 y desde entonces los ha mantenido así.',
  },
  detroit_canada: {
    q: 'Si cruzas el río hacia el sur desde Detroit, ¿en qué país estás?',
    fact: 'Windsor, en Canadá, está justo al sur de Detroit, al otro lado del río Detroit.',
  },
  lake_chad_shrinking: {
    q: '¿Cuánto ha encogido más o menos el lago Chad desde los años sesenta?',
    a: ['Un 90%', 'Un 10%', 'Un 25%', 'La mitad'],
    fact: 'El lago Chad ha perdido alrededor del 90% de su superficie desde los años sesenta, por la sequía y el agua que se usa para regar.',
  },
  mongolia_two_neighbours: {
    q: '¿Qué país solo tiene frontera con Rusia y China?',
    fact: 'Mongolia está entre Rusia y China y no toca ningún otro país. Kazajistán queda a unos 40 km.',
  },
  cape_agulhas: {
    q: '¿Cuál es el extremo sur de África?',
    a: ['El cabo Agulhas', 'El cabo de Buena Esperanza', 'El cabo de Hornos', 'Cabo Verde'],
    fact: 'El extremo sur de África es el cabo Agulhas, en Sudáfrica, no el cabo de Buena Esperanza. Allí se juntan los océanos Atlántico e Índico.',
  },
  cleopatra_pyramid: {
    q: 'Cleopatra vivió más cerca en el tiempo de la llegada a la Luna que de la construcción de ¿qué?',
    a: ['La Gran Pirámide de Guiza', 'El Partenón', 'El Coliseo', 'Los primeros Juegos Olímpicos'],
    fact: 'La Gran Pirámide se construyó unos 2500 años antes de que naciera Cleopatra. La llegada a la Luna fue unos 2000 años después de ella.',
  },
  oxford_aztecs: {
    q: 'En la Universidad de Oxford ya se enseñaba antes de que se fundara ¿qué ciudad?',
    a: ['Tenochtitlan', 'Roma', 'Atenas', 'Londres'],
    fact: 'En Oxford ya se enseñaba en 1096. Los aztecas fundaron Tenochtitlan, su capital, en 1325.',
  },
  mammoths_pyramids: {
    q: 'Aún vivían mamuts lanudos en una isla del Ártico mientras se construían las pirámides. ¿En qué país está hoy esa isla?',
    fact: 'Los mamuts lanudos sobrevivieron en la isla de Wrangel, en Rusia, hasta hace unos 4000 años, siglos después de terminarse la Gran Pirámide.',
  },
  emu_war: {
    q: 'En 1932, ¿en qué país se envió a soldados a luchar en la Gran Guerra del Emú?',
    fact: 'En 1932 se enviaron soldados australianos con ametralladoras para impedir que los emús se comieran las cosechas. Los emús eran demasiado rápidos y los soldados se rindieron.',
  },
  guillotine_1977: {
    q: '¿Qué país seguía usando la guillotina en 1977, el año en que se estrenó La guerra de las galaxias?',
    fact: 'La última ejecución en la guillotina en Francia fue en septiembre de 1977. Francia abolió la pena de muerte en 1981.',
  },
  tomato_origin: {
    q: 'El tomate, hoy clave en la cocina italiana, ¿de qué parte del mundo vino?',
    a: ['América', 'Asia', 'África', 'Australia'],
    fact: 'El tomate llegó a Europa desde América en el siglo XVI. Al principio muchos europeos lo cultivaban solo como adorno.',
  },
  mongol_empire: {
    q: '¿Qué imperio gobernó la mayor extensión de tierra continua de la historia?',
    a: ['El Imperio mongol', 'El Imperio romano', 'El Imperio británico', 'El Imperio inca'],
    fact: 'En su apogeo, el Imperio mongol iba de Corea a Hungría. El Imperio británico fue mayor, pero repartido por todo el mundo.',
  },
  inca_quipu: {
    q: '¿Con qué llevaban sus registros los incas?',
    a: ['Cuerdas con nudos', 'Tablillas de arcilla', 'Rollos de papel', 'Huesos tallados'],
    fact: 'Los incas usaban quipus, cuerdas con nudos en distintas posiciones y colores, para registrar números, impuestos y más.',
  },
  canberra_design: {
    q: '¿De qué país eran los arquitectos que diseñaron Canberra, la capital de Australia?',
    fact: 'Walter Burley Griffin y Marion Mahony Griffin, de Estados Unidos, ganaron en 1912 un concurso internacional para diseñar Canberra.',
  },
  brasilia_year: {
    q: 'Brasilia se construyó desde cero en unos cuatro años. ¿En qué año se convirtió en capital?',
    a: ['1960', '1900', '1922', '1985'],
    fact: 'Brasilia se convirtió en la capital de Brasil en 1960. Vista desde arriba, su planta parece un avión o un pájaro.',
  },
  secret_ballot: {
    q: '¿En qué país se usó por primera vez el voto secreto, en el que se vota en privado con una papeleta impresa?',
    fact: 'Dos colonias australianas usaron por primera vez el voto secreto en 1856. En otros lugares se lo conoció mucho tiempo como el voto australiano.',
  },
  turkey_alphabet: {
    q: 'En 1928, ¿qué país pasó de la escritura árabe al alfabeto latino?',
    fact: 'Turquía adoptó un alfabeto latino en 1928. En pocos meses, todos los periódicos y carteles tuvieron que usarlo.',
  },
  swiss_guard: {
    q: 'Desde 1506, ¿de qué país son los soldados que protegen al papa?',
    fact: 'Los guardias del papa en el Vaticano deben ser hombres suizos y católicos. Sus uniformes de rayas son azules, rojos y amarillos.',
  },
  train_early_apology: {
    q: '¿Una compañía ferroviaria de qué país pidió disculpas porque un tren salió 20 segundos antes de hora?',
    fact: 'En 2017 una compañía de trenes cerca de Tokio pidió perdón por las molestias causadas cuando un tren salió 20 segundos antes de hora.',
  },
  wife_carrying: {
    q: '¿En qué país se celebra cada año el Campeonato Mundial de Carrera con la Esposa a Cuestas?',
    fact: 'La carrera se celebra en Sonkajärvi, Finlandia. La pareja ganadora recibe el peso de la esposa en cerveza.',
  },
  la_tomatina: {
    q: '¿En qué país se celebra La Tomatina, donde miles de personas se lanzan tomates?',
    fact: 'La Tomatina se celebra en Buñol, cerca de Valencia, en España, cada agosto. Se lanzan más de 100 toneladas de tomates en una hora.',
  },
  monkey_buffet: {
    q: '¿Qué país celebra cada año un banquete solo para monos?',
    fact: 'Lopburi, en Tailandia, prepara cada noviembre un bufé de fruta y dulces para sus miles de monos, para darles las gracias por atraer visitantes.',
  },
  gross_national_happiness: {
    q: '¿Qué país mide su progreso con la Felicidad Nacional Bruta?',
    fact: 'El gobierno de Bután tiene en cuenta la felicidad, la salud y la naturaleza, no solo el dinero, para juzgar cómo le va al país.',
  },
  icelandic_names: {
    q: '¿En qué país la mayoría de los apellidos se forman con el nombre de pila de un progenitor, como Jónsdóttir?',
    fact: 'La mayoría de los islandeses llevan el nombre de un progenitor: un hijo de Jón es Jónsson, y una hija, Jónsdóttir. Hasta la guía telefónica ordena a la gente por el nombre de pila.',
  },
  trafalgar_tree: {
    q: 'Cada año desde 1947, ¿qué país regala a Londres el árbol de Navidad de Trafalgar Square?',
    fact: 'Oslo envía cada año un árbol a Londres para agradecer la ayuda británica durante la Segunda Guerra Mundial.',
  },
  ice_hotel: {
    q: '¿En qué país hay un hotel de hielo y nieve que se reconstruye cada invierno desde 1989?',
    fact: 'El Icehotel de Jukkasjärvi, en Suecia, se talla cada invierno con hielo del río y en primavera vuelve a fundirse en él.',
  },
  saint_nicholas: {
    q: 'San Nicolás, que inspiró a Papá Noel, vivió en lo que hoy es ¿qué país?',
    fact: 'San Nicolás fue obispo de Mira, en la costa sur de lo que hoy es Turquía, en el siglo IV. Era conocido por hacer regalos en secreto.',
  },
  badminton_name: {
    q: '¿En qué país está la casa de campo que da nombre al bádminton?',
    fact: 'El bádminton toma su nombre de Badminton House, en Inglaterra, donde se jugaba en el siglo XIX.',
  },
  vatican_latin_atm: {
    q: '¿En qué país los cajeros automáticos ofrecen instrucciones en latín?',
    fact: 'Los cajeros de la Ciudad del Vaticano permiten elegir el latín, la lengua oficial de la Santa Sede.',
  },
  santa_postcode: {
    q: '¿Qué país le dio a Papá Noel su propio código postal, H0H 0H0?',
    fact: 'Canada Post le dio a Papá Noel el código postal H0H 0H0. Voluntarios responden las cartas que mandan los niños, en muchos idiomas.',
  },
  nintendo_cards: {
    q: 'Nintendo se fundó en Japón en 1889 para fabricar ¿qué?',
    a: ['Naipes', 'Trenes de juguete', 'Radios', 'Bicicletas'],
    fact: 'Nintendo empezó fabricando hanafuda, naipes japoneses con flores. Todavía los fabrica hoy.',
  },
  kit_kat_flavours: {
    q: '¿Qué país ha tenido más de 300 sabores de Kit Kat?',
    fact: 'Japón ha vendido Kit Kat de sabores como té verde, sake y wasabi. El nombre suena como kitto katsu, seguro que ganarás.',
  },
  christmas_book_flood: {
    q: '¿En qué país es tradición regalar libros en Nochebuena y pasar la noche leyendo?',
    fact: 'Los islandeses lo llaman Jólabókaflóð, la inundación de libros de Navidad. La mayoría de los libros nuevos salen en las semanas antes de Navidad.',
  },
  south_africa_flag_1994: {
    q: '¿En qué año se izó por primera vez la bandera actual de Sudáfrica, al terminar el apartheid?',
    a: ['1994', '1961', '1910', '2004'],
    fact: 'La bandera de Sudáfrica se izó por primera vez el 27 de abril de 1994, el día de las primeras elecciones del país abiertas a todas las razas.',
  },
  japan_flag_law: {
    q: '¿En qué año aprobó Japón una ley que hizo del Hinomaru su bandera oficial?',
    a: ['1999', '1868', '1945', '1964'],
    fact: 'El círculo rojo representaba a Japón desde hacía siglos, pero no fue la bandera nacional oficial por ley hasta 1999.',
  },
  union_flag_1801: {
    q: 'La Union Jack tomó su forma actual en 1801, cuando se añadió una cruz roja en diagonal ¿por qué país?',
    fact: 'En 1801 se añadió la cruz roja de San Patricio por Irlanda, lo que dio a la Union Jack el diseño que aún tiene hoy.',
  },
  canada_flag_1965: {
    q: '¿En qué año se izó por primera vez la bandera de la hoja de arce de Canadá?',
    a: ['1965', '1867', '1931', '1982'],
    fact: 'La bandera de la hoja de arce de Canadá se izó por primera vez el 15 de febrero de 1965, fecha que hoy se celebra como el Día de la Bandera Nacional de Canadá.',
  },
  nz_flag_vote: {
    q: '¿Qué país hizo una votación popular en 2016 y decidió mantener su bandera en lugar de cambiar a un diseño nuevo?',
    fact: 'Nueva Zelanda votó dos veces, en 2015 y 2016, sobre cambiar su bandera. Al final, el 57% eligió mantener la de siempre.',
  },
  nile_longest_africa: {
    q: '¿Cuál es el río más largo de África?',
    a: ['El Nilo', 'El Congo', 'El Níger', 'El Zambeze'],
    fact: 'El Nilo fluye hacia el norte unos 6650 km y desemboca en el Mediterráneo, en Egipto.',
  },
  amazon_longest_south_america: {
    q: '¿Cuál es el río más largo de América del Sur?',
    a: ['El Amazonas', 'El Paraná', 'El Orinoco', 'El Magdalena'],
    fact: 'El Amazonas cruza el continente desde los Andes, en Perú, hasta el Atlántico, en Brasil.',
  },
  largest_hot_desert: {
    q: '¿Cuál es el desierto cálido más grande del mundo?',
    a: ['El Sahara', 'El desierto de Arabia', 'El Gobi', 'El Kalahari'],
    fact: 'El Sahara ocupa unos 9 millones de kilómetros cuadrados en el norte de África. Solo los desiertos fríos de la Antártida y el Ártico son mayores.',
  },
  russia_land_share: {
    q: '¿Qué parte de la tierra firme del mundo ocupa Rusia, más o menos?',
    a: ['Una octava parte', 'Un tercio', 'Una vigésima parte', 'La mitad'],
    fact: 'Rusia ocupa unos 17,1 millones de kilómetros cuadrados, alrededor de una octava parte de la tierra firme del mundo.',
  },
  vatican_population: {
    q: '¿Cuántas personas viven más o menos en la Ciudad del Vaticano?',
    a: ['Unas 800', 'Unas 8000', 'Unas 80', 'Unas 80.000'],
    fact: 'En la Ciudad del Vaticano viven menos de 1000 personas. Es el país más pequeño del mundo tanto en superficie como en población.',
  },
  world_eight_billion: {
    q: 'Según las Naciones Unidas, ¿en qué año la población mundial llegó a 8000 millones?',
    a: ['2022', '2000', '2011', '2030'],
    fact: 'Las Naciones Unidas fijaron el 15 de noviembre de 2022 como el día en que el mundo llegó a 8000 millones de personas. Había llegado a 7000 millones en 2011.',
  },
  pacific_share: {
    q: '¿Qué parte de la superficie de la Tierra cubre el océano Pacífico, más o menos?',
    a: ['Un tercio', 'Una décima parte', 'La mitad', 'Dos tercios'],
    fact: 'El Pacífico cubre alrededor de un tercio de la superficie de la Tierra, más que toda la tierra firme junta.',
  },
  everest_height: {
    q: '¿Qué altura tiene el Everest, según la medición conjunta de Nepal y China en 2020?',
    a: ['Unos 8850 m', 'Unos 6950 m', 'Unos 9900 m', 'Unos 7500 m'],
    fact: 'En 2020 Nepal y China anunciaron una altura conjunta para el Everest de 8848,86 metros sobre el nivel del mar.',
  },
  amazon_countries: {
    q: '¿Por cuántos países y territorios se extiende la selva amazónica?',
    a: ['9', '3', '5', '12'],
    fact: 'La selva amazónica ocupa partes de Brasil, Perú, Colombia, Venezuela, Ecuador, Bolivia, Guyana, Surinam y la Guayana Francesa. Alrededor del 60% está en Brasil.',
  },
  galapagos_name: {
    q: '¿Por qué animales reciben su nombre las islas Galápagos?',
    a: ['Las tortugas gigantes', 'Los volcanes', 'Los leones marinos', 'Los pingüinos'],
    fact: 'Galápago es una antigua palabra española para tortuga. En las islas viven tortugas gigantes que pueden pasar de los 100 años.',
  },
  great_pyramid_tallest: {
    q: '¿Durante cuánto tiempo, más o menos, fue la Gran Pirámide de Guiza el edificio más alto de la Tierra?',
    a: ['Unos 3800 años', 'Unos 100 años', 'Unos 500 años', 'Unos 10.000 años'],
    fact: 'La Gran Pirámide fue el edificio más alto de la Tierra durante unos 3800 años, hasta que se terminó la catedral de Lincoln, en Inglaterra, en 1311.',
  },
  magna_carta: {
    q: '¿En qué año aceptó el rey Juan de Inglaterra la Carta Magna?',
    a: ['1215', '1066', '1492', '1776'],
    fact: 'La Carta Magna, aceptada en 1215, decía que hasta el rey tenía que cumplir la ley.',
  },
  un_founded: {
    q: '¿En qué año se fundaron las Naciones Unidas?',
    a: ['1945', '1919', '1955', '1960'],
    fact: 'Las Naciones Unidas se fundaron en 1945, después de la Segunda Guerra Mundial, con 51 países miembros. Hoy tienen 193.',
  },
  channel_tunnel: {
    q: '¿En qué año se abrió el túnel del canal de la Mancha entre Inglaterra y Francia?',
    a: ['1994', '1964', '1984', '2004'],
    fact: 'El túnel del canal de la Mancha se abrió en 1994. Su tramo bajo el mar mide unos 38 km, el túnel ferroviario submarino más largo del mundo.',
  },
  panama_canal_year: {
    q: '¿En qué año se abrió el canal de Panamá?',
    a: ['1914', '1869', '1945', '1880'],
    fact: 'El canal de Panamá se abrió en 1914. Los barcos ya no tenían que rodear toda América del Sur.',
  },
  everest_first_ascent: {
    q: '¿En qué año llegaron Edmund Hillary y Tenzing Norgay por primera vez a la cima del Everest?',
    a: ['1953', '1923', '1969', '1975'],
    fact: 'Edmund Hillary, de Nueva Zelanda, y Tenzing Norgay, un sherpa de Nepal, llegaron a la cima el 29 de mayo de 1953.',
  },
  south_pole_first: {
    q: 'La primera expedición que llegó al Polo Sur, en 1911, la dirigió un explorador de ¿qué país?',
    fact: 'El noruego Roald Amundsen llegó al Polo Sur el 14 de diciembre de 1911, unas cinco semanas antes que el británico Robert Falcon Scott.',
  },
  treaty_of_rome: {
    q: '¿Cuántos países firmaron en 1957 el Tratado de Roma, el origen de la actual Unión Europea?',
    a: ['6', '12', '3', '27'],
    fact: 'Bélgica, Francia, Alemania Occidental, Italia, Luxemburgo y los Países Bajos firmaron el Tratado de Roma en 1957.',
  },
  olympics_2024: {
    q: '¿Qué ciudad organizó los Juegos Olímpicos de verano de 2024?',
    a: ['París', 'Los Ángeles', 'Tokio', 'Londres'],
    fact: 'París organizó los Juegos Olímpicos de verano de 2024, justo 100 años después de la última vez, en 1924.',
  },
  rio_olympics: {
    q: '¿Cuál fue la primera ciudad de América del Sur en organizar los Juegos Olímpicos de verano, en 2016?',
    a: ['Río de Janeiro', 'Buenos Aires', 'São Paulo', 'Santiago'],
    fact: 'Río de Janeiro organizó los Juegos Olímpicos de verano de 2016, los primeros celebrados en América del Sur.',
  },
  qatar_world_cup: {
    q: '¿Qué país organizó el Mundial de fútbol masculino de 2022, el primero celebrado en Oriente Medio?',
    fact: 'Catar organizó el Mundial de 2022. Fue el primer Mundial masculino jugado en noviembre y diciembre.',
  },
  world_cup_2026_hosts: {
    q: '¿Cuál de estos países no fue uno de los tres organizadores del Mundial masculino de 2026?',
    fact: 'Estados Unidos, Canadá y México compartieron el Mundial de 2026, el primero con 48 selecciones.',
  },
  first_world_cup: {
    q: '¿Qué país organizó y ganó el primer Mundial de fútbol masculino, en 1930?',
    fact: 'Uruguay organizó el primer Mundial en 1930 y ganó a Argentina por 4 a 2 en la final de Montevideo.',
  },
  mona_lisa: {
    q: '¿En un museo de qué ciudad está la Mona Lisa?',
    a: ['París', 'Florencia', 'Roma', 'Madrid'],
    fact: 'El artista italiano Leonardo da Vinci pintó la Mona Lisa. Lleva más de 200 años en el Louvre de París.',
  },
  nobel_peace_oslo: {
    q: '¿En qué ciudad se entrega el Premio Nobel de la Paz, mientras los demás premios Nobel se entregan en Estocolmo?',
    a: ['Oslo', 'Copenhague', 'Helsinki', 'Ginebra'],
    fact: 'Alfred Nobel pidió que el Premio de la Paz lo concediera un comité noruego. Se entrega en Oslo cada diciembre.',
  },
};
