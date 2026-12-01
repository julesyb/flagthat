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
    fact: 'La bandera de Alemania es negra, roja y dorada. Bélgica usa los mismos tres colores en franjas verticales.',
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
  denmark_oldest: {
    q: '¿Qué país tiene la bandera nacional más antigua todavía en uso?',
    fact: 'La bandera de Dinamarca, el Dannebrog, se usa al menos desde el siglo XIV. Según la leyenda, cayó del cielo durante una batalla en 1219.',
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
    fact: 'El tinte morado fue en otro tiempo carísimo. Hoy solo Dominica (un loro) y Nicaragua (un arcoíris) tienen algo de morado.',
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
    fact: 'La bandera europea tiene 12 estrellas. Ese número nunca ha coincidido con el de países miembros.',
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
    q: '¿Qué bandera muestra un águila dorada volando bajo un sol?',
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
    fact: 'Rusia ocupa unos 17 millones de kilómetros cuadrados, casi el doble que Canadá, el segundo más grande.',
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
  longest_river: {
    q: '¿Qué río suele considerarse el más largo del mundo?',
    a: ['Nilo', 'Amazonas', 'Yangtsé', 'Misisipi'],
    fact: 'El Nilo mide unos 6650 kilómetros. Algunas mediciones ponen al Amazonas un poco por delante.',
  },
  largest_continent: {
    q: '¿Cuál es el continente más grande?',
    a: ['Asia', 'África', 'América del Norte', 'Antártida'],
    fact: 'Asia tiene cerca del 30 por ciento de las tierras del mundo y cerca del 60 por ciento de su población.',
  },
  smallest_continent: {
    q: '¿Cuál es el continente más pequeño?',
    a: ['Australia', 'Europa', 'Antártida', 'América del Sur'],
    fact: 'Australia es el continente más pequeño. También es el único continente que es un solo país.',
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
    q: '¿Qué país tiene la capital más alta del mundo?',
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
    q: 'Un pueblo con un nombre de 58 letras que empieza por «Llanfair», ¿en qué parte del Reino Unido está?',
    a: ['Gales', 'Islandia', 'Finlandia', 'Irlanda'],
    fact: 'Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch está en Gales. El nombre se alargó en la década de 1860 para atraer visitantes.',
  },
  largest_desert: {
    q: '¿Cuál es el desierto más grande del mundo?',
    a: ['La Antártida', 'El Sahara', 'El Gobi', 'El desierto de Arabia'],
    fact: 'Un desierto se define por la poca lluvia o nieve que recibe, no por el calor. La Antártida es el más grande, por delante del Ártico y el Sahara.',
  },
  most_islands: {
    q: '¿Qué país tiene más islas?',
    fact: 'Suecia tiene unas 267.000 islas. Menos de 1000 están habitadas.',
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
  wettest_place: {
    q: 'El pueblo con la mayor lluvia media registrada, ¿en qué país está?',
    fact: 'Mawsynram, en el noreste de la India, recibe casi 12 metros de lluvia al año, sobre todo en los meses del monzón.',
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
    q: '¿Qué país tiene unas cinco ovejas por persona?',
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
  carbon_negative: {
    q: '¿Qué país absorbe más dióxido de carbono del que emite?',
    fact: 'El bosque cubre cerca del 70 por ciento de Bután. Su constitución dice que al menos el 60 por ciento debe seguir siendo bosque para siempre.',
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
  oldest_desert: {
    q: '¿En qué país está el que se considera el desierto más antiguo del mundo?',
    fact: 'El desierto del Namib, en Namibia, lleva seco al menos 55 millones de años. Sus dunas están entre las más altas del mundo.',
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
    fact: 'El cráter de gas de Darvaza, en Turkmenistán, mide unos 70 metros de ancho y lleva unos 50 años ardiendo.',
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
    q: '¿Qué país debe su nombre a la línea del ecuador?',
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
    fact: 'Reikiavik, la capital de Islandia, está justo al sur del círculo polar ártico.',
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
    fact: 'Francia regaló la Estatua de la Libertad a Estados Unidos en 1886. Cruzó el Atlántico en 350 piezas.',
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
  coffee_origin: {
    q: '¿En qué país se descubrió el café?',
    fact: 'El café viene de Etiopía. Según la leyenda, un pastor notó que sus cabras no dormían después de comer las bayas.',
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
    q: '¿Qué país tiene un nombre que alude a una costa llena de riquezas?',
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
  never_colonised_africa: {
    q: 'Además de Liberia, ¿qué país africano nunca fue colonizado por una potencia europea?',
    fact: 'Etiopía derrotó una invasión italiana en 1896 y siguió siendo independiente, salvo cinco años de ocupación italiana desde 1936.',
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
  oldest_parliament: {
    q: '¿Qué país tiene el parlamento más antiguo del mundo que sigue existiendo?',
    fact: 'El parlamento de Islandia, el Althing, se reunió por primera vez en el año 930 en una llanura al aire libre.',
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
    q: '¿Qué país lleva el nombre de un rey de España?',
    fact: 'Filipinas lleva el nombre del rey Felipe II de España, que reinaba cuando las islas fueron colonizadas en el siglo XVI.',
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
    q: '¿Cuál es el único país que lleva el nombre de una mujer real?',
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
  oldest_university: {
    q: 'La universidad más antigua que sigue en funcionamiento se fundó en 859. ¿En qué país?',
    fact: 'La Universidad de al-Qarawiyyin, en Fez, Marruecos, la fundó en 859 una mujer, Fátima al-Fihri.',
  },
  named_after_prawns: {
    q: '¿Qué país lleva el nombre de unos camarones?',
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
  tango: {
    q: '¿De qué país viene el tango?',
    fact: 'El tango nació en la década de 1880 en los barrios portuarios de Buenos Aires, Argentina, y Montevideo, Uruguay.',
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
  croissant: {
    q: '¿De qué país es el bollo en el que se basa el cruasán?',
    fact: 'El cruasán se basa en el kipferl, un bollo de Austria en forma de media luna. Llegó a París en la década de 1830.',
  },
  chess_origin: {
    q: '¿En qué país se inventó el ajedrez?',
    fact: 'El ajedrez nació en la India hace unos 1500 años, como un juego llamado chaturanga. Se extendió hacia el oeste a través de Persia.',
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
  land_of_rabbits: {
    q: '¿El nombre de qué país podría venir de una antigua expresión que significa Tierra de Conejos?',
    fact: 'Según una teoría, los marinos fenicios llamaron así a España por los muchos conejos que vieron en su costa.',
  },
};
