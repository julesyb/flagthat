import type { FactText } from '../factPool/types';

// Translations of the fact pool, keyed by fact id. See ../factPool for the English source.
export const factTextDe: Record<string, FactText> = {
  // ─── flags ───
  nepal_shape: {
    q: 'Welches Land hat die einzige Nationalflagge, die kein Rechteck ist?',
    fact: 'Die Flagge Nepals besteht aus zwei übereinanderliegenden Dreiecken. Alle anderen Nationalflaggen sind Rechtecke oder Quadrate.',
  },
  canada_leaf: {
    q: 'Welches Land hat ein Ahornblatt auf der Flagge?',
    fact: 'Kanada führte die Ahornblattflagge 1965 ein. Davor wehte eine rote Flagge mit dem Union Jack in der Ecke.',
  },
  japan_sun: {
    q: 'Welche Flagge zeigt einen roten Kreis auf weißem Grund?',
    fact: 'Die Flagge Japans heißt Hinomaru, Sonnenscheibe. Auch Bangladesch und Palau zeigen einen einzelnen Kreis, in anderen Farben.',
  },
  us_stars: {
    q: 'Wie viele Sterne hat die Flagge der Vereinigten Staaten?',
    a: ['50', '48', '51', '52'],
    fact: 'Ein Stern für jeden der 50 Bundesstaaten. Die heutige Flagge gibt es seit 1960, nachdem Hawaii ein Bundesstaat wurde.',
  },
  us_stripes: {
    q: 'Wofür stehen die 13 Streifen auf der Flagge der Vereinigten Staaten?',
    a: ['Die 13 Gründungskolonien', 'Die ersten 13 Präsidenten', 'Die 13 größten Bundesstaaten', 'Die 13 Gründungsjahre'],
    fact: 'Die 13 Streifen stehen für die 13 britischen Kolonien, die 1776 ihre Unabhängigkeit erklärten.',
  },
  switzerland_square: {
    q: 'Welches dieser Länder hat eine quadratische Flagge?',
    fact: 'Nur zwei Länder haben quadratische Flaggen: die Schweiz und die Vatikanstadt.',
  },
  bhutan_dragon: {
    q: 'Auf welcher Landesflagge ist ein Drache zu sehen?',
    fact: 'Die Flagge Bhutans zeigt Druk, den Donnerdrachen. Der Name, den das Land sich selbst gibt, bedeutet Land des Donnerdrachens.',
  },
  mexico_eagle: {
    q: 'Welche Flagge zeigt einen Adler, der auf einem Kaktus eine Schlange frisst?',
    fact: 'Laut einer Sage der Azteken sollte ihr Volk seine Stadt dort gründen, wo es einen Adler sah, der auf einem Kaktus eine Schlange frisst. Diese Stadt ist heute Mexiko-Stadt.',
  },
  italy_tricolour: {
    q: 'Grün, Weiß und Rot in drei senkrechten Streifen, ohne Wappen. Welches Land?',
    fact: 'Die Flagge Italiens ist grün, weiß und rot. Mexiko nutzt dieselben Farben mit Wappen, und Irland ersetzt das Rot durch Orange.',
  },
  france_tricolour: {
    q: 'Blau, Weiß und Rot in drei senkrechten Streifen. Welches Land?',
    fact: 'Die Trikolore Frankreichs stammt aus der Französischen Revolution. Die Niederlande, Russland und Luxemburg nutzen dieselben Farben in waagerechten Streifen.',
  },
  germany_colours: {
    q: 'Welche Flagge hat waagerechte Streifen in Schwarz, Rot und Gold?',
    fact: 'Die Flagge Deutschlands ist schwarz, rot und gold. Belgien nutzt Schwarz, Gelb und Rot in senkrechten Streifen.',
  },
  israel_star: {
    q: 'Welche Flagge zeigt einen blauen sechszackigen Stern?',
    fact: 'Die Flagge Israels zeigt den Davidstern zwischen zwei blauen Streifen. Sie wurde 1948 eingeführt.',
  },
  union_jack_australia: {
    q: 'Welches dieser Länder trägt noch den Union Jack auf der Flagge?',
    fact: 'Neben dem Vereinigten Königreich tragen noch vier Länder den Union Jack auf der Flagge: Australien, Neuseeland, Fidschi und Tuvalu.',
  },
  most_common_colour: {
    q: 'Welche Farbe kommt auf den meisten Nationalflaggen vor?',
    a: ['Rot', 'Blau', 'Grün', 'Gelb'],
    fact: 'Rot kommt auf etwa drei von vier Nationalflaggen vor. Danach folgen Weiß und Blau.',
  },
  china_stars: {
    q: 'Wie viele Sterne hat die Flagge Chinas?',
    a: ['Fünf', 'Einen', 'Vier', 'Sieben'],
    fact: 'Die Flagge Chinas hat einen großen und vier kleine Sterne. Der große Stern steht für die Kommunistische Partei.',
  },
  croatia_checks: {
    q: 'Welche Flagge hat ein rot-weiß kariertes Wappenschild?',
    fact: 'Das Schachbrett Kroatiens hat 25 rote und weiße Felder. Das Muster ist seit dem Mittelalter ein kroatisches Symbol.',
  },
  cyprus_map: {
    q: 'Welche dieser Flaggen zeigt eine Landkarte des eigenen Landes?',
    fact: 'Zypern und Kosovo sind die einzigen beiden Länder mit ihrem eigenen Umriss auf der Flagge. Zypern wählte Kupferorange und mied so das Blau Griechenlands und das Rot der Türkei.',
  },
  cambodia_temple: {
    q: 'Auf welcher Landesflagge ist ein berühmter Tempel zu sehen?',
    fact: 'Die Flagge Kambodschas zeigt Angkor Wat, das größte religiöse Bauwerk der Welt.',
  },
  mozambique_rifle: {
    q: 'Welche Flagge zeigt ein Sturmgewehr AK-47?',
    fact: 'Die Flagge Mosambiks zeigt eine AK-47, gekreuzt mit einer Hacke, über einem aufgeschlagenen Buch. Sie ist die einzige Nationalflagge mit einem modernen Sturmgewehr.',
  },
  indonesia_monaco: {
    q: 'Welche Landesflagge sieht fast genauso aus wie die Indonesiens?',
    fact: 'Indonesien und Monaco zeigen beide Rot über Weiß. Nur die Seitenverhältnisse unterscheiden sich. Polen hat dieselben zwei Farben andersherum.',
  },
  brazil_motto: {
    q: 'Was bedeuten die Worte auf der Flagge Brasiliens?',
    a: ['Ordnung und Fortschritt', 'Einheit und Freiheit', 'Gott und Vaterland', 'Frieden und Gerechtigkeit'],
    fact: 'Auf dem Band steht «Ordem e Progresso», Ordnung und Fortschritt. Die Sterne zeigen den Himmel über Rio de Janeiro am 15. November 1889.',
  },
  brazil_stars: {
    q: 'Wofür stehen die 27 Sterne auf der Flagge Brasiliens?',
    a: ['Die Bundesstaaten und den Hauptstadtbezirk', 'Die Gründerhelden', 'Die größten Städte', 'Die wichtigsten Flüsse'],
    fact: 'Die Flagge Brasiliens hat 27 Sterne: einen für jeden der 26 Bundesstaaten und einen für den Bundesdistrikt.',
  },
  southern_cross: {
    q: 'Welches Sternbild ist auf den Flaggen Australiens und Neuseelands zu sehen?',
    a: ['Das Kreuz des Südens', 'Der Große Wagen', 'Orion', 'Die Plejaden'],
    fact: 'Das Kreuz des Südens ist auf fünf Nationalflaggen zu sehen: Australien, Brasilien, Neuseeland, Papua-Neuguinea und Samoa.',
  },
  purple_rare: {
    q: 'Welche Farbe kommt auf fast keiner Nationalflagge vor?',
    a: ['Lila', 'Orange', 'Schwarz', 'Hellblau'],
    fact: 'Purpurfarbstoff war früher extrem teuer. Heute nutzen es nur sehr wenige Flaggen: Dominica zeigt einen lila Papagei und Nicaragua einen Regenbogen mit lila Streifen.',
  },
  lebanon_cedar: {
    q: 'Welches Land hat eine Zeder auf der Flagge?',
    fact: 'Die Zeder ist seit Jahrtausenden ein Symbol des Libanon. Ihr Holz war in der ganzen antiken Welt begehrt.',
  },
  uganda_crane: {
    q: 'Welche Flagge zeigt einen Kranich, der auf einem Bein steht?',
    fact: 'Der Grauhals-Kronenkranich ist der Nationalvogel Ugandas. Auf der Flagge hebt er ein Bein, als Zeichen dafür, dass das Land vorankommt.',
  },
  kenya_shield: {
    q: 'Welche Flagge zeigt einen Massai-Schild und zwei Speere?',
    fact: 'Schild und Speere auf der Flagge Kenias stehen für die Verteidigung der Freiheit.',
  },
  saudi_sword: {
    q: 'Welche Flagge zeigt ein Schwert unter einer Zeile arabischer Schrift?',
    fact: 'Die Schrift auf der Flagge Saudi-Arabiens ist das islamische Glaubensbekenntnis. Deshalb wird die Flagge nie auf halbmast gesetzt.',
  },
  albania_eagle: {
    q: 'Welche Flagge zeigt einen schwarzen Doppeladler auf rotem Grund?',
    fact: 'Der Adler Albaniens stammt aus dem Banner Skanderbegs, des Nationalhelden aus dem 15. Jahrhundert.',
  },
  sri_lanka_lion: {
    q: 'Welche Flagge zeigt einen Löwen, der ein Schwert hält?',
    fact: 'Der Löwe auf der Flagge Sri Lankas steht für die Singhalesen. Die grünen und orangefarbenen Streifen stehen für die Muslime und die Tamilen.',
  },
  south_africa_colours: {
    q: 'Wie viele Farben hat die Flagge Südafrikas?',
    a: ['Sechs', 'Drei', 'Vier', 'Fünf'],
    fact: 'Die Flagge Südafrikas hat sechs Farben: Rot, Weiß, Blau, Grün, Gelb und Schwarz. Sie wurde 1994 eingeführt.',
  },
  no_crescent: {
    q: 'Welche dieser Flaggen hat keine Mondsichel?',
    fact: 'Die Flagge Marokkos zeigt einen grünen fünfzackigen Stern auf Rot. Die Türkei, Pakistan und Algerien zeigen alle Mondsichel und Stern.',
  },
  no_nordic_cross: {
    q: 'Welches dieser Länder hat kein Kreuz auf der Flagge?',
    fact: 'Dänemark, Schweden, Norwegen, Finnland und Island nutzen alle das nordische Kreuz. Die Flagge Estlands besteht aus drei Streifen: Blau, Schwarz und Weiß.',
  },
  ireland_ivory_coast: {
    q: 'Welche Landesflagge ist das Spiegelbild der irischen Flagge?',
    fact: 'Irland ist grün, weiß, orange. Die Elfenbeinküste ist orange, weiß, grün.',
  },
  netherlands_luxembourg: {
    q: 'Welche Flagge sieht aus wie die der Niederlande, nur mit hellerem Blau?',
    fact: 'Die Flagge Luxemburgs hat dieselben roten, weißen und blauen Streifen wie die der Niederlande. Ihr Blau ist heller und die Flagge ist länger.',
  },
  liberia_star: {
    q: 'Welche afrikanische Flagge hat rote und weiße Streifen und einen einzelnen weißen Stern auf Blau?',
    fact: 'Liberia wurde von befreiten Sklaven aus den Vereinigten Staaten gegründet, und seine Flagge folgt der amerikanischen. Die Hauptstadt Monrovia ist nach Präsident James Monroe benannt.',
  },
  sun_of_may: {
    q: 'Eine Sonne mit Gesicht ist auf der Flagge Argentiniens und welches anderen Landes?',
    fact: 'Die Maisonne ist auf den Flaggen Argentiniens und Uruguays zu sehen. Sie erinnert an die Revolution vom Mai 1810 gegen die spanische Herrschaft.',
  },
  vatican_keys: {
    q: 'Welche Flagge zeigt zwei gekreuzte Schlüssel?',
    fact: 'Der goldene und der silberne Schlüssel auf der Flagge der Vatikanstadt sind die Schlüssel des heiligen Petrus.',
  },
  south_korea_symbol: {
    q: 'Wofür steht der rot-blaue Kreis auf der Flagge Südkoreas?',
    a: ['Yin und Yang', 'Die aufgehende Sonne', 'Eine Lotusblüte', 'Den Vollmond'],
    fact: 'Der Kreis auf der Flagge Südkoreas ist das Taegeuk: Yin und Yang, gegensätzliche Kräfte im Gleichgewicht.',
  },
  vexillology: {
    q: 'Wie heißt die Lehre von den Flaggen?',
    a: ['Vexillologie', 'Heraldik', 'Numismatik', 'Kartografie'],
    fact: 'Vexillologie ist die Lehre von den Flaggen. Das Wort kommt von «vexillum», einem Banner, das römische Soldaten trugen.',
  },
  eu_stars: {
    q: 'Wie viele Sterne hat die Flagge der Europäischen Union?',
    a: ['12', '15', '27', '50'],
    fact: 'Die Europaflagge hat 12 Sterne. Sie stehen für Einheit, nicht für Mitglieder, daher bleibt die Zahl gleich, wenn Länder beitreten.',
  },
  red_cross_swiss: {
    q: 'Das Emblem des Roten Kreuzes ist die Flagge welches Landes mit vertauschten Farben?',
    fact: 'Das Rote Kreuz wurde 1863 in Genf gegründet. Sein Emblem ist die umgekehrte Flagge der Schweiz: ein rotes Kreuz auf Weiß.',
  },
  georgia_crosses: {
    q: 'Welche Flagge hat fünf rote Kreuze auf Weiß?',
    fact: 'Die Flagge Georgiens hat ein großes und vier kleine Kreuze. Das Motiv stammt aus dem Mittelalter und kehrte 2004 zurück.',
  },
  moon_flags: {
    q: 'Wie viele Flaggen der Vereinigten Staaten wurden auf dem Mond aufgestellt?',
    a: ['Sechs', 'Eine', 'Drei', 'Zwölf'],
    fact: 'Sechs Apollo-Missionen ließen jeweils eine Flagge auf dem Mond zurück. Jahrzehnte Sonnenlicht haben sie wahrscheinlich weiß gebleicht.',
  },
  romania_chad: {
    q: 'Welche Landesflagge sieht fast genauso aus wie die Rumäniens?',
    fact: 'Der Tschad und Rumänien nutzen beide senkrechte Streifen in Blau, Gelb und Rot. Das Blau des Tschad ist etwas dunkler.',
  },
  libya_green: {
    q: 'Welches Land hatte einst eine einfarbig grüne Flagge ohne jedes Motiv?',
    fact: 'Von 1977 bis 2011 war die Flagge Libyens einfarbig grün. Sie war die einzige Nationalflagge mit nur einer Farbe und ohne Motiv.',
  },
  paraguay_two_sides: {
    q: 'Welche Flagge hat auf Vorder- und Rückseite ein anderes Emblem?',
    fact: 'Die Flagge Paraguays zeigt vorne das Staatswappen und hinten das Siegel des Schatzamts.',
  },
  philippines_war: {
    q: 'Welches Land hisst seine Flagge im Krieg verkehrt herum?',
    fact: 'In Friedenszeiten weht die Flagge der Philippinen mit dem blauen Streifen oben. Im Krieg wird sie umgedreht, sodass Rot oben ist.',
  },
  jamaica_colours: {
    q: 'Welche ist die einzige Nationalflagge ohne Rot, Weiß oder Blau?',
    fact: 'Die Flagge Jamaikas ist grün, gold und schwarz. Jede andere Nationalflagge hat mindestens eine der Farben Rot, Weiß oder Blau.',
  },
  dominica_parrot: {
    q: 'Welche Flagge zeigt einen lila Papagei?',
    fact: 'Die Flagge Dominicas zeigt den Sisserou-Papagei, der nur auf dieser Insel lebt. Sie ist eine der wenigen Flaggen mit Lila.',
  },
  kiribati_bird: {
    q: 'Welche Flagge zeigt einen Vogel, der über einer aufgehenden Sonne und Meereswellen fliegt?',
    fact: 'Die Flagge Kiribatis zeigt einen Fregattvogel über einer aufgehenden Sonne. Die drei Wellenlinien stehen für die drei Inselgruppen.',
  },
  png_bird: {
    q: 'Welche Flagge zeigt einen Paradiesvogel?',
    fact: 'Die Flagge Papua-Neuguineas wurde 1971 von Susan Karike entworfen, einer 15-jährigen Schülerin.',
  },
  barbados_trident: {
    q: 'Welche Flagge zeigt die Spitze eines Dreizacks?',
    fact: 'Der Dreizack auf der Flagge von Barbados hat einen abgebrochenen Schaft. Er steht für den Bruch mit der Kolonialherrschaft 1966.',
  },
  lesotho_hat: {
    q: 'Welche Flagge zeigt einen traditionellen Strohhut?',
    fact: 'Die Flagge Lesothos zeigt einen Mokorotlo, den kegelförmigen Strohhut der Basotho.',
  },
  kazakhstan_eagle: {
    q: 'Welche Flagge zeigt einen Adler, der auf Himmelblau unter einer Sonne fliegt?',
    fact: 'Die Flagge Kasachstans zeigt einen Steppenadler unter einer Sonne mit 32 Strahlen, auf himmelblauem Grund.',
  },
  turkmenistan_carpet: {
    q: 'Welche Flagge hat an einer Seite einen Streifen mit Teppichmustern?',
    fact: 'Die Flagge Turkmenistans trägt fünf Teppichmuster, eines für jeden der wichtigsten Stämme. Sie ist eine der detailreichsten Nationalflaggen.',
  },
  belize_woodcutters: {
    q: 'Welche Flagge zeigt zwei Holzfäller neben einem Baum?',
    fact: 'Die Flagge von Belize zeigt zwei Holzfäller und einen Mahagonibaum. Mit dem Holzhandel begann die Kolonie.',
  },
  zimbabwe_bird: {
    q: 'Welche Flagge zeigt einen in Stein gehauenen Vogel aus alten Ruinen?',
    fact: 'Der Simbabwe-Vogel ist eine Specksteinfigur aus den Ruinen von Groß-Simbabwe, einer Stadt, die vor etwa 900 Jahren gebaut wurde.',
  },
  india_wheel: {
    q: 'Wie viele Speichen hat das Rad in der Mitte der Flagge Indiens?',
    a: ['24', '8', '12', '36'],
    fact: 'Das Rad auf der Flagge Indiens ist das Ashoka-Chakra. Es hat 24 Speichen.',
  },
  greece_stripes: {
    q: 'Wie viele Streifen hat die Flagge Griechenlands?',
    a: ['Neun', 'Fünf', 'Sieben', 'Elf'],
    fact: 'Die Flagge Griechenlands hat neun Streifen. Sie sollen den neun Silben des griechischen Rufs «Freiheit oder Tod» entsprechen.',
  },
  nz_red_stars: {
    q: 'Woran unterscheidet man die Flagge Neuseelands von der Australiens?',
    a: ['Ihre Sterne sind rot', 'Sie hat keinen Union Jack', 'Ihr Grund ist grün', 'Sie hat mehr Sterne'],
    fact: 'Die Flagge Neuseelands hat vier rote Sterne mit weißem Rand. Die Australiens hat sechs weiße Sterne.',
  },
  ethiopia_colours: {
    q: 'Grün, Gelb und Rot auf vielen afrikanischen Flaggen stammen von welchem Land?',
    fact: 'Äthiopien widerstand der Kolonialherrschaft, daher übernahmen viele neu unabhängige afrikanische Länder sein Grün, Gelb und Rot.',
  },
  portugal_sphere: {
    q: 'Was ist die goldene Kugel auf der Flagge Portugals?',
    a: ['Ein Navigationsinstrument', 'Eine Königskrone', 'Die Sonne', 'Eine Kanonenkugel'],
    fact: 'Es ist eine Armillarsphäre, ein Gerät, mit dem Seefahrer die Sterne lasen. Sie steht für Portugals Zeitalter der Entdeckungen.',
  },
  bangladesh_circle: {
    q: 'Warum sitzt der rote Kreis auf der Flagge Bangladeschs leicht außermittig?',
    a: ['Damit er beim Wehen mittig wirkt', 'Er markiert die Hauptstadt', 'Es war ein Druckfehler', 'Er folgt dem Sonnenaufgang'],
    fact: 'Der Kreis auf der Flagge Bangladeschs sitzt etwas zum Mast hin. Wenn die Flagge weht, wirkt er mittig.',
  },
  olympic_colours: {
    q: 'Warum wurden die Farben der Olympischen Ringe gewählt?',
    a: ['Jede Nationalflagge hatte mindestens eine', 'Jede Farbe steht für einen Kontinent', 'Eine für jedes Gründungsland', 'Eine für jede ursprüngliche Sportart'],
    fact: 'Blau, Gelb, Schwarz, Grün und Rot auf Weiß: 1913 hatte jede Nationalflagge der Welt mindestens eine dieser Farben.',
  },
  un_flag_plant: {
    q: 'Welche Pflanze umrahmt die Weltkarte auf der Flagge der Vereinten Nationen?',
    a: ['Olivenzweige', 'Lorbeerblätter', 'Weizen', 'Palmblätter'],
    fact: 'Die Flagge der Vereinten Nationen zeigt eine Weltkarte zwischen zwei Olivenzweigen, einem Symbol des Friedens.',
  },
  grenada_nutmeg: {
    q: 'Welche Flagge zeigt eine Muskatnuss?',
    fact: 'Grenada ist als Gewürzinsel bekannt und einer der größten Muskatnussproduzenten der Welt. Links auf seiner Flagge sitzt eine Muskatnuss.',
  },
  kyrgyzstan_yurt: {
    q: 'Was zeigt das Symbol in der Mitte der Flagge Kirgisistans?',
    a: ['Das Dach einer Jurte', 'Die Kuppel einer Moschee', 'Einen Berggipfel', 'Ein Wagenrad'],
    fact: 'Es ist ein Tündük, der hölzerne Kranz oben in einer Jurte, von innen gesehen. Er sitzt in einer Sonne mit 40 Strahlen.',
  },
  qatar_ratio: {
    q: 'Welche ist die einzige Nationalflagge, die mehr als doppelt so breit wie hoch ist?',
    fact: 'Die Flagge Katars hat ein Seitenverhältnis von 11 zu 28, die längste aller Nationalflaggen.',
  },
  spain_pillars: {
    q: 'Wofür stehen die beiden Säulen auf der Flagge Spaniens?',
    a: ['Die Säulen des Herakles', 'Die Tore Madrids', 'Zwei Gründerkönige', 'Die Pyrenäen'],
    fact: 'Die Säulen sind die Säulen des Herakles, der antike Name für die beiden Ufer der Straße von Gibraltar.',
  },

  // ─── records ───
  largest_country: {
    q: 'Welches ist das größte Land der Welt?',
    fact: 'Russland umfasst etwa 17 Millionen Quadratkilometer, etwa das 1,7-Fache von Kanada, dem zweitgrößten Land.',
  },
  smallest_country: {
    q: 'Welches ist das kleinste Land der Welt?',
    fact: 'Die Vatikanstadt ist kleiner als ein halber Quadratkilometer. Man kann sie in etwa 20 Minuten durchqueren.',
  },
  most_people: {
    q: 'Welches Land hat die meisten Einwohner?',
    fact: 'Indien überholte China 2023 und hat heute mehr als 1,4 Milliarden Einwohner.',
  },
  largest_ocean: {
    q: 'Welcher ist der größte Ozean?',
    a: ['Pazifik', 'Atlantik', 'Indischer Ozean', 'Arktischer Ozean'],
    fact: 'Der Pazifik bedeckt etwa ein Drittel des Planeten. Er ist größer als alle Landflächen der Erde zusammen.',
  },
  highest_mountain: {
    q: 'Welches ist der höchste Berg der Welt?',
    a: ['Mount Everest', 'K2', 'Kilimandscharo', 'Denali'],
    fact: 'Der Mount Everest ragt 8.849 Meter über den Meeresspiegel, an der Grenze zwischen Nepal und China.',
  },
  largest_continent: {
    q: 'Welcher ist der größte Kontinent?',
    a: ['Asien', 'Afrika', 'Nordamerika', 'Antarktika'],
    fact: 'Asien umfasst etwa 30 Prozent der Landfläche der Erde und etwa 60 Prozent ihrer Menschen.',
  },
  smallest_continent: {
    q: 'Welcher ist der kleinste Kontinent?',
    a: ['Australien', 'Europa', 'Antarktika', 'Südamerika'],
    fact: 'Australien ist der kleinste Kontinent. Er ist auch der einzige Kontinent, den fast vollständig ein einziges Land einnimmt.',
  },
  africa_most_countries: {
    q: 'Welcher Kontinent hat die meisten Länder?',
    a: ['Afrika', 'Asien', 'Europa', 'Südamerika'],
    fact: 'Afrika hat 54 Länder, mehr als jeder andere Kontinent.',
  },
  largest_rainforest: {
    q: 'Welches ist der größte Regenwald der Welt?',
    a: ['Amazonas', 'Kongo', 'Borneo', 'Daintree'],
    fact: 'Der Amazonas-Regenwald umfasst etwa 5,5 Millionen Quadratkilometer. Etwa 60 Prozent davon liegen in Brasilien.',
  },
  great_barrier_reef: {
    q: 'Vor der Küste welches Landes liegt das größte Korallenriff der Welt?',
    fact: 'Das Great Barrier Reef erstreckt sich über etwa 2.300 Kilometer entlang der Küste Australiens. Es ist vom Weltall aus zu sehen.',
  },
  tallest_building: {
    q: 'In welchem Land steht das höchste Gebäude der Welt?',
    fact: 'Der Burj Khalifa in Dubai ist 828 Meter hoch. Er ist seit 2010 das höchste Gebäude der Welt.',
  },
  largest_island: {
    q: 'Welches ist die größte Insel der Welt?',
    a: ['Grönland', 'Madagaskar', 'Borneo', 'Großbritannien'],
    fact: 'Grönland ist mit etwa 2,1 Millionen Quadratkilometern die größte Insel. Australien ist größer, gilt aber als Kontinent.',
  },
  most_visited: {
    q: 'Welches Land empfängt jedes Jahr die meisten ausländischen Besucher?',
    fact: 'Frankreich empfängt etwa 100 Millionen ausländische Besucher im Jahr, mehr als jedes andere Land.',
  },
  coldest_continent: {
    q: 'Auf welchem Kontinent wurde die tiefste Temperatur aller Zeiten gemessen?',
    a: ['Antarktika', 'Asien', 'Nordamerika', 'Europa'],
    fact: 'Die Station Wostok in der Antarktis maß im Juli 1983 minus 89,2 Grad Celsius.',
  },
  longest_mountain_range: {
    q: 'Welches ist das längste Gebirge an Land?',
    a: ['Die Anden', 'Der Himalaya', 'Die Rocky Mountains', 'Die Alpen'],
    fact: 'Die Anden ziehen sich etwa 7.000 Kilometer an der Westseite Südamerikas entlang, durch sieben Länder.',
  },
  everest_border: {
    q: 'Der Mount Everest liegt an der Grenze zwischen Nepal und welchem anderen Land?',
    fact: 'Der Gipfel des Everest liegt auf der Grenze zwischen Nepal und China. Bergsteiger können von beiden Seiten aufsteigen.',
  },
  largest_africa: {
    q: 'Welches ist das größte Land Afrikas?',
    fact: 'Algerien wurde 2011 zum größten Land Afrikas, als sich der Südsudan vom Sudan abspaltete.',
  },
  longest_coastline: {
    q: 'Welches Land hat die längste Küste?',
    fact: 'Die Küste Kanadas ist etwa 243.000 Kilometer lang, mit großem Abstand die längste aller Länder.',
  },
  most_lakes: {
    q: 'Welches Land hat die meisten Seen?',
    fact: 'Kanada hat mehr Seen als jedes andere Land. Nach manchen Zählungen sind es mehr als im Rest der Welt zusammen.',
  },
  china_one_timezone: {
    q: 'Wie viele Zeitzonen nutzt China?',
    a: ['Eine', 'Drei', 'Vier', 'Fünf'],
    fact: 'China ist breit genug für fünf Zeitzonen, nutzt aber nur eine: die Pekinger Zeit. Im äußersten Westen kann die Sonne um 10 Uhr morgens aufgehen.',
  },
  russia_timezones: {
    q: 'Wie viele Zeitzonen hat Russland?',
    a: ['11', '5', '7', '9'],
    fact: 'Russland erstreckt sich über 11 Zeitzonen. Wenn im Westen Frühstückszeit ist, ist es im äußersten Osten Abend.',
  },
  longest_border: {
    q: 'Welche zwei Länder teilen sich die längste Grenze der Welt?',
    a: ['Kanada und die Vereinigten Staaten', 'Russland und Kasachstan', 'Argentinien und Chile', 'China und die Mongolei'],
    fact: 'Die Grenze zwischen Kanada und den Vereinigten Staaten ist 8.891 Kilometer lang, die Grenze zu Alaska mitgerechnet.',
  },
  highest_capital: {
    q: 'In welchem Land liegt der höchstgelegene Regierungssitz der Welt?',
    fact: 'La Paz, der Regierungssitz Boliviens, liegt etwa 3.640 Meter über dem Meeresspiegel. Besucher kommen oft schnell außer Atem.',
  },
  lowest_land: {
    q: 'Am Ufer welches Gewässers liegt das tiefste Land der Erde?',
    a: ['Das Tote Meer', 'Das Kaspische Meer', 'Das Rote Meer', 'Der Aralsee'],
    fact: 'Das Ufer des Toten Meeres liegt etwa 430 Meter unter dem Meeresspiegel, das tiefste Land der Erde.',
  },
  deepest_ocean: {
    q: 'Wo liegt die tiefste Stelle des Ozeans?',
    a: ['Der Marianengraben', 'Der Puerto-Rico-Graben', 'Der Sundagraben', 'Der Tongagraben'],
    fact: 'Der Marianengraben im Pazifik ist fast 11 Kilometer tief. Der Mount Everest würde mit 2 Kilometern Luft hineinpassen.',
  },
  largest_lake: {
    q: 'Welches ist der größte See der Welt?',
    a: ['Das Kaspische Meer', 'Der Obere See', 'Der Victoriasee', 'Der Baikalsee'],
    fact: 'Das Kaspische Meer ist ein See, der größte der Welt. Er ist größer als Deutschland.',
  },
  angel_falls: {
    q: 'Welches Land hat den höchsten Wasserfall der Welt?',
    fact: 'Der Salto Ángel in Venezuela stürzt 979 Meter in die Tiefe. Ein Großteil des Wassers wird zu Nebel, bevor es den Boden erreicht.',
  },
  driest_desert: {
    q: 'Die trockenste Wüste außerhalb der Polargebiete, die Atacama, liegt in welchem Land?',
    fact: 'In Teilen der Atacama-Wüste in Chile fiel jahrelang kein messbarer Regen. Raumfahrtbehörden testen dort Marsrover.',
  },
  coldest_town: {
    q: 'In welchem Land liegt der kälteste ganzjährig bewohnte Ort?',
    fact: 'In Oimjakon in Sibirien wurden minus 67,7 Grad Celsius gemessen. Etwa 500 Menschen leben dort.',
  },
  thin_country: {
    q: 'Welches Land ist über 4.000 km lang, aber im Schnitt nur etwa 180 km breit?',
    fact: 'Chile erstreckt sich etwa 4.300 Kilometer von Nord nach Süd. Im Schnitt ist es etwa 180 Kilometer breit.',
  },
  least_crowded: {
    q: 'Welches Land hat gemessen an seiner Größe die wenigsten Einwohner?',
    fact: 'Die Mongolei hat etwa zwei Einwohner pro Quadratkilometer. Es gibt dort mehr Pferde als Menschen.',
  },
  newest_country: {
    q: 'Welches ist das jüngste Land der Welt?',
    fact: 'Der Südsudan wurde am 9. Juli 2011 vom Sudan unabhängig.',
  },
  largest_caribbean: {
    q: 'Welches ist das größte Land der Karibik?',
    fact: 'Kuba ist die größte Insel der Karibik, etwa 1.250 Kilometer von einem Ende zum anderen.',
  },
  largest_in_europe: {
    q: 'Welches ist das größte Land, das ganz in Europa liegt?',
    fact: 'Die Ukraine umfasst etwa 600.000 Quadratkilometer und ist das größte Land, das ganz in Europa liegt. Russland ist größer, liegt aber überwiegend in Asien.',
  },
  smaller_than_central_park: {
    q: 'Welches Land ist kleiner als der Central Park in New York?',
    fact: 'Monaco umfasst etwa 2 Quadratkilometer. Der Central Park hat 3,4.',
  },
  salt_flat: {
    q: 'Welches Land hat die größte Salzpfanne der Welt?',
    fact: 'Der Salar de Uyuni in Bolivien umfasst mehr als 10.000 Quadratkilometer. Nach Regen wird er zu einem riesigen Spiegel.',
  },
  kilimanjaro: {
    q: 'In welchem Land liegt der Kilimandscharo, der höchste Berg Afrikas?',
    fact: 'Der Kilimandscharo in Tansania ist 5.895 Meter hoch. Er ist der höchste Berg der Welt, der zu keinem Gebirge gehört.',
  },
  mont_blanc: {
    q: 'Der Mont Blanc, der höchste Gipfel der Alpen, liegt an der Grenze zwischen Frankreich und welchem Land?',
    fact: 'Der Mont Blanc ist etwa 4.800 Meter hoch und liegt an der Grenze zwischen Frankreich und Italien. Unter ihm verläuft ein Straßentunnel.',
  },
  seventeen_thousand_islands: {
    q: 'Welches Land besteht aus mehr als 17.000 Inseln?',
    fact: 'Indonesien hat mehr als 17.000 Inseln. Auf etwa 6.000 davon leben Menschen.',
  },
  lake_victoria: {
    q: 'Welches ist der größte See Afrikas?',
    a: ['Der Victoriasee', 'Der Tanganjikasee', 'Der Malawisee', 'Der Tschadsee'],
    fact: 'Der Victoriasee teilen sich Tansania, Uganda und Kenia. Er ist etwa so groß wie Irland.',
  },
  sahara_size: {
    q: 'Die Sahara ist etwa so groß wie welches Land?',
    a: ['Die Vereinigten Staaten', 'Indien', 'Mexiko', 'Frankreich'],
    fact: 'Die Sahara umfasst etwa 9 Millionen Quadratkilometer, fast so viel wie die Vereinigten Staaten oder China.',
  },
  krakatoa: {
    q: 'Das lauteste je aufgezeichnete Geräusch kam von einem Vulkan in welchem Land?',
    fact: 'Als der Krakatau in Indonesien 1883 ausbrach, war der Knall noch in etwa 4.800 Kilometern Entfernung zu hören.',
  },
  most_crowded: {
    q: 'Welches ist das am dichtesten besiedelte Land der Welt?',
    fact: 'In Monaco leben etwa 38.000 Menschen auf 2 Quadratkilometern.',
  },
  longest_place_name: {
    q: 'Ein Dorf mit einem 58 Zeichen langen Namen, der mit «Llanfair» beginnt, liegt in welchem Teil des Vereinigten Königreichs?',
    a: ['Wales', 'Schottland', 'England', 'Nordirland'],
    fact: 'Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch liegt in Wales. Der Name wurde in den 1860er-Jahren verlängert, um Besucher anzulocken.',
  },
  largest_desert: {
    q: 'Welches ist die größte Wüste der Welt?',
    a: ['Die Antarktis', 'Die Sahara', 'Die Gobi', 'Die Arabische Wüste'],
    fact: 'Eine Wüste wird dadurch bestimmt, wie wenig Regen oder Schnee fällt, nicht durch Hitze. Die Antarktis ist die größte, vor der Arktis und der Sahara.',
  },
  france_timezones: {
    q: 'Welches Land erstreckt sich über die meisten Zeitzonen?',
    fact: 'Mit seinen Überseegebieten erstreckt sich Frankreich über 12 Zeitzonen, eine mehr als Russland.',
  },
  most_neighbours: {
    q: 'Welche zwei Länder grenzen an je 14 andere, mehr als jedes andere Land?',
    a: ['China und Russland', 'Brasilien und Deutschland', 'Indien und China', 'Russland und Brasilien'],
    fact: 'China und Russland haben jeweils mit 14 Ländern eine Landgrenze.',
  },
  largest_landlocked: {
    q: 'Welches ist das größte Land ohne Küste an einem Ozean?',
    fact: 'Kasachstan ist das neuntgrößte Land der Welt und das größte Binnenland.',
  },
  deepest_lake: {
    q: 'Welches ist der tiefste See der Welt?',
    a: ['Der Baikalsee', 'Der Tanganjikasee', 'Das Kaspische Meer', 'Der Obere See'],
    fact: 'Der Baikalsee in Sibirien ist 1.642 Meter tief. Er enthält etwa ein Fünftel des nicht gefrorenen Süßwassers der Welt.',
  },
  hottest_temperature: {
    q: 'In welchem Land wurde die höchste Lufttemperatur aller Zeiten gemessen?',
    fact: 'Im Death Valley in Kalifornien wurden im Juli 1913 56,7 Grad Celsius erreicht.',
  },
  most_languages: {
    q: 'Welches Land hat die meisten Sprachen?',
    fact: 'In Papua-Neuguinea werden etwa 840 Sprachen gesprochen, mehr als in jedem anderen Land.',
  },
  most_pyramids: {
    q: 'Welches Land hat die meisten Pyramiden?',
    fact: 'Der Sudan hat mehr als 200 Pyramiden, etwa doppelt so viele wie Ägypten. Sie wurden vom Königreich Kusch gebaut.',
  },
  oldest_republic: {
    q: 'Welches Land bezeichnet sich als älteste Republik der Welt?',
    fact: 'San Marino führt seine Gründung auf das Jahr 301 zurück. Es ist vollständig von Italien umgeben.',
  },
  smallest_africa: {
    q: 'Welches ist das kleinste Land Afrikas?',
    fact: 'Die Seychellen sind eine Gruppe von 115 Inseln im Indischen Ozean mit etwa 120.000 Einwohnern.',
  },
  no_rivers: {
    q: 'Welches dieser Länder hat keine ständig fließenden Flüsse?',
    fact: 'Saudi-Arabien ist das größte Land ohne ständig fließende Flüsse. Seine Flussbetten füllen sich nur nach Regen.',
  },
  largest_cave: {
    q: 'In welchem Land liegt die größte Höhle der Welt?',
    fact: 'Die Son-Doong-Höhle in Vietnam ist groß genug für ein 40-stöckiges Gebäude. Sie hat einen eigenen Fluss und einen eigenen Dschungel.',
  },
  mauna_kea: {
    q: 'Welcher Berg ist vom Fuß bis zum Gipfel gemessen der höchste der Erde?',
    a: ['Mauna Kea', 'Mount Everest', 'Denali', 'Kilimandscharo'],
    fact: 'Der Mauna Kea auf Hawaii ragt mehr als 10.000 Meter vom Meeresboden auf. Der größte Teil liegt unter Wasser.',
  },
  aconcagua: {
    q: 'In welchem Land liegt der höchste Berg außerhalb Asiens?',
    fact: 'Der Aconcagua in Argentinien ist 6.961 Meter hoch, der höchste Gipfel außerhalb Asiens.',
  },
  k2_border: {
    q: 'Der K2, der zweithöchste Berg, liegt an der Grenze zwischen China und welchem Land?',
    fact: 'Der K2 ist 8.611 Meter hoch und liegt an der Grenze zwischen Pakistan und China. Er ist schwerer zu besteigen als der Everest.',
  },
  danube_countries: {
    q: 'Welcher Fluss fließt durch zehn Länder, mehr als jeder andere?',
    a: ['Die Donau', 'Der Nil', 'Der Rhein', 'Der Amazonas'],
    fact: 'Die Donau fließt durch zehn Länder und vier Hauptstädte: Wien, Bratislava, Budapest und Belgrad.',
  },
  bangkok_long_name: {
    q: 'Der vollständige offizielle Name welcher Hauptstadt hat 168 Buchstaben?',
    a: ['Bangkok', 'Reykjavík', 'Kuala Lumpur', 'Ulan-Bator'],
    fact: 'Der zeremonielle Name Bangkoks ist der längste Ortsname aller Hauptstädte. Einheimische kürzen ihn zu Krung Thep ab.',
  },
  lowest_country: {
    q: 'Welches ist das am tiefsten gelegene Land der Welt?',
    fact: 'Der höchste natürliche Punkt der Malediven liegt etwa 2,4 Meter über dem Meer.',
  },
  double_landlocked: {
    q: 'Nur zwei Länder sind vollständig von Binnenländern umgeben. Liechtenstein und welches andere?',
    fact: 'Von Usbekistan oder Liechtenstein aus muss man mindestens zwei Grenzen überqueren, um einen Ozean zu erreichen.',
  },
  four_hemispheres: {
    q: 'Welches ist das einzige Land, das in allen vier Hemisphären liegt?',
    fact: 'Die Inseln Kiribatis verteilen sich über den Äquator und den 180. Längengrad, daher liegt das Land im Norden, Süden, Osten und Westen.',
  },
  chimborazo: {
    q: 'In welchem Land liegt der Berggipfel, der am weitesten vom Erdmittelpunkt entfernt ist?',
    fact: 'Die Erde ist am Äquator ausgebeult, daher ist der Gipfel des Chimborazo in Ecuador weiter vom Erdmittelpunkt entfernt als der Gipfel des Everest.',
  },
  all_above_1000m: {
    q: 'Welches ist das einzige Land, das vollständig über 1.000 Metern liegt?',
    fact: 'Der tiefste Punkt Lesothos liegt etwa 1.400 Meter über dem Meeresspiegel, der höchste tiefste Punkt aller Länder.',
  },
  lightning_lake: {
    q: 'Der Ort mit den meisten Blitzen der Erde ist ein See in welchem Land?',
    fact: 'Über dem Maracaibo-See in Venezuela ziehen in den meisten Nächten des Jahres Gewitter auf. Seefahrer nutzten die Blitze früher zur Orientierung.',
  },

  // ─── nature ───
  kangaroos: {
    q: 'Welches Land hat mehr Kängurus als Einwohner?',
    fact: 'Australien hat etwa 27 Millionen Einwohner und in einem guten Jahr mehr als 40 Millionen Kängurus.',
  },
  pandas: {
    q: 'Große Pandas leben nur in einem Land in freier Wildbahn. In welchem?',
    fact: 'Weniger als 2.000 Große Pandas leben in freier Wildbahn, alle in den Bergwäldern Zentralchinas.',
  },
  kiwi_bird: {
    q: 'Aus welchem Land stammt der Kiwi, ein Vogel, der nicht fliegen kann?',
    fact: 'Der Kiwi lebt nur in Neuseeland. Gemessen an seiner Körpergröße legt er eines der größten Eier aller Vögel.',
  },
  polar_bears: {
    q: 'Wo leben Eisbären?',
    a: ['In der Arktis', 'In der Antarktis', 'An beiden Polen', 'An keinem der Pole'],
    fact: 'Eisbären leben in der Arktis, Pinguine im Süden. In freier Wildbahn begegnen sie sich nie.',
  },
  dead_sea_float: {
    q: 'Warum schwimmt man im Toten Meer so leicht oben?',
    a: ['Es ist sehr salzig', 'Es ist sehr warm', 'Es ist sehr flach', 'Es hat starke Strömungen'],
    fact: 'Das Tote Meer ist fast zehnmal salziger als der Ozean. Durch das Salz ist das Wasser dicht genug, um einen zu tragen.',
  },
  water_cover: {
    q: 'Wie viel der Erdoberfläche ist von Wasser bedeckt?',
    a: ['Etwa 70 Prozent', 'Etwa 50 Prozent', 'Etwa 60 Prozent', 'Etwa 90 Prozent'],
    fact: 'Wasser bedeckt etwa 71 Prozent der Erdoberfläche. Fast alles davon ist Salzwasser.',
  },
  midnight_sun: {
    q: 'In welchem dieser Länder geht die Sonne im Sommer die ganze Nacht nicht unter?',
    fact: 'Nördlich des Polarkreises geht die Sonne im Sommer wochenlang nicht unter. Im Norden Norwegens dauert das von Mai bis Juli.',
  },
  ring_of_fire: {
    q: 'Der Feuerring ist eine Kette von Vulkanen rund um welchen Ozean?',
    a: ['Den Pazifik', 'Den Atlantik', 'Den Indischen Ozean', 'Den Arktischen Ozean'],
    fact: 'Etwa drei Viertel der Vulkane der Welt und die meisten Erdbeben liegen entlang des Pazifischen Feuerrings.',
  },
  amazon_most_water: {
    q: 'Welcher Fluss führt das meiste Wasser?',
    a: ['Der Amazonas', 'Der Nil', 'Der Kongo', 'Der Mississippi'],
    fact: 'Der Amazonas führt etwa ein Fünftel des gesamten Flusswassers, das in die Ozeane gelangt.',
  },
  smallest_ocean: {
    q: 'Welcher ist der kleinste Ozean?',
    a: ['Arktischer Ozean', 'Indischer Ozean', 'Atlantik', 'Pazifik'],
    fact: 'Der Arktische Ozean ist der kleinste und flachste Ozean. Ein Großteil ist das ganze Jahr über mit Eis bedeckt.',
  },
  gorillas: {
    q: 'Auf welchem Kontinent leben wilde Gorillas?',
    a: ['Afrika', 'Asien', 'Südamerika', 'Australien'],
    fact: 'Alle wilden Gorillas leben in Zentralafrika. Berggorillas gibt es nur in Ruanda, Uganda und der DR Kongo.',
  },
  fjords: {
    q: 'Welches dieser Länder ist für seine Fjorde berühmt?',
    fact: 'Norwegen hat mehr als 1.000 Fjorde, tiefe Meeresarme, die von Gletschern geformt wurden. Das Wort Fjord ist norwegisch.',
  },
  sheep_nz: {
    q: 'Welches Land hat mehr als vier Schafe pro Einwohner?',
    fact: 'Neuseeland hat etwa 5 Millionen Einwohner und mehr als 23 Millionen Schafe. In den 1980er-Jahren lag das Verhältnis bei 22 zu eins.',
  },
  no_snakes: {
    q: 'Welches dieser Länder hat keine Landschlangen?',
    fact: 'Neuseeland hat überhaupt keine Landschlangen. Irland und Island auch nicht.',
  },
  lemurs: {
    q: 'Lemuren leben nur in einem Land in freier Wildbahn. In welchem?',
    fact: 'Alle der mehr als 100 Lemurenarten leben auf Madagaskar. Die meisten Tiere dort gibt es nirgendwo sonst.',
  },
  komodo: {
    q: 'In welchem Land lebt der Komodowaran, die größte Echse der Welt?',
    fact: 'Komodowarane leben auf einigen wenigen Inseln Indonesiens. Sie können 3 Meter lang werden.',
  },
  tigers: {
    q: 'Welches Land hat die meisten wilden Tiger?',
    fact: 'In Indien leben etwa drei Viertel der wilden Tiger der Welt.',
  },
  orangutans: {
    q: 'Wo leben wilde Orang-Utans?',
    a: ['Auf Borneo und Sumatra', 'Auf Madagaskar', 'Im Kongobecken', 'Im Amazonasgebiet'],
    fact: 'Orang-Utans leben nur auf den Inseln Borneo und Sumatra. Ihr Name bedeutet auf Malaiisch «Mensch des Waldes».',
  },
  unicorn_scotland: {
    q: 'Welche Nation hat das Einhorn als Nationaltier?',
    a: ['Schottland', 'Wales', 'Island', 'Irland'],
    fact: 'Das Einhorn ist seit dem 12. Jahrhundert ein Symbol Schottlands. Zwei Einhörner halten das alte schottische Königswappen.',
  },
  nile_direction: {
    q: 'In welche Richtung fließt der Nil?',
    a: ['Nach Norden', 'Nach Süden', 'Nach Osten', 'Nach Westen'],
    fact: 'Der Nil fließt nach Norden, vom Hochland Ostafrikas bis ins Mittelmeer.',
  },
  himalayas_formed: {
    q: 'Der Himalaya entstand, als welche Landmasse gegen Asien drückte?',
    a: ['Indien', 'Australien', 'Arabien', 'Afrika'],
    fact: 'Indien begann vor etwa 50 Millionen Jahren, gegen Asien zu drücken. Es bewegt sich immer noch, und der Himalaya wächst weiter.',
  },
  fresh_water: {
    q: 'Wie viel des Wassers auf der Erde ist Süßwasser?',
    a: ['Etwa 3 Prozent', 'Etwa 10 Prozent', 'Etwa 25 Prozent', 'Etwa 50 Prozent'],
    fact: 'Nur etwa 3 Prozent des Wassers auf der Erde sind Süßwasser, und das meiste davon ist zu Eis gefroren.',
  },
  most_forest: {
    q: 'Welches Land hat den meisten Wald?',
    fact: 'Russland hat etwa ein Fünftel des gesamten Waldes der Welt, mehr als Brasilien und Kanada.',
  },
  gobi: {
    q: 'Die Wüste Gobi erstreckt sich über China und welches andere Land?',
    fact: 'Die Gobi bedeckt den Süden der Mongolei und den Norden Chinas. Im Winter kann die Temperatur dort auf minus 40 Grad Celsius fallen.',
  },
  tsunami_word: {
    q: 'Aus welcher Sprache kommt das Wort Tsunami?',
    a: ['Japanisch', 'Hawaiisch', 'Malaiisch', 'Thailändisch'],
    fact: 'Tsunami ist Japanisch für «Hafenwelle».',
  },
  mediterranean_meaning: {
    q: 'Was bedeutet «mediterran», das Wort im lateinischen Namen des Mittelmeers?',
    a: ['Mitte des Landes', 'Warmes Wasser', 'Großes Meer', 'Blaues Meer'],
    fact: 'Mediterran kommt vom lateinischen Ausdruck für «inmitten des Landes». Das Meer liegt zwischen Europa, Afrika und Asien.',
  },
  greenland_ice: {
    q: 'Wie viel von Grönland ist von Eis bedeckt?',
    a: ['Etwa 80 Prozent', 'Etwa 20 Prozent', 'Etwa 50 Prozent', 'Ganz Grönland'],
    fact: 'Etwa 80 Prozent Grönlands liegen unter Eis. Island, dessen Name Eisland bedeutet, ist nur zu etwa 10 Prozent vereist.',
  },
  fake_sea: {
    q: 'Welches dieser Meere gibt es nicht?',
    a: ['Lila Meer', 'Schwarzes Meer', 'Rotes Meer', 'Gelbes Meer'],
    fact: 'Das Schwarze, das Rote, das Gelbe und das Weiße Meer gibt es alle. Ein Lila Meer gibt es nicht.',
  },
  geyser_word: {
    q: 'Das Wort Geysir stammt von einer heißen Quelle in welchem Land?',
    fact: 'Geysir ist eine heiße Quelle in Island. Alle anderen Geysire der Welt sind nach ihr benannt.',
  },
  mosquito_free: {
    q: 'Welches Land hatte bis 2025 überhaupt keine Stechmücken?',
    fact: 'Island war frei von Stechmücken, bis dort 2025 einige gefunden wurden. Heute ist die Antarktis der einzige Ort ohne sie.',
  },
  galapagos_penguin: {
    q: 'Welcher ist der einzige Pinguin, der nördlich des Äquators lebt?',
    a: ['Galapagospinguin', 'Kaiserpinguin', 'Königspinguin', 'Zwergpinguin'],
    fact: 'Einige Galapagospinguine leben knapp nördlich des Äquators, auf der Insel Isabela. Kalte Meeresströmungen halten das Wasser kühl genug.',
  },
  wild_camels: {
    q: 'Welches Land hat die größte Herde wilder Kamele der Welt?',
    fact: 'Kamele wurden im 19. Jahrhundert nach Australien gebracht und leben heute wild im Outback. Australien exportiert sogar Kamele in den Nahen Osten.',
  },
  iceland_plates: {
    q: 'Island liegt an der Grenze zwischen welchen zwei tektonischen Platten?',
    a: ['Nordamerikanische und Eurasische', 'Afrikanische und Eurasische', 'Pazifische und Nordamerikanische', 'Eurasische und Arabische'],
    fact: 'In Island kann man zwischen der Nordamerikanischen und der Eurasischen Platte hindurchgehen. Sie entfernen sich um etwa 2 Zentimeter im Jahr voneinander.',
  },
  everest_growth: {
    q: 'Wie viel wächst der Mount Everest jedes Jahr?',
    a: ['Etwa 4 Millimeter', 'Etwa 4 Zentimeter', 'Etwa 40 Zentimeter', 'Er schrumpft'],
    fact: 'Der Everest wächst um etwa 4 Millimeter im Jahr, weil Indien weiter gegen Asien drückt.',
  },
  sahara_sand: {
    q: 'Wie viel der Sahara ist von Sanddünen bedeckt?',
    a: ['Etwa 25 Prozent', 'Etwa 50 Prozent', 'Etwa 75 Prozent', 'Fast die ganze'],
    fact: 'Sanddünen bedecken nur etwa ein Viertel der Sahara. Der Großteil ist Fels und Geröll.',
  },
  antarctica_ice_water: {
    q: 'Wie viel des Süßwassers der Welt ist in der Antarktis gefroren?',
    a: ['Etwa 70 Prozent', 'Etwa 10 Prozent', 'Etwa 30 Prozent', 'Etwa 50 Prozent'],
    fact: 'Der antarktische Eisschild enthält etwa 70 Prozent des Süßwassers der Welt. Stellenweise ist das Eis mehr als 4 Kilometer dick.',
  },
  kalahari: {
    q: 'In welchem Land liegt der größte Teil der Kalahari?',
    fact: 'Die Kalahari bedeckt etwa 70 Prozent Botswanas und reicht bis nach Namibia und Südafrika.',
  },
  amazon_bridges: {
    q: 'Wie viele Brücken überqueren den Hauptstrom des Amazonas?',
    a: ['Keine', 'Drei', 'Zwölf', 'Mehr als fünfzig'],
    fact: 'Keine Brücke überquert den Hauptstrom des Amazonas. Er fließt meist durch Regenwald mit wenigen Straßen, und man setzt mit dem Boot über.',
  },
  congo_equator: {
    q: 'Welcher große Fluss überquert den Äquator zweimal?',
    a: ['Der Kongo', 'Der Nil', 'Der Amazonas', 'Der Niger'],
    fact: 'Der Kongo fließt in einem großen Bogen und überquert den Äquator zweimal. Er ist außerdem der tiefste Fluss der Welt.',
  },
  victoria_falls: {
    q: 'Die Victoriafälle liegen an der Grenze zwischen Sambia und welchem Land?',
    fact: 'Die Victoriafälle liegen zwischen Sambia und Simbabwe. Ihr einheimischer Name, Mosi-oa-Tunya, bedeutet «donnernder Rauch».',
  },
  sargasso: {
    q: 'Welches Meer hat keine Küste?',
    a: ['Die Sargassosee', 'Die Korallensee', 'Das Arabische Meer', 'Das Kaspische Meer'],
    fact: 'Die Sargassosee liegt mitten im Atlantik. Ihre Grenzen sind Meeresströmungen, kein Land.',
  },
  okavango: {
    q: 'Der Okavango erreicht nie das Meer. Wo endet er?',
    a: ['In einer Wüste', 'Im Victoriasee', 'In einer unterirdischen Höhle', 'Im Nil'],
    fact: 'Der Okavango breitet sich in Botswana zu einem riesigen Binnendelta aus und versickert in der Kalahari.',
  },
  socotra: {
    q: 'Zu welchem Land gehört die Insel Sokotra, bekannt für ihre Drachenblutbäume?',
    fact: 'Sokotra gehört zum Jemen. Etwa ein Drittel seiner Pflanzen wächst nirgendwo sonst, darunter ein Baum mit dunkelrotem Harz.',
  },
  door_to_hell: {
    q: 'Ein Gaskrater, der seit den 1970er-Jahren brennt, das sogenannte Tor zur Hölle, liegt in welchem Land?',
    fact: 'Der Gaskrater von Darvaza in Turkmenistan ist etwa 70 Meter breit. Er brennt seit 1971.',
  },

  // ─── geography ───
  istanbul_two_continents: {
    q: 'Welche Stadt liegt auf zwei Kontinenten?',
    a: ['Istanbul', 'Kairo', 'Moskau', 'Athen'],
    fact: 'Istanbul liegt auf beiden Seiten des Bosporus, ein Teil der Stadt in Europa und ein Teil in Asien.',
  },
  australia_continent: {
    q: 'Welches Land ist zugleich ein Kontinent?',
    fact: 'Australien ist das einzige Land, das einen ganzen Kontinent einnimmt.',
  },
  italy_boot: {
    q: 'Welches Land hat die Form eines Stiefels?',
    fact: 'Italien hat die Form eines Stiefels mit hohem Absatz. Die Insel Sizilien liegt direkt vor der Stiefelspitze.',
  },
  antarctica_no_countries: {
    q: 'Welcher Kontinent hat keine Länder?',
    a: ['Antarktika', 'Australien', 'Europa', 'Südamerika'],
    fact: 'Antarktika hat keine Länder und keine dauerhaften Bewohner. Ein Vertrag von 1959 sichert ihn für Frieden und Wissenschaft.',
  },
  panama_canal: {
    q: 'Welche zwei Ozeane verbindet der Panamakanal?',
    a: ['Atlantik und Pazifik', 'Atlantik und Indischer Ozean', 'Pazifik und Indischer Ozean', 'Arktischer Ozean und Atlantik'],
    fact: 'Der Panamakanal erspart Schiffen eine Fahrt von etwa 13.000 Kilometern um Südamerika herum.',
  },
  australia_capital: {
    q: 'Was ist die Hauptstadt Australiens?',
    a: ['Canberra', 'Sydney', 'Melbourne', 'Perth'],
    fact: 'Canberra wurde als neue Hauptstadt gebaut, weil sich Sydney und Melbourne nicht einigen konnten, welche von beiden es sein sollte.',
  },
  canada_capital: {
    q: 'Was ist die Hauptstadt Kanadas?',
    a: ['Ottawa', 'Toronto', 'Vancouver', 'Montreal'],
    fact: 'Königin Victoria wählte Ottawa 1857 zur Hauptstadt. Toronto ist die größte Stadt.',
  },
  rome_country_inside: {
    q: 'In welcher Stadt liegt ein ganzes Land?',
    a: ['Rom', 'Paris', 'Madrid', 'Wien'],
    fact: 'Die Vatikanstadt ist ein Land, das vollständig in der Stadt Rom liegt.',
  },
  venice_islands: {
    q: 'Welche Stadt ist auf mehr als 100 kleinen Inseln gebaut?',
    a: ['Venedig', 'Amsterdam', 'Lissabon', 'Dubrovnik'],
    fact: 'Venedig steht auf 118 kleinen Inseln, die durch etwa 400 Brücken verbunden sind. Es gibt dort keine Straßen für Autos.',
  },
  haiti_island: {
    q: 'Mit welchem Land teilt sich Haiti eine Insel?',
    fact: 'Haiti und die Dominikanische Republik teilen sich die Insel Hispaniola.',
  },
  niagara: {
    q: 'Die Niagarafälle liegen an der Grenze zwischen welchen zwei Ländern?',
    a: ['Kanada und den Vereinigten Staaten', 'Brasilien und Argentinien', 'Sambia und Simbabwe', 'Norwegen und Schweden'],
    fact: 'Die Niagarafälle sind drei Wasserfälle an der Grenze zwischen Kanada und den Vereinigten Staaten. Der größte, die Horseshoe Falls, liegt überwiegend in Kanada.',
  },
  machu_picchu: {
    q: 'In welchem Land liegt Machu Picchu?',
    fact: 'Machu Picchu wurde im 15. Jahrhundert von den Inka erbaut, hoch in den Anden Perus. Die Außenwelt erfuhr 1911 davon.',
  },
  taj_mahal: {
    q: 'In welchem Land steht der Taj Mahal?',
    fact: 'Der Taj Mahal in Agra, Indien, wurde von Kaiser Shah Jahan als Grabmal für seine Frau erbaut. Der Bau dauerte etwa 20 Jahre.',
  },
  dubai: {
    q: 'In welchem Land liegt die Stadt Dubai?',
    fact: 'Dubai ist die größte Stadt der Vereinigten Arabischen Emirate. Die Hauptstadt ist Abu Dhabi.',
  },
  egypt_continent: {
    q: 'Auf welchem Kontinent liegt der größte Teil Ägyptens?',
    a: ['Afrika', 'Asien', 'Europa', 'Südamerika'],
    fact: 'Ägypten liegt in der Nordostecke Afrikas. Ein kleiner Teil, die Sinai-Halbinsel, liegt in Asien.',
  },
  emerald_isle: {
    q: 'Welches Land ist als Grüne Insel bekannt?',
    fact: 'Irland wird wegen seiner grünen Landschaft die Grüne Insel genannt, eine Folge von mildem Wetter und viel Regen.',
  },
  uk_countries: {
    q: 'Aus wie vielen Landesteilen besteht das Vereinigte Königreich?',
    a: ['Vier', 'Zwei', 'Drei', 'Fünf'],
    fact: 'Das Vereinigte Königreich besteht aus England, Schottland, Wales und Nordirland.',
  },
  bali: {
    q: 'Zu welchem Land gehört die Insel Bali?',
    fact: 'Bali ist eine der mehr als 17.000 Inseln Indonesiens.',
  },
  gibraltar_strait: {
    q: 'Welche zwei Kontinente liegen an der Straße von Gibraltar nur 14 km auseinander?',
    a: ['Europa und Afrika', 'Europa und Asien', 'Asien und Afrika', 'Nord- und Südamerika'],
    fact: 'An der Straße von Gibraltar liegen Spanien und Marokko 14 Kilometer auseinander. An klaren Tagen sieht man das eine vom anderen aus.',
  },
  no_letter: {
    q: 'Kein Land hat einen englischen Namen, der mit welchem dieser Buchstaben beginnt?',
    a: ['X', 'Q', 'Y', 'O'],
    fact: 'Auf Englisch beginnt kein Land mit X oder W. Qatar (Katar), Yemen (Jemen) und Oman haben jeweils einen Buchstaben für sich allein.',
  },
  christ_redeemer: {
    q: 'Über welcher Stadt wacht die Christusstatue Cristo Redentor?',
    a: ['Rio de Janeiro', 'Lissabon', 'Buenos Aires', 'Mexiko-Stadt'],
    fact: 'Der Cristo Redentor ist 30 Meter hoch und steht auf einem Berg über Rio de Janeiro. Er wurde 1931 fertiggestellt.',
  },
  turkey_capital: {
    q: 'Was ist die Hauptstadt der Türkei?',
    a: ['Ankara', 'Istanbul', 'Izmir', 'Antalya'],
    fact: 'Ankara wurde 1923 Hauptstadt der Türkei. Istanbul ist viel größer, aber nicht die Hauptstadt.',
  },
  brazil_capital: {
    q: 'Was ist die Hauptstadt Brasiliens?',
    a: ['Brasília', 'Rio de Janeiro', 'São Paulo', 'Salvador'],
    fact: 'Brasília wurde in den 1950er-Jahren aus dem Nichts gebaut und 1960 Hauptstadt. Von oben hat es die Form eines Flugzeugs.',
  },
  south_africa_capitals: {
    q: 'Wie viele Hauptstädte hat Südafrika?',
    a: ['Drei', 'Eine', 'Zwei', 'Vier'],
    fact: 'Südafrika hat drei Hauptstädte: Pretoria für die Regierung, Kapstadt für das Parlament und Bloemfontein für die Gerichte.',
  },
  europe_and_asia: {
    q: 'Welches dieser Länder liegt sowohl in Europa als auch in Asien?',
    fact: 'Der größte Teil der Türkei liegt in Asien. Ein kleiner Teil, darunter die Hälfte Istanbuls, liegt in Europa.',
  },
  egypt_asia: {
    q: 'Welches afrikanische Land hat auch Land in Asien?',
    fact: 'Die Sinai-Halbinsel Ägyptens liegt östlich des Suezkanals, in Asien.',
  },
  named_after_equator: {
    q: 'Welches Land ist nach dem Äquator benannt?',
    fact: 'Ecuador ist Spanisch für Äquator. Die Linie verläuft knapp nördlich der Hauptstadt Quito.',
  },
  prime_meridian: {
    q: 'Durch welche Stadt verläuft der Nullmeridian, null Grad Länge?',
    a: ['London', 'Paris', 'Lissabon', 'Madrid'],
    fact: 'Der Nullmeridian verläuft durch das Royal Observatory in Greenwich, London. Nach ihm richten sich die Uhren auf der ganzen Welt.',
  },
  lesotho_surrounded: {
    q: 'Welches Land ist vollständig von Südafrika umgeben?',
    fact: 'Lesotho liegt vollständig in Südafrika. Nur zwei andere Länder liegen ganz in einem einzigen Nachbarland: San Marino und die Vatikanstadt.',
  },
  south_america_landlocked: {
    q: 'Wie viele Länder in Südamerika haben keine Küste?',
    a: ['Zwei', 'Keines', 'Eines', 'Vier'],
    fact: 'Bolivien und Paraguay sind die einzigen Binnenländer Amerikas.',
  },
  bering_strait: {
    q: 'Wie weit liegen Russland und die Vereinigten Staaten an ihrer engsten Stelle auseinander?',
    a: ['Etwa 4 km', 'Etwa 80 km', 'Etwa 400 km', 'Etwa 1.500 km'],
    fact: 'Zwei Inseln in der Beringstraße, eine russische und eine amerikanische, liegen weniger als 4 Kilometer auseinander. Auf der Uhr trennen sie 21 Stunden.',
  },
  suez_canal: {
    q: 'Welche zwei Meere verbindet der Suezkanal?',
    a: ['Das Mittelmeer und das Rote Meer', 'Das Schwarze und das Kaspische Meer', 'Das Rote Meer und den Persischen Golf', 'Den Atlantik und das Mittelmeer'],
    fact: 'Der Suezkanal in Ägypten verbindet das Mittelmeer mit dem Roten Meer, sodass Schiffe zwischen Europa und Asien nicht um Afrika herumfahren müssen.',
  },
  switzerland_capital: {
    q: 'In welcher Stadt sitzt die Schweizer Regierung?',
    a: ['Bern', 'Zürich', 'Genf', 'Basel'],
    fact: 'Die Schweizer Regierung sitzt in Bern. Zürich ist die größte Stadt.',
  },
  nz_capital: {
    q: 'Was ist die Hauptstadt Neuseelands?',
    a: ['Wellington', 'Auckland', 'Christchurch', 'Queenstown'],
    fact: 'Wellington ist die südlichste Hauptstadt eines Landes auf der Welt.',
  },
  northernmost_capital: {
    q: 'Welches ist die nördlichste Hauptstadt eines Landes?',
    a: ['Reykjavík', 'Oslo', 'Helsinki', 'Moskau'],
    fact: 'Reykjavík, die Hauptstadt Islands, liegt auf etwa 64 Grad nördlicher Breite. Im Winter dauern die Tage dort etwa vier Stunden.',
  },
  stan_meaning: {
    q: 'Was bedeutet die Endung «-stan» in Namen wie Kasachstan?',
    a: ['Land der', 'Volk der', 'Berg', 'Osten'],
    fact: 'Die Endung «-stan» ist Persisch für «Land der». Kasachstan ist das Land der Kasachen.',
  },
  netherlands_sea_level: {
    q: 'Wie viel der Niederlande liegt unter dem Meeresspiegel?',
    a: ['Etwa ein Viertel', 'Etwa ein Zehntel', 'Etwa die Hälfte', 'Etwa drei Viertel'],
    fact: 'Etwa ein Viertel der Niederlande liegt unter dem Meeresspiegel. Deiche, Dünen und Pumpen halten das Wasser fern.',
  },
  easter_island: {
    q: 'Zu welchem Land gehört die Osterinsel mit ihren riesigen Steinköpfen?',
    fact: 'Die Osterinsel gehört zum etwa 3.500 Kilometer entfernten Chile. Auf ihr stehen fast 1.000 Steinfiguren, die Moai.',
  },
  galapagos: {
    q: 'Zu welchem Land gehören die Galapagosinseln?',
    fact: 'Die Galapagosinseln liegen etwa 1.000 Kilometer vor der Küste Ecuadors. Ihre Tierwelt prägte die Evolutionstheorie von Charles Darwin.',
  },
  greenland_denmark: {
    q: 'Zu welchem Königreich gehört Grönland?',
    fact: 'Grönland regiert sich selbst, gehört aber zum Königreich Dänemark. Es ist etwa 50-mal so groß wie Dänemark.',
  },
  canary_islands: {
    q: 'Zu welchem Land gehören die Kanarischen Inseln?',
    fact: 'Die Kanarischen Inseln gehören zu Spanien, liegen aber vor der Küste Marokkos. Benannt sind sie nach Hunden, nicht nach Vögeln.',
  },
  petra: {
    q: 'In welchem Land liegt Petra, eine in rosafarbenen Fels gehauene Stadt?',
    fact: 'Petra in Jordanien wurde vor mehr als 2.000 Jahren aus Sandstein gehauen. Sie war die Hauptstadt der Nabatäer, eines Händlervolks.',
  },
  chichen_itza: {
    q: 'In welchem Land liegt die Maya-Pyramide von Chichén Itzá?',
    fact: 'Chichén Itzá liegt auf der Halbinsel Yucatán in Mexiko. An jeder Tagundnachtgleiche bilden Schatten auf der Hauptpyramide die Form einer Schlange.',
  },
  transylvania: {
    q: 'Siebenbürgen ist eine Region welches Landes?',
    fact: 'Siebenbürgen, auch Transsilvanien genannt, liegt in Zentralrumänien. Die Dracula-Geschichte wurde von Vlad dem Pfähler inspiriert, einem Fürsten des 15. Jahrhunderts.',
  },
  serengeti: {
    q: 'In welchem Land liegt der größte Teil der Serengeti?',
    fact: 'Jedes Jahr ziehen mehr als eine Million Gnus auf der Suche nach frischem Gras durch die Serengeti in Tansania.',
  },
  ha_long_bay: {
    q: 'In welchem Land liegt die Halong-Bucht mit ihren Tausenden Kalksteininseln?',
    fact: 'Die Halong-Bucht in Vietnam hat etwa 1.600 Inseln. Der Name bedeutet «herabsteigender Drache».',
  },
  patagonia: {
    q: 'Welche zwei Länder teilen sich Patagonien?',
    a: ['Argentinien und Chile', 'Peru und Bolivien', 'Brasilien und Uruguay', 'Kolumbien und Venezuela'],
    fact: 'Patagonien umfasst die Südspitze Südamerikas, in Argentinien und Chile. Nur wenige Menschen leben dort.',
  },
  lake_titicaca: {
    q: 'Den Titicacasee teilt sich Peru mit welchem anderen Land?',
    fact: 'Der Titicacasee liegt 3.800 Meter hoch in den Anden, zwischen Peru und Bolivien. Er ist der höchste See, auf dem große Schiffe fahren können.',
  },
  matterhorn: {
    q: 'Das Matterhorn liegt an der Grenze zwischen der Schweiz und welchem Land?',
    fact: 'Das Matterhorn steht an der Grenze zwischen der Schweiz und Italien. Seine Form soll die Toblerone inspiriert haben.',
  },
  thousand_lakes: {
    q: 'Welches Land wird Land der tausend Seen genannt?',
    fact: 'Finnland hat etwa 188.000 Seen, weit mehr als tausend.',
  },
  fire_and_ice: {
    q: 'Welches Land ist als Land aus Feuer und Eis bekannt?',
    fact: 'Island hat sowohl Gletscher als auch aktive Vulkane. Etwa ein Zehntel des Landes ist von Eis bedeckt.',
  },
  casablanca: {
    q: 'In welchem Land liegt die Stadt Casablanca?',
    fact: 'Casablanca ist die größte Stadt Marokkos. Die Hauptstadt ist Rabat.',
  },
  cliffs_of_moher: {
    q: 'In welchem Land liegen die Cliffs of Moher?',
    fact: 'Die Cliffs of Moher erstrecken sich über etwa 14 Kilometer an der Westküste Irlands und ragen mehr als 200 Meter über den Atlantik.',
  },
  drives_on_left: {
    q: 'In welchem dieser Länder fährt man links?',
    fact: 'Etwa ein Drittel der Menschen auf der Welt fährt links, unter anderem in Japan, Indien, dem Vereinigten Königreich und Australien.',
  },
  eternal_city: {
    q: 'Welche Stadt wird die Ewige Stadt genannt?',
    a: ['Rom', 'Athen', 'Jerusalem', 'Kairo'],
    fact: 'Rom wird seit der Antike die Ewige Stadt genannt. Der Überlieferung nach wurde es 753 v. Chr. gegründet.',
  },
  brazil_no_border: {
    q: 'Brasilien grenzt an jedes Land Südamerikas außer welchen zwei?',
    a: ['Chile und Ecuador', 'Peru und Chile', 'Ecuador und Bolivien', 'Chile und Uruguay'],
    fact: 'Brasilien grenzt an zehn der zwölf anderen Länder und Gebiete Südamerikas. Nur Chile und Ecuador haben keine gemeinsame Grenze mit ihm.',
  },
  equator_count: {
    q: 'Durch wie viele Länder verläuft der Äquator?',
    a: ['13', '7', '9', '21'],
    fact: 'Der Äquator verläuft durch das Land oder die Gewässer von 13 Ländern, von Ecuador bis Kiribati.',
  },
  equator_and_capricorn: {
    q: 'Welches ist das einzige Land, das sowohl vom Äquator als auch vom Wendekreis des Steinbocks durchquert wird?',
    fact: 'Der Äquator durchquert den Norden Brasiliens, und der Wendekreis des Steinbocks verläuft im Süden durch São Paulo.',
  },
  first_new_day: {
    q: 'Welches Land erlebt jeden neuen Tag als erstes?',
    fact: 'Die Line Islands von Kiribati sind der Greenwich-Zeit 14 Stunden voraus, die früheste Uhrzeit der Welt.',
  },
  three_enclaves: {
    q: 'Drei Länder liegen vollständig in einem anderen Land. Lesotho, die Vatikanstadt und welches noch?',
    fact: 'San Marino ist auf allen Seiten von Italien umgeben. Die Vatikanstadt ebenso.',
  },
  borneo_three: {
    q: 'Welche Insel teilen sich drei Länder?',
    a: ['Borneo', 'Neuguinea', 'Hispaniola', 'Irland'],
    fact: 'Borneo ist zwischen Indonesien, Malaysia und Brunei aufgeteilt. Es ist die drittgrößte Insel der Welt.',
  },
  myanmar_capital: {
    q: 'Was ist die Hauptstadt von Myanmar?',
    a: ['Naypyidaw', 'Yangon', 'Mandalay', 'Bago'],
    fact: 'Myanmar verlegte seine Hauptstadt 2005 von Yangon in die neu gebaute Stadt Naypyidaw.',
  },
  nigeria_capital: {
    q: 'Was ist die Hauptstadt Nigerias?',
    a: ['Abuja', 'Lagos', 'Kano', 'Ibadan'],
    fact: 'Abuja löste Lagos 1991 als Hauptstadt Nigerias ab. Es wurde in der Mitte des Landes gebaut.',
  },
  kazakhstan_capital: {
    q: 'Was ist die Hauptstadt Kasachstans?',
    a: ['Astana', 'Almaty', 'Taschkent', 'Bischkek'],
    fact: 'Astana hat seinen Namen mehrmals geändert. Von 2019 bis 2022 hieß es Nur-Sultan.',
  },
  river_capitals: {
    q: 'Welche zwei Hauptstädte liegen sich an einem Fluss gegenüber?',
    a: ['Kinshasa und Brazzaville', 'Wien und Budapest', 'Buenos Aires und Santiago', 'Helsinki und Stockholm'],
    fact: 'Kinshasa und Brazzaville liegen an gegenüberliegenden Ufern des Kongo, nur wenige Kilometer voneinander entfernt.',
  },
  monrovia_president: {
    q: 'Die Hauptstadt welches Landes ist nach einem Präsidenten der Vereinigten Staaten benannt?',
    fact: 'Monrovia, die Hauptstadt Liberias, ist nach James Monroe benannt, dem fünften Präsidenten der Vereinigten Staaten.',
  },
  spanish_in_africa: {
    q: 'Welches ist das einzige afrikanische Land mit Spanisch als Amtssprache?',
    fact: 'Äquatorialguinea war bis 1968 eine spanische Kolonie. Spanisch ist bis heute seine wichtigste Amtssprache.',
  },
  dutch_south_america: {
    q: 'Welches Land in Südamerika hat Niederländisch als Amtssprache?',
    fact: 'Suriname war bis 1975 eine niederländische Kolonie. Es ist das kleinste Land Südamerikas.',
  },
  english_central_america: {
    q: 'Welches ist das einzige Land in Mittelamerika mit Englisch als Amtssprache?',
    fact: 'Belize war bis 1973 eine britische Kolonie namens Britisch-Honduras. 1981 wurde es unabhängig.',
  },
  zanzibar: {
    q: 'Zu welchem Land gehört die Insel Sansibar?',
    fact: 'Der Name Tansania verbindet die beiden Gebiete, die es 1964 bildeten: Tanganjika und Sansibar.',
  },
  timbuktu: {
    q: 'In welchem Land liegt die Stadt Timbuktu?',
    fact: 'Timbuktu in Mali war im 14. Jahrhundert ein reiches Zentrum des Handels und der Gelehrsamkeit. Seine Bibliotheken bewahren noch Tausende alter Handschriften.',
  },
  cappadocia: {
    q: 'In welchem Land liegt Kappadokien, bekannt für Felstürme und Heißluftballons?',
    fact: 'In Kappadokien, in der Mitte der Türkei, hauten Menschen Wohnungen, Kirchen und ganze unterirdische Städte in den weichen Fels.',
  },
  borobudur: {
    q: 'In welchem Land steht Borobudur, der größte buddhistische Tempel der Welt?',
    fact: 'Borobudur wurde vor etwa 1.200 Jahren auf der Insel Java in Indonesien erbaut. Jahrhundertelang lag er unter Vulkanasche und Dschungel verborgen.',
  },
  iguazu: {
    q: 'Die Iguazú-Wasserfälle liegen an der Grenze zwischen Brasilien und welchem Land?',
    fact: 'Die Iguazú-Wasserfälle sind eine Kette von etwa 275 Wasserfällen an der Grenze zwischen Brasilien und Argentinien.',
  },
  long_white_cloud: {
    q: 'Welches Land ist als Land der langen weißen Wolke bekannt?',
    fact: 'Aotearoa, der Māori-Name für Neuseeland, wird meist mit «Land der langen weißen Wolke» übersetzt.',
  },
  plitvice: {
    q: 'In welchem Land liegen die Plitvicer Seen, eine Kette von 16 Seen, die durch Wasserfälle verbunden sind?',
    fact: 'Die Plitvicer Seen in Kroatien liegen stufenweise hintereinander in einem Tal. Die Farbe des Wassers ändert sich mit dem Licht.',
  },
  no_capital: {
    q: 'Welches Land hat keine offizielle Hauptstadt?',
    fact: 'Nauru ist so klein, dass es nie eine Hauptstadt bestimmt hat. Die Regierungsbüros liegen im Distrikt Yaren.',
  },
  pacific_sunrise: {
    q: 'In welchem Land kann man die Sonne über dem Pazifik aufgehen und über dem Atlantik untergehen sehen?',
    fact: 'Panama ist S-förmig gebogen, daher liegt an manchen Stellen der Pazifik im Osten und die Atlantikseite im Westen.',
  },
  nepal_time: {
    q: 'Welches Land stellt seine Uhren 5 Stunden und 45 Minuten vor Greenwich?',
    fact: 'Nepal ist einer der ganz wenigen Orte mit einer Zeitverschiebung von 45 Minuten. Es ist Indien 15 Minuten voraus.',
  },
  samoa_date_line: {
    q: 'Welches Land übersprang den 30. Dezember 2011, indem es die Datumsgrenze wechselte?',
    fact: 'Samoa sprang vom 29. auf den 31. Dezember 2011, damit seine Arbeitswoche zu Australien und Neuseeland passt.',
  },
  sweden_switch: {
    q: 'Welches Land wechselte 1967 über Nacht vom Links- zum Rechtsverkehr?',
    fact: 'Schweden wechselte am 3. September 1967 um 5 Uhr morgens die Straßenseite, an einem Tag, der als Dagen H bekannt ist.',
  },
  pearl_of_africa: {
    q: 'Welches Land wird die Perle Afrikas genannt?',
    fact: 'Winston Churchill nannte Uganda nach einem Besuch 1907 die Perle Afrikas.',
  },
  lalibela: {
    q: 'In der Stadt Lalibela stehen elf Kirchen, die von oben in massiven Fels gehauen wurden. Welches Land?',
    fact: 'Die Kirchen von Lalibela in Äthiopien wurden vor etwa 800 Jahren aus dem Boden gehauen. Sie werden noch heute genutzt.',
  },
  pink_lake: {
    q: 'In welchem Land liegt der Lac Rose, ein See, der sich rosa färbt?',
    fact: 'Der Lac Rose in Senegal färbt sich in der Trockenzeit rosa. Die Farbe stammt von salzliebenden Algen.',
  },

  // ─── history ───
  statue_of_liberty: {
    q: 'Welches Land schenkte den Vereinigten Staaten die Freiheitsstatue?',
    fact: 'Die Freiheitsstatue war ein Geschenk Frankreichs. Sie überquerte den Atlantik in 350 Teilen und wurde 1886 in New York enthüllt.',
  },
  constantinople: {
    q: 'Welche Stadt hieß früher Konstantinopel?',
    a: ['Istanbul', 'Athen', 'Kairo', 'Bagdad'],
    fact: 'Konstantinopel war die Hauptstadt des Byzantinischen und des Osmanischen Reichs. Seit 1930 heißt sie offiziell Istanbul.',
  },
  persia: {
    q: 'Welches Land hieß früher Persien?',
    fact: 'Persien bat die Welt 1935, es Iran zu nennen. So hatten die Menschen dort ihr Land schon immer genannt.',
  },
  pompeii: {
    q: 'Welche römische Stadt wurde im Jahr 79 vom Vesuv verschüttet?',
    a: ['Pompeji', 'Athen', 'Karthago', 'Troja'],
    fact: 'Die Asche des Vesuvs begrub Pompeji an einem einzigen Tag. Die Stadt lag fast 1.700 Jahre verborgen.',
  },
  machu_picchu_builders: {
    q: 'Welches Volk erbaute Machu Picchu?',
    a: ['Die Inka', 'Die Azteken', 'Die Maya', 'Die Römer'],
    fact: 'Die Inka erbauten Machu Picchu um 1450 und verließen es etwa ein Jahrhundert später. Die Spanier fanden es nie.',
  },
  named_after_columbus: {
    q: 'Welches Land ist nach Christoph Kolumbus benannt?',
    fact: 'Kolumbien ist nach Kolumbus benannt, der nie einen Fuß auf sein Gebiet setzte.',
  },
  burma: {
    q: 'Welches Land hieß früher Birma?',
    fact: 'Birma wurde 1989 in Myanmar umbenannt. Beide Namen stammen vom selben Wort der birmanischen Sprache.',
  },
  first_olympics: {
    q: 'Welches Land richtete 1896 die ersten Olympischen Spiele der Neuzeit aus?',
    fact: 'Die ersten Olympischen Spiele der Neuzeit fanden 1896 in Athen statt, mit 14 teilnehmenden Ländern.',
  },
  rising_sun: {
    q: 'Welches Land wird Land der aufgehenden Sonne genannt?',
    fact: 'Der japanische Name für Japan, Nihon, bedeutet «Ursprung der Sonne».',
  },
  great_wall_purpose: {
    q: 'Warum wurde die Chinesische Mauer gebaut?',
    a: ['Zum Schutz vor Angreifern aus dem Norden', 'Gegen Überschwemmungen', 'Um eine Handelsroute zu markieren', 'Um die Wüste aufzuhalten'],
    fact: 'Die Chinesische Mauer wurde über etwa 2.000 Jahre hinweg gebaut, zum Schutz vor Überfällen aus dem Norden. Vom Mond aus ist sie nicht zu sehen.',
  },
  named_after_silver: {
    q: 'Welches Land ist nach Silber benannt?',
    fact: 'Argentinien kommt von «argentum», dem lateinischen Wort für Silber. Frühe Entdecker glaubten, die Gegend sei voll davon.',
  },
  named_after_bolivar: {
    q: 'Welches Land ist nach dem Unabhängigkeitskämpfer Simón Bolívar benannt?',
    fact: 'Bolivien nahm 1825 den Namen von Simón Bolívar an. Er half, sechs Länder von der spanischen Herrschaft zu befreien.',
  },
  ceylon: {
    q: 'Welches Land hieß früher Ceylon?',
    fact: 'Ceylon wurde 1972 zu Sri Lanka. Der alte Name lebt im Ceylon-Tee weiter.',
  },
  siam: {
    q: 'Welches Land hieß früher Siam?',
    fact: 'Siam änderte seinen Namen 1939 in Thailand. Der Name bedeutet «Land der Freien».',
  },
  never_colonised_thailand: {
    q: 'Welches Land in Südostasien wurde nie von einer europäischen Macht kolonisiert?',
    fact: 'Thailand blieb unabhängig, während Großbritannien und Frankreich die Gebiete auf beiden Seiten übernahmen.',
  },
  alaska_sale: {
    q: 'Welches Land verkaufte Alaska an die Vereinigten Staaten?',
    fact: 'Russland verkaufte Alaska 1867 für 7,2 Millionen Dollar, etwa zwei Cent pro Acre.',
  },
  berlin_wall: {
    q: 'In welchem Jahr fiel die Berliner Mauer?',
    a: ['1989', '1979', '1985', '1991'],
    fact: 'Die Berliner Mauer teilte die Stadt 28 Jahre lang. Sie öffnete sich am 9. November 1989.',
  },
  czechoslovakia: {
    q: '1993 teilte sich die Tschechoslowakei in Tschechien und welches andere Land?',
    fact: 'Die Tschechoslowakei teilte sich am 1. Januar 1993 friedlich in Tschechien und die Slowakei.',
  },
  new_amsterdam: {
    q: 'New York hieß einst Neu-Amsterdam. Welches Land gründete es?',
    fact: 'Die Niederländer gründeten Neu-Amsterdam in den 1620er-Jahren. Die Engländer nahmen es 1664 ein und nannten es New York.',
  },
  saigon: {
    q: 'Welche Stadt hieß früher Saigon?',
    a: ['Ho-Chi-Minh-Stadt', 'Hanoi', 'Bangkok', 'Phnom Penh'],
    fact: 'Saigon wurde 1976 in Ho-Chi-Minh-Stadt umbenannt. Viele Menschen dort nennen es immer noch Saigon.',
  },
  vikings_america: {
    q: 'Welche Europäer erreichten Nordamerika etwa 500 Jahre vor Kolumbus?',
    a: ['Die Wikinger', 'Die Römer', 'Die Portugiesen', 'Die Griechen'],
    fact: 'Wikinger errichteten um das Jahr 1000 eine Siedlung auf Neufundland in Kanada.',
  },
  paper_money: {
    q: 'Welches Land nutzte als erstes Papiergeld?',
    fact: 'Papiergeld wurde vor mehr als 1.000 Jahren zuerst in China genutzt. Europa übernahm es etwa 600 Jahre später.',
  },
  costa_rica_no_army: {
    q: 'Welches Land schaffte 1948 seine Armee ab?',
    fact: 'Costa Rica hat seit 1948 keine Armee. Das Geld fließt in Schulen und Gesundheitsversorgung.',
  },
  australia_name: {
    q: 'Der Name Australien kommt von einem lateinischen Wort. Was bedeutet es?',
    a: ['Südlich', 'Golden', 'Insel', 'Fern'],
    fact: 'Alte Karten zeigten ein unbekanntes Südland, «Terra Australis», lange bevor ein Europäer Australien gesehen hatte.',
  },
  montenegro_meaning: {
    q: 'Welcher Landesname bedeutet Schwarzer Berg?',
    fact: 'Montenegro bedeutet Schwarzer Berg. Benannt ist es nach den dunklen Wäldern des Berges Lovćen.',
  },
  costa_rica_meaning: {
    q: 'Welcher Landesname bedeutet Reiche Küste?',
    fact: 'Costa Rica ist Spanisch für Reiche Küste. Entdecker hofften dort Gold zu finden und fanden kaum welches.',
  },
  sierra_leone_meaning: {
    q: 'Welcher Landesname bedeutet Löwenberge?',
    fact: 'Ein portugiesischer Entdecker nannte die Hügel 1462 Serra Lyoa, Löwenberge. Der Name kommt vielleicht von Donner, der wie Brüllen klang.',
  },
  singapore_meaning: {
    q: 'Welcher Landesname bedeutet Löwenstadt?',
    fact: 'Singapur bedeutet auf Sanskrit Löwenstadt. Löwen haben dort nie gelebt. Das Tier aus der Legende war wohl ein Tiger.',
  },
  bangladesh_split: {
    q: 'Bangladesch wurde 1971 unabhängig. Zu welchem Land gehörte es vorher?',
    fact: 'Bangladesch war bis 1971 Ostpakistan. Vom Rest Pakistans trennten es 1.600 Kilometer indisches Gebiet.',
  },
  zaire: {
    q: 'Welches Land hieß von 1971 bis 1997 Zaire?',
    fact: 'Die DR Kongo hieß 26 Jahre lang Zaire. Zaire war ein alter Name für den Kongo-Fluss.',
  },
  rhodesia: {
    q: 'Welches Land hieß bis 1980 Rhodesien?',
    fact: 'Rhodesien wurde 1980 zu Simbabwe. Der neue Name stammt von Groß-Simbabwe, einer verfallenen Steinstadt.',
  },
  swaziland: {
    q: 'Welches Land legte 2018 den Namen Swasiland ab?',
    fact: 'Der König benannte Swasiland 2018 in Eswatini um, auch weil es ständig mit der Schweiz verwechselt wurde.',
  },
  edo: {
    q: 'Welche Stadt hieß bis 1868 Edo?',
    a: ['Tokio', 'Kyoto', 'Osaka', 'Nara'],
    fact: 'Edo wurde in Tokio umbenannt, «östliche Hauptstadt», als der Kaiser 1868 aus Kyoto dorthin zog.',
  },
  not_yugoslavia: {
    q: 'Welches dieser Länder gehörte nie zu Jugoslawien?',
    fact: 'Jugoslawien zerfiel in sieben Länder. Albanien war nie eines davon.',
  },
  soviet_republics: {
    q: 'In wie viele Länder zerfiel die Sowjetunion?',
    a: ['15', '9', '12', '21'],
    fact: 'Die Sowjetunion endete 1991, und ihre 15 Republiken wurden unabhängige Länder. Russland ist mit Abstand das größte.',
  },
  panama_split: {
    q: 'Von welchem Land spaltete sich Panama 1903 ab?',
    fact: 'Panama trennte sich 1903 mit Hilfe der Vereinigten Staaten von Kolumbien. Die USA wollten den Kanal bauen.',
  },
  eritrea_split: {
    q: 'Von welchem Land wurde Eritrea 1993 unabhängig?',
    fact: 'Eritrea löste sich 1993 nach einem 30-jährigen Krieg von Äthiopien. Seitdem hat Äthiopien keine Küste mehr.',
  },
  singapore_expelled: {
    q: 'Welches Land wurde 1965 unabhängig, als es aus Malaysia ausgeschlossen wurde?',
    fact: 'Singapur ist das einzige Land der Neuzeit, das gegen seinen Willen unabhängig wurde.',
  },
  women_vote: {
    q: 'Welches Land führte 1893 als erstes das Frauenwahlrecht ein?',
    fact: 'Neuseeland gab 1893 allen Frauen das Wahlrecht, als erstes selbstregiertes Land.',
  },
  tenochtitlan: {
    q: 'Auf welcher Aztekenstadt wurde Mexiko-Stadt erbaut?',
    a: ['Tenochtitlan', 'Cusco', 'Chichén Itzá', 'Tikal'],
    fact: 'Tenochtitlan lag auf einer Insel in einem See. Der See wurde trockengelegt, und Mexiko-Stadt sinkt bis heute langsam in seinen weichen Grund.',
  },
  tulips: {
    q: 'Aus welchem Land kamen die Tulpen in die Niederlande?',
    fact: 'Tulpen kamen im 16. Jahrhundert aus dem Osmanischen Reich, der heutigen Türkei, in die Niederlande. Binnen eines Jahrhunderts konnte eine einzige Zwiebel so viel kosten wie ein Haus.',
  },
  oldest_monarchy: {
    q: 'Welches Land hat die älteste ununterbrochene Monarchie der Welt?',
    fact: 'Die japanische Kaiserfamilie herrscht seit mehr als 1.500 Jahren, der Überlieferung nach seit 660 v. Chr.',
  },
  named_after_philip: {
    q: 'Welches Land ist nach einem spanischen Prinzen benannt, der später König wurde?',
    fact: 'Spanische Entdecker benannten die Inseln 1543 nach Prinz Philipp, der 1556 als Philipp II. König von Spanien wurde.',
  },
  little_venice: {
    q: 'Welcher Landesname bedeutet Klein-Venedig?',
    fact: 'Entdecker sahen Pfahlbauten über dem Maracaibo-See und nannten das Land Venezuela, Klein-Venedig.',
  },
  canada_name: {
    q: 'Der Name Kanada kommt von einem irokesischen Wort. Was bedeutet es?',
    a: ['Dorf', 'Kaltes Land', 'Großer Fluss', 'Ahorn'],
    fact: 'Das Wort «kanata» bedeutet Dorf. Der Entdecker Jacques Cartier verwendete es als Namen für das ganze Land.',
  },
  great_wall_length: {
    q: 'Wie lang ist die Chinesische Mauer, alle Abschnitte mitgerechnet?',
    a: ['Etwa 21.000 km', 'Etwa 2.000 km', 'Etwa 6.000 km', 'Etwa 50.000 km'],
    fact: 'Alle Abschnitte der Chinesischen Mauer ergeben zusammen etwa 21.000 Kilometer, mehr als die halbe Strecke um die Erde.',
  },
  named_after_woman: {
    q: 'Welches Land ist nach einer Heiligen benannt?',
    fact: 'St. Lucia ist nach der heiligen Lucia von Syrakus benannt, die vor etwa 1.700 Jahren lebte.',
  },
  upper_volta: {
    q: 'Welches Land hieß bis 1984 Obervolta?',
    fact: 'Obervolta wurde 1984 zu Burkina Faso. Der Name bedeutet «Land der aufrichtigen Menschen».',
  },
  pakistan_acronym: {
    q: 'Welcher Landesname wurde 1933 aus den Namen seiner Regionen zusammengesetzt?',
    fact: 'Pakistan nimmt Buchstaben aus Punjab, Afghania, Kaschmir, Sindh und Belutschistan. Es bedeutet außerdem «Land der Reinen».',
  },
  shortest_war: {
    q: 'Der kürzeste Krieg der Geschichte dauerte etwa 38 Minuten. Welches Land kämpfte gegen Sansibar?',
    fact: 'Der Krieg zwischen dem Vereinigten Königreich und Sansibar begann und endete am Morgen des 27. August 1896.',
  },
  named_after_prawns: {
    q: 'Welches Land ist nach Garnelen benannt?',
    fact: 'Portugiesische Seefahrer fanden einen Fluss voller Garnelen und nannten ihn Rio dos Camarões, Garnelenfluss. Daraus wurde Kamerun.',
  },
  christiania: {
    q: 'Welche Hauptstadt hieß bis 1925 Christiania?',
    a: ['Oslo', 'Kopenhagen', 'Stockholm', 'Helsinki'],
    fact: 'Oslo wurde 1624 nach einem dänischen König in Christiania umbenannt. 1925 erhielt es seinen alten Namen zurück.',
  },
  norway_independence: {
    q: 'Mit welchem Land beendete Norwegen 1905 seine Union?',
    fact: 'Norwegen war etwa 400 Jahre mit Dänemark verbunden und danach bis 1905 mit Schweden.',
  },

  // ─── culture ───
  brazil_language: {
    q: 'Was ist die wichtigste Sprache Brasiliens?',
    a: ['Portugiesisch', 'Spanisch', 'Brasilianisch', 'Französisch'],
    fact: 'Brasilien ist das einzige Land Amerikas, in dem Portugiesisch gesprochen wird, und hat mehr Portugiesischsprachige als jedes andere Land.',
  },
  lego: {
    q: 'Aus welchem Land kommt LEGO?',
    fact: 'LEGO wurde 1932 in Dänemark gegründet. Der Name kommt vom dänischen «leg godt», spiel gut.',
  },
  reggae: {
    q: 'Aus welchem Land kommt die Reggae-Musik?',
    fact: 'Reggae entstand Ende der 1960er-Jahre in Jamaika. Bob Marley trug ihn in die ganze Welt.',
  },
  haka: {
    q: 'Der Haka ist ein traditioneller Tanz aus welchem Land?',
    fact: 'Der Haka ist ein zeremonieller Tanz der Māori. Die Rugby-Nationalmannschaft Neuseelands führt ihn vor jedem Spiel auf.',
  },
  yen: {
    q: 'Welches Land nutzt den Yen?',
    fact: 'Der Yen ist seit 1871 die Währung Japans. Das Wort bedeutet «rund».',
  },
  sushi: {
    q: 'Aus welchem Land kommt Sushi?',
    fact: 'Sushi begann als Methode, Fisch in fermentiertem Reis haltbar zu machen. Die heute bekannte frische Art entstand in den 1820er-Jahren in Tokio.',
  },
  most_coffee: {
    q: 'Welches Land baut den meisten Kaffee an?',
    fact: 'Brasilien baut seit über 150 Jahren mehr Kaffee an als jedes andere Land, etwa ein Drittel der Weltmenge.',
  },
  most_native_speakers: {
    q: 'Welche Sprache hat die meisten Muttersprachler?',
    a: ['Mandarin-Chinesisch', 'Englisch', 'Spanisch', 'Hindi'],
    fact: 'Mandarin-Chinesisch hat mehr als 900 Millionen Muttersprachler. Zählt man Zweitsprachler mit, hat Englisch die meisten Sprecher.',
  },
  oktoberfest: {
    q: 'In welcher Stadt findet das Oktoberfest statt?',
    a: ['München', 'Berlin', 'Wien', 'Hamburg'],
    fact: 'Das Oktoberfest findet in München statt. Trotz des Namens fällt der größte Teil in den September.',
  },
  pizza: {
    q: 'Aus welcher italienischen Stadt kommt die moderne Pizza?',
    a: ['Neapel', 'Rom', 'Venedig', 'Mailand'],
    fact: 'Die Pizza, wie man sie heute kennt, stammt aus Neapel. Die Margherita in den Farben der italienischen Flagge ist nach einer Königin benannt.',
  },
  city_of_light: {
    q: 'Welche Stadt wird Stadt der Lichter genannt?',
    a: ['Paris', 'Las Vegas', 'Tokio', 'Wien'],
    fact: 'Paris war eine der ersten Städte Europas mit Straßenbeleuchtung und ein Zentrum der Gelehrsamkeit im Zeitalter der Aufklärung.',
  },
  hawaiian_pizza: {
    q: 'In welchem Land wurde die Pizza Hawaii erfunden?',
    fact: 'Die Pizza Hawaii wurde 1962 in Ontario, Kanada, von Sam Panopoulos erfunden, der in Griechenland geboren war.',
  },
  sauna_word: {
    q: 'Aus welcher Sprache kommt das Wort Sauna?',
    a: ['Finnisch', 'Schwedisch', 'Russisch', 'Deutsch'],
    fact: 'Finnland hat etwa 3 Millionen Saunas bei 5,6 Millionen Einwohnern.',
  },
  most_official_language: {
    q: 'Welche Sprache ist in den meisten Ländern Amtssprache?',
    a: ['Englisch', 'Französisch', 'Spanisch', 'Arabisch'],
    fact: 'Englisch ist in mehr als 55 Ländern Amtssprache. Französisch folgt auf Platz zwei.',
  },
  switzerland_languages: {
    q: 'Wie viele Landessprachen hat die Schweiz?',
    a: ['Vier', 'Eine', 'Zwei', 'Drei'],
    fact: 'Die Schweiz hat vier Landessprachen: Deutsch, Französisch, Italienisch und Rätoromanisch.',
  },
  most_spanish_speakers: {
    q: 'Welches Land hat die meisten Spanischsprachigen?',
    fact: 'Mexiko hat etwa 130 Millionen Spanischsprachige, mehr als doppelt so viele wie Spanien.',
  },
  no_euro: {
    q: 'Welches dieser Länder nutzt nicht den Euro?',
    fact: 'Schweden ist in der Europäischen Union, hat aber seine eigene Währung behalten, die Krone.',
  },
  land_of_smiles: {
    q: 'Welches Land wird Land des Lächelns genannt?',
    fact: 'Thailand wirbt seit Jahrzehnten bei Besuchern als Land des Lächelns.',
  },
  buenos_aires_meaning: {
    q: 'Welcher Hauptstadtname bedeutet Gute Lüfte?',
    a: ['Buenos Aires', 'Bogotá', 'Lima', 'Santiago'],
    fact: 'Buenos Aires bedeutet auf Spanisch «gute Lüfte» oder «günstige Winde». Seefahrer benannten es nach ihrer Schutzheiligen.',
  },
  windmills: {
    q: 'Welches Land ist für Windmühlen, Tulpen und Holzschuhe berühmt?',
    fact: 'Die Niederlande hatten einst etwa 10.000 Windmühlen. Viele wurden gebaut, um Wasser von Land unter dem Meeresspiegel abzupumpen.',
  },
  aztec_chocolate: {
    q: 'Die Azteken tranken Schokolade als bitteres Getränk. In welchem heutigen Land lebten sie?',
    fact: 'Die Azteken tranken Schokolade kalt, bitter und mit Chili gewürzt. Zucker kam erst später in Europa dazu.',
  },
  panama_hat: {
    q: 'In welchem Land werden Panamahüte hergestellt?',
    fact: 'Panamahüte wurden schon immer in Ecuador geflochten. Ihren Namen bekamen sie, weil sie über Panama verschifft wurden.',
  },
  dollar_ecuador: {
    q: 'Welches Land in Südamerika nutzt den US-Dollar als Währung?',
    fact: 'Ecuador gab im Jahr 2000 seine eigene Währung, den Sucre, auf und stieg auf den Dollar um.',
  },
  spain_anthem: {
    q: 'Welche Nationalhymne hat keinen Text?',
    fact: 'Die Hymne Spaniens, die Marcha Real, hat keinen offiziellen Text. Bei Spielen summt das Publikum mit.',
  },
  village_named_hell: {
    q: 'Ein Dorf namens Hell friert jeden Winter zu. In welchem Land liegt es?',
    fact: 'Hell ist ein Dorf in Norwegen mit einem Bahnhof. Im Winter kann die Temperatur auf minus 20 Grad Celsius fallen.',
  },
  ethiopian_calendar: {
    q: 'Welches Land nutzt einen Kalender mit 13 Monaten?',
    fact: 'Der Kalender Äthiopiens hat 12 Monate mit je 30 Tagen und einen kurzen 13. Monat. Er liegt sieben bis acht Jahre hinter dem westlichen Kalender.',
  },
  most_bicycles: {
    q: 'Welches Land hat mehr Fahrräder als Einwohner?',
    fact: 'Die Niederlande haben etwa 23 Millionen Fahrräder bei 18 Millionen Einwohnern.',
  },
  greek_anthem: {
    q: 'Welche Nationalhymne hat 158 Strophen?',
    fact: 'Die Hymne Griechenlands, die Hymne an die Freiheit, ist ein Gedicht mit 158 Strophen. Meist werden nur die ersten beiden gesungen.',
  },
  bhutan_tv: {
    q: 'Welches Land erlaubte bis 1999 kein Fernsehen?',
    fact: 'Bhutan führte 1999 als letztes Land der Welt das Fernsehen ein. Im selben Jahr kam das Internet.',
  },
  city_named_batman: {
    q: 'In welchem Land liegt eine Stadt namens Batman?',
    fact: 'Batman ist eine Stadt mit etwa 450.000 Einwohnern im Südosten der Türkei. Sie ist nach dem Fluss Batman benannt.',
  },
  addis_ababa_meaning: {
    q: 'Welcher Hauptstadtname bedeutet Neue Blume?',
    a: ['Addis Abeba', 'Nairobi', 'Kampala', 'Accra'],
    fact: 'Addis Abeba, die Hauptstadt Äthiopiens, bedeutet auf Amharisch «neue Blume». Die Stadt wurde 1886 gegründet.',
  },
  kuala_lumpur_meaning: {
    q: 'Welcher Hauptstadtname bedeutet Schlammiger Zusammenfluss?',
    a: ['Kuala Lumpur', 'Jakarta', 'Manila', 'Hanoi'],
    fact: 'Kuala Lumpur, die Hauptstadt Malaysias, begann als Zinnbergbaulager an der Stelle, wo zwei schlammige Flüsse zusammenfließen.',
  },

  // ─── second batch ───

  // ─── flags ───
  wales_dragon: {
    q: 'Welcher Teil des Vereinigten Königreichs hat einen roten Drachen auf der Flagge?',
    a: ['Wales', 'Schottland', 'England', 'Nordirland'],
    fact: 'Der rote Drache steht seit mehr als 1.000 Jahren für Wales. Wales ist der einzige Teil des Vereinigten Königreichs, der im Union Jack nicht vorkommt.',
  },
  union_jack_crosses: {
    q: 'Die Kreuze wie vieler Schutzheiliger vereint der Union Jack?',
    a: ['Drei', 'Zwei', 'Vier', 'Fünf'],
    fact: 'Der Union Jack legt die Kreuze des heiligen Georg von England, des heiligen Andreas von Schottland und des heiligen Patrick von Irland übereinander.',
  },
  sweden_cross: {
    q: 'Welche Flagge zeigt ein gelbes Kreuz auf Blau?',
    fact: 'Die Flagge Schwedens zeigt ein gelbes nordisches Kreuz auf Blau. Die Ukraine nutzt dieselben zwei Farben in zwei Streifen.',
  },
  ukraine_stripes: {
    q: 'Oben Blau, unten Gelb. Welche Flagge?',
    fact: 'Die Flagge der Ukraine wird oft als blauer Himmel über goldenen Weizenfeldern beschrieben.',
  },
  turkey_crescent: {
    q: 'Welche Flagge zeigt eine weiße Mondsichel mit Stern auf einfarbigem Rot?',
    fact: 'Die Flagge der Türkei zeigt eine weiße Mondsichel mit Stern auf Rot. Die Flagge Tunesiens sieht ähnlich aus, setzt beides aber in einen weißen Kreis.',
  },
  argentina_sun: {
    q: 'Hellblau, Weiß, Hellblau, mit einer Sonne in der Mitte. Welche Flagge?',
    fact: 'Die Flagge Argentiniens zeigt in der Mitte ihres weißen Streifens eine goldene Sonne mit Gesicht, die Maisonne.',
  },
  finland_cross: {
    q: 'Welche Flagge zeigt ein blaues Kreuz auf Weiß?',
    fact: 'Die Flagge Finnlands zeigt ein blaues Kreuz auf Weiß. Oft heißt es, das Blau stehe für die Seen und das Weiß für den Schnee.',
  },
  india_wheel_colours: {
    q: 'Welche Flagge ist safrangelb, weiß und grün mit einem blauen Rad in der Mitte?',
    fact: 'Die Flagge Indiens ist safrangelb, weiß und grün. Die Flagge Nigers hat ähnliche Farben, mit einem orangefarbenen Kreis statt eines Rads.',
  },
  stars_and_stripes: {
    q: 'Welcher Spitzname wird der Flagge der Vereinigten Staaten oft gegeben?',
    a: ['Stars and Stripes', 'Union Jack', 'Trikolore', 'Red Ensign'],
    fact: 'Die Flagge der Vereinigten Staaten ist als Stars and Stripes bekannt. Ein weiterer Spitzname ist Old Glory.',
  },
  vietnam_star: {
    q: 'Welche Flagge zeigt einen einzelnen gelben Stern auf Rot?',
    fact: 'Die Flagge Vietnams zeigt einen gelben Stern auf Rot. Die Flagge Marokkos hat einen grünen Stern auf Rot.',
  },
  most_stars: {
    q: 'Welche Nationalflagge hat die meisten Sterne?',
    fact: 'Die Flagge der Vereinigten Staaten hat 50 Sterne. Danach folgt Brasilien mit 27.',
  },
  belgium_stripes: {
    q: 'Schwarz, Gelb und Rot in senkrechten Streifen. Welche Flagge?',
    fact: 'Die Flagge Belgiens ist schwarz, gelb und rot in senkrechten Streifen. Die Deutschlands ist schwarz, rot und gold in waagerechten Streifen.',
  },
  poland_white_red: {
    q: 'Welche Flagge ist oben weiß und unten rot?',
    fact: 'Die Flagge Polens ist Weiß über Rot. Indonesien und Monaco haben dieselben zwei Farben andersherum.',
  },
  nepal_moon_sun: {
    q: 'Welche zwei Formen sind auf der Flagge Nepals zu sehen?',
    a: ['Ein Mond und eine Sonne', 'Zwei Sterne', 'Ein Schwert und ein Schild', 'Ein Baum und ein Fluss'],
    fact: 'Die Flagge Nepals zeigt einen Mond und eine Sonne, als Wunsch, dass das Land so lange besteht wie die beiden.',
  },
  canada_leaf_points: {
    q: 'Wie viele Spitzen hat das Ahornblatt auf der Flagge Kanadas?',
    a: ['11', '7', '9', '13'],
    fact: 'Das Blatt auf der Flagge Kanadas ist eine vereinfachte Form mit 11 Spitzen. Echte Ahornblätter haben mehr.',
  },
  australia_stars: {
    q: 'Wie viele Sterne hat die Flagge Australiens?',
    a: ['Sechs', 'Vier', 'Fünf', 'Sieben'],
    fact: 'Die Flagge Australiens hat sechs Sterne: fünf im Kreuz des Südens und einen großen siebenzackigen Stern unter dem Union Jack.',
  },
  cuba_triangle: {
    q: 'Welche Flagge hat blaue und weiße Streifen und einen weißen Stern auf einem roten Dreieck?',
    fact: 'Die Flagge Kubas wurde 1849 entworfen. Die Flagge Puerto Ricos hat dasselbe Muster mit vertauschten Farben.',
  },
  czech_triangle: {
    q: 'Welche Flagge hat ein blaues Dreieck, das in einen weißen und einen roten Streifen ragt?',
    fact: 'Tschechien behielt die alte Flagge der Tschechoslowakei, nachdem sich die beiden Länder 1993 getrennt hatten.',
  },
  austria_stripes: {
    q: 'Rot, Weiß und Rot in drei gleich breiten waagerechten Streifen. Welche Flagge?',
    fact: 'Die Flagge Österreichs ist eine der ältesten der Welt. Der Sage nach stammt sie vom weißen Waffenrock eines Herzogs, der bis auf die Stelle unter dem Gürtel blutgetränkt war.',
  },
  thailand_stripes: {
    q: 'Welche Flagge hat rote, weiße und blaue Streifen mit einem breiten blauen Streifen in der Mitte?',
    fact: 'Die Flagge Thailands weht seit 1917. Die Flagge Costa Ricas hat dasselbe Muster mit vertauschtem Blau und Rot.',
  },
  guatemala_quetzal: {
    q: 'Welche Flagge zeigt einen Vogel namens Quetzal?',
    fact: 'Der Quetzal ist der Nationalvogel Guatemalas. Auch die Währung des Landes heißt Quetzal.',
  },
  colombia_yellow: {
    q: 'Gelbe, blaue und rote Streifen, Gelb doppelt so breit, ohne Wappen. Welche Flagge?',
    fact: 'Die Flagge Kolumbiens hat einen breiten gelben Streifen. Ecuador nutzt dieselben Streifen und fügt sein Wappen hinzu.',
  },
  ghana_star: {
    q: 'Welche Flagge hat einen schwarzen Stern in der Mitte eines goldenen Streifens?',
    fact: 'Der schwarze Stern auf der Flagge Ghanas steht für die Freiheit Afrikas. Die Fußballnationalmannschaft Ghanas trägt den Spitznamen Black Stars.',
  },
  malaysia_stripes: {
    q: 'Welche Flagge hat 14 rote und weiße Streifen?',
    fact: 'Die Flagge Malaysias hat 14 Streifen, für die 13 Bundesstaaten und die Bundesregierung. Die Flagge der Vereinigten Staaten hat 13.',
  },
  kosovo_map: {
    q: 'Welche Flagge zeigt eine goldene Landkarte des Landes unter sechs weißen Sternen?',
    fact: 'Die Flagge des Kosovo zeigt den Umriss des eigenen Landes. Die sechs Sterne stehen für die wichtigsten Volksgruppen.',
  },
  bosnia_triangle: {
    q: 'Welche Flagge hat ein gelbes Dreieck und eine Reihe weißer Sterne auf Blau?',
    fact: 'Das Dreieck auf der Flagge von Bosnien und Herzegowina folgt grob der Form des Landes.',
  },
  dominican_bible: {
    q: 'Welche Flagge zeigt eine aufgeschlagene Bibel?',
    fact: 'Die Flagge der Dominikanischen Republik ist die einzige Nationalflagge mit einer Bibel im Motiv.',
  },
  honduras_stars: {
    q: 'Welche Flagge hat fünf blaue Sterne in der Mitte eines weißen Streifens?',
    fact: 'Die fünf Sterne auf der Flagge von Honduras stehen für die fünf Staaten der früheren Bundesrepublik Zentralamerika.',
  },
  chile_lone_star: {
    q: 'Welche Flagge hat ein weißes Band, ein rotes Band und einen weißen Stern auf einem blauen Quadrat?',
    fact: 'Die Flagge Chiles heißt La Estrella Solitaria, der einsame Stern.',
  },
  somalia_star: {
    q: 'Welche Flagge zeigt einen einzelnen weißen Stern auf Hellblau?',
    fact: 'Die fünf Zacken des Sterns auf der Flagge Somalias stehen für die fünf Gebiete, in denen Somali leben.',
  },
  palau_moon: {
    q: 'Welche Flagge zeigt einen gelben Kreis auf Hellblau?',
    fact: 'Der gelbe Kreis auf der Flagge Palaus ist ein Vollmond. Er sitzt etwas außermittig, wie der rote Kreis Bangladeschs.',
  },
  armenia_stripes: {
    q: 'Rote, blaue und orangefarbene waagerechte Streifen. Welche Flagge?',
    fact: 'Die Flagge Armeniens ist rot, blau und orange. Das Orange soll oft für den Fleiß des Landes stehen.',
  },
  moldova_romania: {
    q: 'Welche Landesflagge sieht aus wie die Rumäniens mit einem Wappen in der Mitte?',
    fact: 'Die Flagge Moldaus ist blau, gelb und rot mit einem Adler in der Mitte. Auch die Andorras ist ähnlich.',
  },
  seychelles_rays: {
    q: 'Welche Flagge hat fünf farbige Bänder, die sich von der unteren linken Ecke aus auffächern?',
    fact: 'Die Seychellen führten ihre gefächerte Flagge 1996 ein. Die Bänder breiten sich aus und zeigen ein Land, das in die Zukunft geht.',
  },
  laos_circle: {
    q: 'Welche Flagge hat einen weißen Kreis auf einem blauen Band zwischen zwei roten Streifen?',
    fact: 'Der weiße Kreis auf der Flagge von Laos wird oft als Vollmond über dem Mekong gedeutet.',
  },
  lithuania_stripes: {
    q: 'Gelbe, grüne und rote waagerechte Streifen, von oben nach unten. Welche Flagge?',
    fact: 'Die Flagge Litauens ist gelb, grün und rot. Bolivien nutzt dieselben Farben in der Reihenfolge Rot, Gelb, Grün.',
  },
  mauritius_stripes: {
    q: 'Welche Flagge hat vier gleich breite waagerechte Streifen: Rot, Blau, Gelb und Grün?',
    fact: 'Die vier Streifen von Mauritius stehen für den Kampf um die Freiheit, den Indischen Ozean, das Licht der Unabhängigkeit und das Ackerland der Insel.',
  },
  mongolia_soyombo: {
    q: 'Welche Flagge zeigt das Sojombo, ein Symbol für Feuer, Sonne und Mond?',
    fact: 'Das Sojombo auf der Flagge der Mongolei wurde 1686 von einem buddhistischen Mönch geschaffen. Es ist auch ein Buchstabe der Sojombo-Schrift.',
  },

  // ─── records ───
  largest_south_america: {
    q: 'Welches ist das größte Land Südamerikas?',
    fact: 'Brasilien umfasst fast die Hälfte Südamerikas und grenzt an jedes andere Land dort außer Chile und Ecuador.',
  },
  most_people_africa: {
    q: 'Welches Land in Afrika hat die meisten Einwohner?',
    fact: 'Nigeria hat mehr als 220 Millionen Einwohner, etwa jeder siebte Mensch in Afrika.',
  },
  driest_continent: {
    q: 'Welcher ist der trockenste Kontinent?',
    a: ['Antarktika', 'Afrika', 'Australien', 'Asien'],
    fact: 'Antarktika ist der trockenste Kontinent. Australien ist der trockenste bewohnte.',
  },
  tallest_statue: {
    q: 'In welchem Land steht die höchste Statue der Welt?',
    fact: 'Die Statue der Einheit in Indien ist 182 Meter hoch, etwa doppelt so hoch wie die Freiheitsstatue samt Sockel.',
  },
  largest_in_asia: {
    q: 'Welches ist das größte Land, das ganz in Asien liegt?',
    fact: 'China umfasst etwa 9,6 Millionen Quadratkilometer. Russland ist größer, liegt aber zum Teil in Europa.',
  },
  longest_river_europe: {
    q: 'Welches ist der längste Fluss Europas?',
    a: ['Wolga', 'Donau', 'Rhein', 'Themse'],
    fact: 'Die Wolga ist etwa 3.500 Kilometer lang, fließt ganz durch Russland und mündet ins Kaspische Meer.',
  },
  longest_river_asia: {
    q: 'Welches ist der längste Fluss Asiens?',
    a: ['Jangtse', 'Mekong', 'Ganges', 'Indus'],
    fact: 'Der Jangtse in China ist etwa 6.300 Kilometer lang, der drittlängste Fluss der Welt.',
  },
  highest_north_america: {
    q: 'Welches ist der höchste Berg Nordamerikas?',
    a: ['Denali', 'Mount Whitney', 'Mount Logan', 'Pico de Orizaba'],
    fact: 'Der Denali in Alaska ist 6.190 Meter hoch. Sein Name bedeutet in der Sprache Koyukon «der Hohe».',
  },
  largest_middle_east: {
    q: 'Welches ist das größte Land im Nahen Osten?',
    fact: 'Saudi-Arabien umfasst etwa 2,15 Millionen Quadratkilometer, den Großteil der Arabischen Halbinsel.',
  },
  longest_river_us: {
    q: 'Welches ist der längste Fluss der Vereinigten Staaten?',
    a: ['Missouri', 'Mississippi', 'Colorado', 'Ohio'],
    fact: 'Der Missouri ist etwas länger als der Mississippi. Er mündet knapp nördlich von St. Louis in den Mississippi.',
  },
  smallest_asia: {
    q: 'Welches ist das kleinste Land Asiens?',
    fact: 'Die Malediven haben etwa 300 Quadratkilometer Landfläche, verteilt auf mehr als 1.000 Koralleninseln.',
  },
  smallest_americas: {
    q: 'Welches ist das kleinste Land Amerikas?',
    fact: 'St. Kitts und Nevis umfasst 261 Quadratkilometer auf zwei Inseln in der Karibik.',
  },
  smallest_oceania: {
    q: 'Welches ist das kleinste Land Ozeaniens?',
    fact: 'Nauru umfasst 21 Quadratkilometer und ist nach der Vatikanstadt und Monaco das drittkleinste Land der Welt.',
  },
  longest_rail_tunnel: {
    q: 'Welches Land hat den längsten Eisenbahntunnel der Welt?',
    fact: 'Der Gotthard-Basistunnel in der Schweiz verläuft 57 Kilometer unter den Alpen. Er wurde 2016 eröffnet.',
  },
  largest_central_america: {
    q: 'Welches ist das größte Land Mittelamerikas?',
    fact: 'Nicaragua umfasst etwa 130.000 Quadratkilometer und hat die beiden größten Seen Mittelamerikas.',
  },
  largest_lake_europe: {
    q: 'Welches ist der größte See Europas?',
    a: ['Ladogasee', 'Genfersee', 'Vänern', 'Plattensee'],
    fact: 'Der Ladogasee bei Sankt Petersburg in Russland umfasst etwa 17.700 Quadratkilometer.',
  },
  largest_pyramid: {
    q: 'In welchem Land steht die nach Volumen größte Pyramide der Welt?',
    fact: 'Die Große Pyramide von Cholula in Mexiko hat mehr Volumen als jede Pyramide in Ägypten. Sie sieht aus wie ein Hügel mit einer Kirche obendrauf.',
  },
  highest_town: {
    q: 'In welchem Land liegt die höchste Stadt der Welt, auf etwa 5.100 Metern?',
    fact: 'La Rinconada in Peru ist eine Goldgräberstadt hoch in den Anden. Zehntausende Menschen leben dort.',
  },

  // ─── nature ───
  bald_eagle: {
    q: 'Der Weißkopfseeadler ist der Nationalvogel welches Landes?',
    fact: 'Der Weißkopfseeadler ist seit 1782 ein Symbol der Vereinigten Staaten. Sein Kopf ist nicht kahl, wie der englische Name bald eagle andeutet, sondern mit weißen Federn bedeckt.',
  },
  koala: {
    q: 'Koalas leben nur in einem Land in freier Wildbahn. In welchem?',
    fact: 'Koalas leben im Osten Australiens und fressen fast nur Eukalyptusblätter. Sie schlafen bis zu 20 Stunden am Tag.',
  },
  platypus: {
    q: 'In welchem Land lebt das Schnabeltier, ein Säugetier, das Eier legt?',
    fact: 'Das Schnabeltier lebt nur im Osten Australiens. Als das erste nach Großbritannien kam, hielten Wissenschaftler es für eine Fälschung.',
  },
  maple_syrup: {
    q: 'Welches Land stellt den meisten Ahornsirup der Welt her?',
    fact: 'Kanada stellt etwa drei Viertel des Ahornsirups der Welt her, das meiste davon in Quebec.',
  },
  hanami: {
    q: 'Hanami, das Picknick unter Kirschblüten, ist ein Frühlingsbrauch in welchem Land?',
    fact: 'In Japan wird jeden Frühling die Kirschblütenvorhersage genau verfolgt, während die Blüte über die Inseln nach Norden wandert.',
  },
  northern_lights: {
    q: 'In welchem dieser Länder kann man Polarlichter sehen?',
    fact: 'Polarlichter leuchten, wenn Teilchen der Sonne auf die obere Atmosphäre treffen. Am besten sieht man sie in der Nähe des Polarkreises.',
  },
  mount_fuji: {
    q: 'In welchem Land liegt der Fuji?',
    fact: 'Der Fuji ist ein aktiver Vulkan und 3.776 Meter hoch. Zuletzt brach er 1707 aus.',
  },
  uluru: {
    q: 'In welchem Land liegt der Uluru, ein riesiger roter Fels in der Wüste?',
    fact: 'Der Uluru ragt in Zentralaustralien 348 Meter über die Ebene. Er ist den Anangu heilig.',
  },
  grand_canyon: {
    q: 'In welchem Land liegt der Grand Canyon?',
    fact: 'Der Grand Canyon in Arizona wurde vom Colorado River gegraben. Stellenweise ist er 1,8 Kilometer tief.',
  },
  great_lakes: {
    q: 'Wie viele Große Seen gibt es in Nordamerika?',
    a: ['Fünf', 'Drei', 'Vier', 'Sieben'],
    fact: 'Die fünf Großen Seen sind Oberer See, Michigansee, Huronsee, Eriesee und Ontariosee. Zusammen enthalten sie etwa ein Fünftel des Oberflächensüßwassers der Welt.',
  },
  thames: {
    q: 'Durch welche Stadt fließt die Themse?',
    a: ['London', 'Paris', 'Dublin', 'Amsterdam'],
    fact: 'Die Themse fließt etwa 350 Kilometer durch Südengland und mitten durch London.',
  },
  seine: {
    q: 'Welcher Fluss fließt durch Paris?',
    a: ['Seine', 'Rhein', 'Loire', 'Themse'],
    fact: 'Die Seine fließt auf ihrem Weg zum Ärmelkanal durch Paris. In der Stadt überqueren sie 37 Brücken.',
  },
  rafflesia: {
    q: 'In welchem dieser Länder wächst die Rafflesie, die größte Einzelblüte der Welt?',
    fact: 'Die Rafflesie kann einen Meter breit werden und riecht nach verwesendem Fleisch. Das lockt die Fliegen an, die ihren Pollen verbreiten.',
  },
  baobab: {
    q: 'Für Alleen welches Baumes ist Madagaskar berühmt?',
    a: ['Baobab', 'Mammutbaum', 'Eiche', 'Zeder'],
    fact: 'Sechs der neun Baobab-Arten wachsen auf Madagaskar. Ihre dicken Stämme speichern Wasser für die Trockenzeit.',
  },
  redwoods: {
    q: 'In welchem Land wachsen die höchsten Bäume der Welt, die Küstenmammutbäume?',
    fact: 'Der höchste bekannte Baum ist ein Küstenmammutbaum in Kalifornien, etwa 116 Meter hoch. Sein genauer Standort wird geheim gehalten.',
  },
  dodo: {
    q: 'Der Dodo lebte nur auf einer Insel. Zu welchem Land gehört sie heute?',
    fact: 'Der Dodo lebte auf Mauritius. Ende des 17. Jahrhunderts war er verschwunden, weniger als ein Jahrhundert nach der Ankunft der Seefahrer.',
  },
  tornadoes: {
    q: 'Welches Land hat die meisten Tornados?',
    fact: 'Die Vereinigten Staaten haben etwa 1.200 Tornados im Jahr, mehr als jedes andere Land.',
  },
  typhoons: {
    q: 'Hurrikane und Taifune sind dieselbe Art von Sturm. Wo heißen sie Taifun?',
    a: ['Im Nordwestpazifik', 'Im Atlantik', 'Im Indischen Ozean', 'Im Mittelmeer'],
    fact: 'Derselbe Sturm heißt im Atlantik Hurrikan, im Nordwestpazifik Taifun und im Indischen Ozean Zyklon.',
  },
  etna: {
    q: 'In welchem Land liegt der Ätna, einer der aktivsten Vulkane der Welt?',
    fact: 'Der Ätna auf der Insel Sizilien bricht häufig aus. Bauern bauen auf seinem fruchtbaren Vulkanboden Wein an.',
  },
  table_mountain: {
    q: 'Über welcher Stadt erhebt sich der Tafelberg mit seinem flachen Gipfel?',
    a: ['Kapstadt', 'Rio de Janeiro', 'Sydney', 'Lissabon'],
    fact: 'Der Tafelberg erhebt sich über Kapstadt in Südafrika. Wenn Wolken über den Gipfel fließen, nennen Einheimische das die Tischdecke.',
  },
  ganges: {
    q: 'Durch welches Land fließt der Ganges, ein heiliger Fluss im Hinduismus, überwiegend?',
    fact: 'Der Ganges fließt etwa 2.500 Kilometer durch Nordindien und nach Bangladesch, wo er ins Meer mündet.',
  },
  yellowstone: {
    q: 'In welchem Land liegt Yellowstone, der erste Nationalpark der Welt?',
    fact: 'Yellowstone wurde 1872 Nationalpark. Dort liegt etwa die Hälfte aller Geysire der Erde.',
  },
  ireland_snakes: {
    q: 'Welches dieser Länder hat keine heimischen Schlangen?',
    fact: 'Der Legende nach vertrieb der heilige Patrick die Schlangen aus Irland. Tatsächlich kamen nach der letzten Eiszeit gar keine dorthin.',
  },
  lake_michigan: {
    q: 'Welcher der Großen Seen liegt vollständig in den Vereinigten Staaten?',
    a: ['Michigansee', 'Oberer See', 'Eriesee', 'Ontariosee'],
    fact: 'Der Michigansee ist der einzige Große See, der vollständig in den Vereinigten Staaten liegt. Die anderen vier teilen sie sich mit Kanada.',
  },
  botswana_elephants: {
    q: 'Welches Land hat die meisten wilden Elefanten?',
    fact: 'Botswana hat etwa 130.000 Elefanten, rund ein Drittel aller Elefanten Afrikas.',
  },
  three_deserts: {
    q: 'Wofür sind die Atacama, die Gobi und die Kalahari Beispiele?',
    a: ['Wüsten', 'Regenwälder', 'Feuchtgebiete', 'Tundren'],
    fact: 'Alle drei sind Wüsten: die Atacama in Chile, die Gobi in der Mongolei und China und die Kalahari im südlichen Afrika.',
  },

  // ─── geography ───
  hawaii: {
    q: 'Zu welchem Land gehört Hawaii?',
    fact: 'Hawaii wurde 1959 der 50. Bundesstaat der Vereinigten Staaten. Es ist der einzige Bundesstaat, der nur aus Inseln besteht.',
  },
  tasmania: {
    q: 'Tasmanien ist ein Inselbundesstaat welches Landes?',
    fact: 'Tasmanien liegt etwa 240 Kilometer südlich des australischen Festlands. Dort lebt der Tasmanische Teufel.',
  },
  sicily: {
    q: 'Zu welchem Land gehört die Insel Sizilien?',
    fact: 'Sizilien ist die größte Insel im Mittelmeer. Sie liegt direkt vor der Spitze des italienischen Stiefels.',
  },
  nz_main_islands: {
    q: 'Wie heißen die beiden Hauptinseln Neuseelands?',
    a: ['Nordinsel und Südinsel', 'Ostinsel und Westinsel', 'Oberinsel und Unterinsel', 'Große Insel und Kleine Insel'],
    fact: 'Die beiden Hauptinseln Neuseelands heißen schlicht Nordinsel und Südinsel.',
  },
  seven_continents: {
    q: 'Wie viele Kontinente gibt es nach der gängigsten Zählung?',
    a: ['Sieben', 'Fünf', 'Sechs', 'Acht'],
    fact: 'Die gängigste Zählung ergibt sieben Kontinente. Manche Länder lehren sechs oder fünf, indem sie einige zusammenfassen.',
  },
  five_oceans: {
    q: 'Wie viele Ozeane gibt es?',
    a: ['Fünf', 'Drei', 'Vier', 'Sieben'],
    fact: 'Es gibt fünf Ozeane: Pazifik, Atlantik, Indischer Ozean, Südlicher Ozean und Arktischer Ozean.',
  },
  equator_crosses: {
    q: 'Welchen dieser Kontinente durchquert der Äquator?',
    a: ['Afrika', 'Europa', 'Nordamerika', 'Australien'],
    fact: 'Der Äquator durchquert Südamerika, Afrika und die Inseln Asiens. Europa, Nordamerika und Australien berührt er nicht.',
  },
  big_apple: {
    q: 'Welche Stadt trägt den Spitznamen Big Apple?',
    a: ['New York', 'Chicago', 'Los Angeles', 'Boston'],
    fact: 'New York wird seit den 1920er-Jahren Big Apple genannt. Der Name verbreitete sich über Journalisten, die über Pferderennen schrieben.',
  },
  big_ben: {
    q: 'In welcher Stadt ist Big Ben?',
    a: ['London', 'Paris', 'Berlin', 'Dublin'],
    fact: 'Big Ben ist der Name der großen Glocke. Der Turm, in dem sie hängt, ist der Elizabeth Tower in London.',
  },
  colosseum: {
    q: 'In welcher Stadt steht das Kolosseum?',
    a: ['Rom', 'Athen', 'Istanbul', 'Neapel'],
    fact: 'Das Kolosseum in Rom wurde im Jahr 80 eröffnet und fasste etwa 50.000 Menschen.',
  },
  acropolis: {
    q: 'In welchem Land liegt die Akropolis?',
    fact: 'Die Akropolis steht auf einem Felshügel über Athen. Der Parthenon auf ihrer Spitze wurde 432 v. Chr. fertiggestellt.',
  },
  stonehenge: {
    q: 'In welchem Land steht Stonehenge?',
    fact: 'Stonehenge in England wurde vor etwa 5.000 Jahren gebaut. Einige seiner Steine wurden aus dem etwa 250 Kilometer entfernten Wales herbeigeschafft.',
  },
  sydney_opera: {
    q: 'In welchem Land steht das Opernhaus von Sydney?',
    fact: 'Das Opernhaus von Sydney wurde 1973 eröffnet. Entworfen hat es ein dänischer Architekt, Jørn Utzon.',
  },
  golden_gate: {
    q: 'In welcher Stadt steht die Golden Gate Bridge?',
    a: ['San Francisco', 'New York', 'Los Angeles', 'Seattle'],
    fact: 'Die Golden Gate Bridge wurde 1937 eröffnet. Ihre Farbe heißt International Orange.',
  },
  kremlin: {
    q: 'In welcher Stadt steht der Kreml?',
    a: ['Moskau', 'Sankt Petersburg', 'Kiew', 'Minsk'],
    fact: 'Kreml bedeutet Festung. Der Moskauer Kreml ist der bekannteste der vielen Kremls in russischen Städten.',
  },
  forbidden_city: {
    q: 'In welcher Stadt liegt die Verbotene Stadt?',
    a: ['Peking', 'Shanghai', 'Tokio', 'Seoul'],
    fact: 'Die Verbotene Stadt in Peking war etwa 500 Jahre lang die Heimat der chinesischen Kaiser. Sie hat mehr als 8.000 Räume.',
  },
  scotland_capital: {
    q: 'Was ist die Hauptstadt Schottlands?',
    a: ['Edinburgh', 'Glasgow', 'Aberdeen', 'Inverness'],
    fact: 'Edinburgh ist die Hauptstadt Schottlands. Glasgow ist die größte Stadt.',
  },
  japan_main_islands: {
    q: 'Aus wie vielen Hauptinseln besteht Japan im Wesentlichen?',
    a: ['Vier', 'Zwei', 'Drei', 'Sechs'],
    fact: 'Die vier Hauptinseln Japans sind Honshu, Hokkaido, Kyushu und Shikoku. Dazu kommen etwa 14.000 kleinere.',
  },
  corsica: {
    q: 'Zu welchem Land gehört die Insel Korsika?',
    fact: 'Korsika gehört zu Frankreich. Napoleon Bonaparte wurde dort 1769 geboren.',
  },
  crete: {
    q: 'Zu welchem Land gehört die Insel Kreta?',
    fact: 'Kreta ist die größte griechische Insel. Die Minoer bauten dort vor etwa 4.000 Jahren Paläste.',
  },
  the_hague: {
    q: 'Amsterdam ist die Hauptstadt der Niederlande, aber wo sitzt die Regierung?',
    a: ['Den Haag', 'Rotterdam', 'Utrecht', 'Brüssel'],
    fact: 'Das niederländische Parlament und die Regierung sitzen in Den Haag. Ebenso der Internationale Gerichtshof, das wichtigste Gericht der Vereinten Nationen.',
  },
  windy_city: {
    q: 'Welche Stadt trägt den Spitznamen Windy City?',
    a: ['Chicago', 'Seattle', 'Boston', 'Denver'],
    fact: 'Der Spitzname Chicagos könnte von den Winden am See kommen oder von seinen langatmigen Politikern. Niemand weiß es genau.',
  },
  eiffel_year: {
    q: 'Für eine Weltausstellung in welchem Jahr wurde der Eiffelturm gebaut?',
    a: ['1889', '1789', '1900', '1925'],
    fact: 'Der Eiffelturm wurde für die Weltausstellung 1889 in Paris gebaut. Er sollte eigentlich nur 20 Jahre stehen.',
  },
  sagrada_familia: {
    q: 'In welcher Stadt steht die Sagrada Família, eine Kirche, an der seit mehr als 140 Jahren gebaut wird?',
    a: ['Barcelona', 'Madrid', 'Lissabon', 'Sevilla'],
    fact: 'Die Arbeiten an der Sagrada Família in Barcelona begannen 1882. Ihr Architekt Antoni Gaudí arbeitete über 40 Jahre daran.',
  },
  angkor_wat: {
    q: 'In welchem Land liegt Angkor Wat?',
    fact: 'Angkor Wat in Kambodscha wurde im 12. Jahrhundert erbaut. Es ist das größte religiöse Bauwerk der Welt.',
  },
  sphinx: {
    q: 'Neben den Pyramiden welcher Stadt steht die Große Sphinx?',
    a: ['Gizeh', 'Luxor', 'Alexandria', 'Assuan'],
    fact: 'Die Große Sphinx von Gizeh ist etwa 4.500 Jahre alt. Sie hat den Körper eines Löwen und den Kopf eines Menschen.',
  },
  neuschwanstein: {
    q: 'In welchem Land steht Neuschwanstein, das Schloss, das Disney inspirierte?',
    fact: 'Neuschwanstein wurde im 19. Jahrhundert für König Ludwig II. von Bayern im Süden Deutschlands gebaut.',
  },
  petronas: {
    q: 'In welcher Stadt stehen die Petronas Twin Towers?',
    a: ['Kuala Lumpur', 'Singapur', 'Bangkok', 'Jakarta'],
    fact: 'Die Petronas Towers in Kuala Lumpur waren von 1998 bis 2004 die höchsten Gebäude der Welt.',
  },
  hagia_sophia: {
    q: 'In welcher Stadt steht die Hagia Sophia?',
    a: ['Istanbul', 'Athen', 'Rom', 'Kairo'],
    fact: 'Die Hagia Sophia in Istanbul wurde 537 fertiggestellt. Sie war Kathedrale, Moschee und Museum.',
  },
  bolivia_two_capitals: {
    q: 'Sucre ist die offizielle Hauptstadt Boliviens. Welche Stadt ist Regierungssitz?',
    a: ['La Paz', 'Santa Cruz', 'Cochabamba', 'Potosí'],
    fact: 'Bolivien teilt seine Hauptstadt auf: In Sucre sitzt das oberste Gericht, in La Paz der Präsident und das Parlament.',
  },
  alhambra: {
    q: 'In welchem Land steht der Alhambra-Palast?',
    fact: 'Die Alhambra in Granada, Spanien, wurde im 13. und 14. Jahrhundert von muslimischen Herrschern erbaut.',
  },

  // ─── history ───
  first_in_space: {
    q: 'Welches Land schickte den ersten Menschen ins All?',
    a: ['Die Sowjetunion', 'Die Vereinigten Staaten', 'China', 'Frankreich'],
    fact: 'Juri Gagarin aus der Sowjetunion umkreiste am 12. April 1961 die Erde. Der Flug dauerte 108 Minuten.',
  },
  moon_landing: {
    q: 'In welchem Jahr betraten Menschen zum ersten Mal den Mond?',
    a: ['1969', '1959', '1972', '1965'],
    fact: 'Neil Armstrong und Buzz Aldrin landeten am 20. Juli 1969 auf dem Mond.',
  },
  columbus_year: {
    q: 'In welchem Jahr erreichte Kolumbus zum ersten Mal Amerika?',
    a: ['1492', '1592', '1392', '1500'],
    fact: 'Kolumbus landete im Oktober 1492 auf den Bahamas. Er glaubte, Asien erreicht zu haben.',
  },
  us_independence: {
    q: 'In welchem Jahr erklärten die Vereinigten Staaten ihre Unabhängigkeit?',
    a: ['1776', '1789', '1812', '1676'],
    fact: 'Die Unabhängigkeitserklärung wurde am 4. Juli 1776 angenommen. Der Tag wird heute als Independence Day gefeiert.',
  },
  vikings_home: {
    q: 'Aus welchem Teil Europas kamen die Wikinger?',
    a: ['Skandinavien', 'Der Balkan', 'Die Iberische Halbinsel', 'Die Alpen'],
    fact: 'Die Wikinger kamen aus dem heutigen Dänemark, Norwegen und Schweden. Sie segelten bis nach Kanada und Bagdad.',
  },
  un_headquarters: {
    q: 'In welcher Stadt ist der Hauptsitz der Vereinten Nationen?',
    a: ['New York', 'Genf', 'Paris', 'Brüssel'],
    fact: 'Der Hauptsitz der Vereinten Nationen in New York wurde 1952 eröffnet. Sein Gelände hat einen Sonderstatus: Die örtliche Polizei darf es nur mit Erlaubnis betreten.',
  },
  gold_coast: {
    q: 'Welches Land hieß früher Goldküste?',
    fact: 'Die Goldküste wurde 1957 zu Ghana, als eine der ersten afrikanischen Kolonien, die unabhängig wurden.',
  },
  german_reunification: {
    q: 'In welchem Jahr wurden Ost- und Westdeutschland wiedervereinigt?',
    a: ['1990', '1989', '1991', '1985'],
    fact: 'Deutschland wurde am 3. Oktober 1990 wiedervereinigt, weniger als ein Jahr nach der Öffnung der Berliner Mauer.',
  },
  titanic_built: {
    q: 'In welcher Stadt wurde die Titanic gebaut?',
    a: ['Belfast', 'Liverpool', 'Southampton', 'Glasgow'],
    fact: 'Die Titanic wurde in Belfast gebaut und lief im April 1912 in Southampton aus.',
  },
  great_pyramid_age: {
    q: 'Wie alt ist die Cheops-Pyramide von Gizeh?',
    a: ['Etwa 4.500 Jahre', 'Etwa 2.000 Jahre', 'Etwa 1.000 Jahre', 'Etwa 10.000 Jahre'],
    fact: 'Die Cheops-Pyramide wurde vor etwa 4.500 Jahren gebaut. Fast 4.000 Jahre lang war sie das höchste Bauwerk der Welt.',
  },
  ancient_wonder: {
    q: 'Welches der sieben Weltwunder der Antike steht heute noch?',
    a: ['Die Cheops-Pyramide von Gizeh', 'Der Koloss von Rhodos', 'Der Leuchtturm von Alexandria', 'Die Hängenden Gärten von Babylon'],
    fact: 'Die Cheops-Pyramide von Gizeh ist das älteste der sieben Weltwunder und das einzige, das noch steht.',
  },
  euro_cash: {
    q: 'In welchem Jahr kamen Euro-Münzen und -Scheine in Umlauf?',
    a: ['2002', '1999', '1995', '2008'],
    fact: 'Euro-Münzen und -Scheine kamen am 1. Januar 2002. Für Banken gab es den Euro schon seit 1999.',
  },
  marco_polo: {
    q: 'Aus welcher Stadt stammte der Reisende Marco Polo?',
    a: ['Venedig', 'Rom', 'Genua', 'Florenz'],
    fact: 'Marco Polo brach 1271 von Venedig auf und verbrachte etwa 17 Jahre in China.',
  },
  india_independence: {
    q: 'In welchem Jahr wurde Indien unabhängig?',
    a: ['1947', '1857', '1950', '1919'],
    fact: 'Indien wurde am 15. August 1947 von Großbritannien unabhängig.',
  },
  holland_name: {
    q: 'Welches Land wird oft Holland genannt, obwohl Holland nur ein Teil davon ist?',
    fact: 'Holland besteht aus zwei der zwölf Provinzen der Niederlande. Die Regierung bittet darum, den vollen Namen zu verwenden.',
  },
  formosa: {
    q: 'Welche Insel hieß früher Formosa?',
    a: ['Taiwan', 'Sri Lanka', 'Madagaskar', 'Borneo'],
    fact: 'Formosa bedeutet auf Portugiesisch «schöne Insel». Der Name war in Europa jahrhundertelang gebräuchlich.',
  },
  abyssinia: {
    q: 'Welches Land war in Europa einst als Abessinien bekannt?',
    fact: 'Äthiopien hieß in Europa jahrhundertelang Abessinien. Es ist eines der ältesten Länder der Welt.',
  },
  first_woman_pm: {
    q: 'Welches Land hatte die erste Premierministerin der Welt?',
    fact: 'Sirimavo Bandaranaike wurde 1960 Premierministerin von Sri Lanka, damals Ceylon.',
  },
  magellan: {
    q: 'Für welches Land segelte die erste Weltumsegelung unter Magellan?',
    fact: 'Ferdinand Magellan war Portugiese, segelte aber für Spanien. Er starb unterwegs, und nur eines von fünf Schiffen kehrte 1522 heim.',
  },
  dahomey: {
    q: 'Welches Land hieß früher Dahomey?',
    fact: 'Dahomey war ein westafrikanisches Königreich, bekannt für seine Armee aus Kriegerinnen. Das Land nahm 1975 den Namen Benin an.',
  },
  rio_capital: {
    q: 'Welches europäische Land wurde 13 Jahre lang von Rio de Janeiro aus regiert?',
    fact: 'Die portugiesische Königsfamilie floh 1808 nach Brasilien. Bis 1821 war Rio de Janeiro die Hauptstadt des portugiesischen Reichs.',
  },

  // ─── culture ───
  kimchi: {
    q: 'Aus welchem Land kommt Kimchi, scharf fermentierter Kohl?',
    fact: 'In Korea wird Kimchi zu fast jeder Mahlzeit gegessen. Viele Familien haben einen eigenen Kühlschrank nur dafür.',
  },
  paella: {
    q: 'Aus welchem Land kommt Paella?',
    fact: 'Paella stammt aus Valencia in Spanien. Benannt ist sie nach der breiten, flachen Pfanne, in der sie gekocht wird.',
  },
  world_cup_most: {
    q: 'Welches Land gewann die Fußball-Weltmeisterschaft der Männer zwischen 1958 und 2002 fünfmal?',
    fact: 'Brasilien gewann die Weltmeisterschaft 1958, 1962, 1970, 1994 und 2002.',
  },
  sumo: {
    q: 'Sumo ist der Nationalsport welches Landes?',
    fact: 'Sumo gehört seit mehr als 1.000 Jahren zum Leben in Japan. Viele Champions der letzten Jahre kamen aus der Mongolei.',
  },
  yoga: {
    q: 'In welchem Land entstand Yoga?',
    fact: 'Yoga entstand vor mehr als 2.000 Jahren in Indien. Das Wort kommt vom Sanskrit-Wort für «verbinden».',
  },
  flamenco: {
    q: 'Aus welchem Land kommen Musik und Tanz des Flamenco?',
    fact: 'Flamenco stammt aus Andalusien im Süden Spaniens. Er verbindet Traditionen der Roma, der Mauren und Spaniens.',
  },
  samba: {
    q: 'Samba ist die Karnevalsmusik welches Landes?',
    fact: 'Sambaschulen bereiten sich das ganze Jahr auf den Karnevalsumzug in Rio de Janeiro vor.',
  },
  kpop: {
    q: 'Aus welchem Land kommt K-Pop?',
    fact: 'K-Pop ist die Kurzform für koreanischen Pop. Die Gruppen trainieren jahrelang, bevor ihr erster Song erscheint.',
  },
  pound_sterling: {
    q: 'Welche Währung nutzt das Vereinigte Königreich?',
    a: ['Das Pfund', 'Der Euro', 'Der Dollar', 'Der Franc'],
    fact: 'Das Pfund Sterling ist die älteste noch genutzte Währung und reicht mehr als 1.200 Jahre zurück.',
  },
  rupee: {
    q: 'Welche Währung nutzt Indien?',
    a: ['Die Rupie', 'Der Yuan', 'Der Baht', 'Der Ringgit'],
    fact: 'Indische Geldscheine zeigen den Betrag in 17 Sprachen.',
  },
  yuan: {
    q: 'Welche Währung nutzt China?',
    a: ['Der Yuan', 'Der Yen', 'Der Won', 'Die Rupie'],
    fact: 'Die Währung Chinas ist der Renminbi, was Volksgeld bedeutet. Seine Haupteinheit ist der Yuan.',
  },
  peso_mexico: {
    q: 'Welche Währung nutzt Mexiko?',
    a: ['Der Peso', 'Der Real', 'Der Dollar', 'Der Sol'],
    fact: 'Mexiko nutzt den Peso. Das $-Zeichen stand für den Peso, bevor es für den US-Dollar verwendet wurde.',
  },
  konnichiwa: {
    q: 'In welcher Sprache bedeutet «Konnichiwa» Hallo?',
    a: ['Japanisch', 'Chinesisch', 'Koreanisch', 'Thailändisch'],
    fact: 'Konnichiwa ist auf Japanisch ein Gruß für tagsüber. Morgens sagt man ohayō.',
  },
  namaste: {
    q: 'In welcher dieser Sprachen ist «Namaste» ein Gruß?',
    a: ['Hindi', 'Thailändisch', 'Persisch', 'Türkisch'],
    fact: 'Namaste sagt man mit aneinandergelegten Handflächen. Es bedeutet «Ich verneige mich vor dir».',
  },
  ciao: {
    q: 'In welcher Sprache bedeutet «Ciao» Hallo und Tschüss?',
    a: ['Italienisch', 'Spanisch', 'Portugiesisch', 'Französisch'],
    fact: 'Ciao kommt von einer alten venezianischen Wendung, die «Ihr Diener» bedeutet.',
  },
  poutine: {
    q: 'Aus welchem Land kommt Poutine, Pommes mit Käsebruch und Bratensoße?',
    fact: 'Poutine wurde in den 1950er-Jahren zuerst in Quebec, Kanada, serviert.',
  },
  haggis: {
    q: 'Haggis ist das Nationalgericht welcher Nation?',
    a: ['Schottland', 'Irland', 'Wales', 'England'],
    fact: 'Haggis wird in Schottland jedes Jahr am 25. Januar zur Burns Night gegessen, nachdem ihm ein Gedicht vorgetragen wurde.',
  },
  pho: {
    q: 'Aus welchem Land kommt Pho, eine Nudelsuppe?',
    fact: 'Pho wurde Anfang des 20. Jahrhunderts zuerst im Norden Vietnams gekocht. Oft isst man sie zum Frühstück.',
  },
  tea_per_person: {
    q: 'In welchem Land trinken die Menschen pro Kopf den meisten Tee?',
    fact: 'Menschen in der Türkei trinken jeweils etwa 3 Kilogramm Tee im Jahr, serviert in kleinen tulpenförmigen Gläsern.',
  },
  coffee_per_person: {
    q: 'In welchem Land trinken die Menschen pro Kopf den meisten Kaffee?',
    fact: 'Finnen trinken jeweils etwa 12 Kilogramm Kaffee im Jahr. An den meisten Arbeitsplätzen gehören zwei Kaffeepausen fest zum Arbeitstag.',
  },
  bollywood: {
    q: 'In welcher Stadt werden Bollywood-Filme hauptsächlich gedreht?',
    a: ['Mumbai', 'Delhi', 'Kalkutta', 'Chennai'],
    fact: 'Der Name Bollywood verbindet Bombay, den alten Namen Mumbais, mit Hollywood.',
  },
  nollywood: {
    q: 'Nollywood ist die Filmindustrie welches Landes?',
    fact: 'Nigerias Nollywood dreht jedes Jahr mehr Filme als Hollywood, oft mit sehr kleinem Budget.',
  },
  rouble: {
    q: 'Welche Währung nutzt Russland?',
    a: ['Der Rubel', 'Der Złoty', 'Die Krone', 'Der Lew'],
    fact: 'Der Rubel ist eine der ältesten Währungen Europas und wird seit dem 14. Jahrhundert genutzt.',
  },
  swiss_franc: {
    q: 'Welche Währung nutzt die Schweiz?',
    a: ['Der Franken', 'Der Euro', 'Die Krone', 'Die Mark'],
    fact: 'Die Schweiz nutzt den Schweizer Franken. Sie ist nicht in der Europäischen Union und hat den Euro nie eingeführt.',
  },
  rand: {
    q: 'Welche Währung nutzt Südafrika?',
    a: ['Der Rand', 'Der Schilling', 'Der Naira', 'Der Dinar'],
    fact: 'Der Rand ist nach dem Witwatersrand benannt, dem Höhenzug bei Johannesburg, wo 1886 Gold gefunden wurde.',
  },
  real_brazil: {
    q: 'Welche Währung nutzt Brasilien?',
    a: ['Der Real', 'Der Peso', 'Der Escudo', 'Der Sol'],
    fact: 'Brasilien nutzt seit 1994 den Real. Auf seinen Scheinen sind Tiere wie der Jaguar und das Goldene Löwenäffchen zu sehen.',
  },
  won: {
    q: 'Welche Währung nutzt Südkorea?',
    a: ['Der Won', 'Der Yen', 'Der Yuan', 'Der Baht'],
    fact: 'Won, Yen und Yuan stammen alle vom selben chinesischen Wort, das rund bedeutet.',
  },
  baht: {
    q: 'Welche Währung nutzt Thailand?',
    a: ['Der Baht', 'Die Rupiah', 'Der Dong', 'Der Peso'],
    fact: 'Der Baht war zuerst eine Gewichtseinheit für Silber. Jeder thailändische Geldschein zeigt den König.',
  },
  lira: {
    q: 'Welche Währung nutzt die Türkei?',
    a: ['Die Lira', 'Der Dinar', 'Der Rial', 'Der Euro'],
    fact: '2005 strich die Türkei sechs Nullen aus ihrer Währung. Eine neue Lira ersetzte 1.000.000 alte.',
  },
  shekel: {
    q: 'Welche Währung nutzt Israel?',
    a: ['Der Schekel', 'Der Dinar', 'Das Pfund', 'Die Lira'],
    fact: 'Der Schekel war in der Antike eine Gewichtseinheit und wird in der Bibel erwähnt.',
  },
  jambo: {
    q: 'In welcher Sprache bedeutet «Jambo» Hallo?',
    a: ['Swahili', 'Zulu', 'Amharisch', 'Yoruba'],
    fact: 'Swahili wird von zig Millionen Menschen in Ostafrika gesprochen, von Kenia und Tansania bis Uganda.',
  },
  aloha: {
    q: 'In welcher Sprache bedeutet «Aloha» Hallo und Tschüss?',
    a: ['Hawaiisch', 'Māori', 'Samoanisch', 'Tahitianisch'],
    fact: 'Aloha bedeutet auch Liebe und Freundlichkeit. Das Hawaiische hat nur 13 Buchstaben.',
  },
  kia_ora: {
    q: 'In welcher Sprache ist «Kia ora» ein Gruß?',
    a: ['Māori', 'Hawaiisch', 'Fidschianisch', 'Tongaisch'],
    fact: 'Kia ora ist Māori für «bleib gesund». Man sagt es in ganz Neuseeland, auf Englisch wie auf Māori.',
  },
  sawasdee: {
    q: 'In welcher Sprache bedeutet «Sawasdee» Hallo?',
    a: ['Thailändisch', 'Vietnamesisch', 'Khmer', 'Malaiisch'],
    fact: 'Im Thailändischen hängen Männer aus Höflichkeit «khrap» und Frauen «kha» an sawasdee an.',
  },
  portuguese_africa: {
    q: 'In welchem dieser afrikanischen Länder ist Portugiesisch Amtssprache?',
    fact: 'Portugiesisch ist Amtssprache in Angola, Mosambik, Guinea-Bissau, Kap Verde sowie São Tomé und Príncipe und seit 2010 auch in Äquatorialguinea.',
  },
  french_americas: {
    q: 'In welchem dieser Länder ist Französisch Amtssprache?',
    fact: 'Haiti hat zwei Amtssprachen, Französisch und Haitianisch. Die meisten Menschen sprechen zu Hause Haitianisch.',
  },
  zloty: {
    q: 'Welche Währung nutzt Polen?',
    a: ['Der Złoty', 'Der Forint', 'Die Krone', 'Der Euro'],
    fact: 'Złoty bedeutet auf Polnisch golden. Polen ist in der Europäischen Union, hat aber seine eigene Währung behalten.',
  },
  dong: {
    q: 'Welche Währung nutzt Vietnam?',
    a: ['Der Dong', 'Der Kip', 'Der Riel', 'Der Baht'],
    fact: 'Vietnam nutzt den Dong. Preise gehen oft in die Hunderttausende, ein Kaffee kann also 50.000 Dong kosten.',
  },
  india_languages: {
    q: 'Wie viele Sprachen sind in der Verfassung Indiens offiziell aufgeführt?',
    a: ['22', '2', '10', '40'],
    fact: 'Die Verfassung Indiens führt 22 Sprachen auf. Die Zentralregierung nutzt Hindi und Englisch.',
  },
  // ─── fun (third batch) ───
  nepal_flag_geometry: {
    q: 'In welchem Land beschreibt die Verfassung Schritt für Schritt, wie man die Flagge zeichnet?',
    fact: 'Die Verfassung Nepals legt Schritt für Schritt und mit genauen Maßen fest, wie die Flagge aus zwei Wimpeln zu zeichnen ist.',
  },
  brazil_flag_sky: {
    q: 'Die Sterne auf der Flagge Brasiliens zeigen den Himmel über welcher Stadt am Tag der Ausrufung der Republik?',
    a: ['Rio de Janeiro', 'São Paulo', 'Brasília', 'Salvador'],
    fact: 'Die Sterne auf der Flagge Brasiliens zeigen den Himmel über Rio de Janeiro am Morgen des 15. November 1889, als Brasilien Republik wurde.',
  },
  philippines_sun_rays: {
    q: 'Wofür stehen die acht Strahlen der Sonne auf der Flagge der Philippinen?',
    a: ['Acht Provinzen, die sich gegen Spanien erhoben', 'Acht Hauptinseln', 'Acht Gründerväter', 'Acht Amtssprachen'],
    fact: 'Jeder Strahl der Sonne steht für eine der acht Provinzen, die sich 1896 als erste gegen die spanische Herrschaft erhoben.',
  },
  us_flag_versions: {
    q: 'Wie viele offizielle Versionen hatte die Flagge der Vereinigten Staaten?',
    a: ['27', '13', '50', '5'],
    fact: 'Die Flagge der Vereinigten Staaten hatte 27 offizielle Versionen, mit neuen Sternen für jeden neuen Bundesstaat. Die Flagge mit 50 Sternen weht seit 1960.',
  },
  saudi_half_mast: {
    q: 'Welche dieser Flaggen wird nie auf halbmast gesetzt?',
    fact: 'Die Flagge Saudi-Arabiens trägt das islamische Glaubensbekenntnis. Deshalb wird sie nie auf halbmast gesetzt, auch nicht bei Trauer.',
  },
  union_jack_upside_down: {
    q: 'Welche dieser Flaggen kann man aus Versehen verkehrt herum hissen?',
    fact: 'Die roten Diagonalstreifen auf dem Union Jack sitzen nicht mittig, daher hat die Flagge ein Oben und Unten. Oft weht sie verkehrt herum, ohne dass es jemand merkt.',
  },
  mauritania_red_stripes: {
    q: 'Welches Land fügte 2017 seiner grünen Flagge mit Halbmond und Stern zwei rote Streifen hinzu?',
    fact: 'Mauretanien fügte 2017 oben und unten einen roten Streifen hinzu, für das Blut derer, die für die Unabhängigkeit kämpften.',
  },
  bolivia_wiphala: {
    q: 'Welches Land hat eine zweite offizielle Flagge, ein Muster aus Quadraten in sieben Farben?',
    fact: 'Seit 2009 nennt die Verfassung Boliviens die Wiphala, ein Schachbrett aus sieben Farben aus den Anden, als Staatssymbol neben der rot-gelb-grünen Flagge.',
  },
  swiss_ships_flag: {
    q: 'In welcher Form führen Schweizer Schiffe auf See die Schweizer Flagge?',
    a: ['Als Rechteck', 'Als Quadrat', 'Als Dreieck', 'Als Kreis'],
    fact: 'An Land ist die Schweizer Flagge quadratisch, Schweizer Schiffe führen aber eine rechteckige Version, passend zu anderen Flaggen auf See.',
  },
  bahrain_points: {
    q: 'Wofür stehen die fünf weißen Zacken auf der Flagge Bahrains?',
    a: ['Die fünf Säulen des Islam', 'Fünf Inseln', 'Fünf Herrscherfamilien', 'Fünf alte Stämme'],
    fact: 'Seit 2002 hat die Flagge Bahrains fünf weiße Zacken am roten Rand, eine für jede der fünf Säulen des Islam.',
  },
  malta_george_cross: {
    q: 'Welche Flagge zeigt eine Tapferkeitsmedaille, die im Zweiten Weltkrieg einem ganzen Land verliehen wurde?',
    fact: 'König Georg VI. verlieh 1942 der ganzen Insel Malta das Georgskreuz, weil sie der Belagerung standhielt. Es sitzt in der Ecke der Flagge Maltas.',
  },
  mongolia_horses: {
    q: 'Welches dieser Länder hat mehr Pferde als Menschen?',
    fact: 'Die Mongolei hat etwa 3,5 Millionen Einwohner und mehr als 4 Millionen Pferde. Kinder lernen oft reiten, bevor sie weit laufen können.',
  },
  japan_vending: {
    q: 'In welchem Land kommt etwa ein Verkaufsautomat auf 30 Menschen?',
    fact: 'Japan hat rund 4 Millionen Verkaufsautomaten. Sie verkaufen heiße Suppe, Regenschirme, Eier und vieles mehr.',
  },
  finland_saunas: {
    q: 'Welches Land hat etwa 3 Millionen Saunen, mehr als eine für je zwei Menschen?',
    fact: 'Finnland hat etwa 3 Millionen Saunen für 5,6 Millionen Menschen. Sogar im Parlamentsgebäude gibt es eine.',
  },
  swiss_shelters: {
    q: 'Welches Land hat für jeden Einwohner einen Platz in einem Atomschutzraum?',
    fact: 'Per Gesetz hält die Schweiz für alle im Land einen Platz in einem Schutzraum bereit. Viele Häuser haben einen im Keller.',
  },
  iceland_no_army: {
    q: 'Welches NATO-Mitglied hat keine eigene Armee?',
    fact: 'Island hat seit Jahrhunderten kein stehendes Heer. Es hat eine Küstenwache und Polizei und war 1949 Gründungsmitglied der NATO.',
  },
  oldest_company: {
    q: 'Das älteste bekannte Unternehmen, ein Tempelbauer aus dem Jahr 578, liegt in welchem Land?',
    fact: 'Kongō Gumi baut seit 578 buddhistische Tempel in Japan. Mehr als 1.400 Jahre lang führte es dieselbe Familie.',
  },
  longest_bridge: {
    q: 'Die längste Brücke der Welt, etwa 164 km lang, steht in welchem Land?',
    fact: 'Die Große Brücke Danyang-Kunshan in China trägt eine Schnellfahrstrecke über etwa 164 km, meist über Reisfelder und Seen.',
  },
  deepest_hole: {
    q: 'Das tiefste je von Menschen gegrabene Loch, über 12 km tief, liegt in welchem Land?',
    fact: 'Die Kola-Bohrung in Russland erreichte 1989 eine Tiefe von 12.262 Metern. Sie ist nur etwa 23 cm breit.',
  },
  longest_place_name_nz: {
    q: 'Ein Hügel mit einem Namen aus 85 Buchstaben liegt in welchem Land?',
    fact: 'Ein Hügel in Neuseeland hat einen Māori-Namen mit 85 Buchstaben, der mit Taumata beginnt. Die Einheimischen nennen ihn einfach Taumata Hill.',
  },
  coldest_capital: {
    q: 'Welche Hauptstadt ist im Jahresdurchschnitt die kälteste der Welt?',
    a: ['Ulaanbaatar', 'Moskau', 'Reykjavík', 'Ottawa'],
    fact: 'Ulaanbaatar, die Hauptstadt der Mongolei, liegt im Jahresmittel unter dem Gefrierpunkt. In Winternächten fällt es oft unter minus 30 Grad Celsius.',
  },
  shortest_flight: {
    q: 'Der kürzeste Linienflug der Welt, etwa anderthalb Minuten lang, findet in welchem Land statt?',
    fact: 'Der Flug zwischen den schottischen Inseln Westray und Papa Westray dauert etwa 90 Sekunden. Der Rekord liegt bei 53 Sekunden.',
  },
  longest_railway: {
    q: 'Die längste Bahnstrecke der Welt führt von Moskau in welche Stadt?',
    a: ['Wladiwostok', 'Peking', 'Sankt Petersburg', 'Nowosibirsk'],
    fact: 'Die Transsibirische Eisenbahn führt etwa 9.300 km von Moskau nach Wladiwostok. Die Fahrt dauert etwa eine Woche.',
  },
  wombat_cubes: {
    q: 'Welches australische Tier macht würfelförmigen Kot?',
    a: ['Der Wombat', 'Der Koala', 'Das Känguru', 'Das Schnabeltier'],
    fact: 'Wombats machen würfelförmigen Kot und stapeln ihn auf Steinen und Baumstämmen, um ihr Revier zu markieren. Die Würfel rollen nicht weg.',
  },
  banana_exports: {
    q: 'Welches Land verkauft mehr Bananen ins Ausland als jedes andere?',
    fact: 'Ecuador exportiert mehr Bananen als jedes andere Land. Indien baut mehr an, isst aber fast alle selbst.',
  },
  pink_dolphins: {
    q: 'In welchem Fluss leben rosa Delfine?',
    a: ['Im Amazonas', 'Im Nil', 'In der Donau', 'Im Mississippi'],
    fact: 'Amazonasdelfine werden mit dem Alter immer rosafarbener. Sie können den Hals biegen, um zwischen überfluteten Bäumen zu schwimmen.',
  },
  christmas_island_crabs: {
    q: 'Jedes Jahr wandern zig Millionen rote Krabben auf der Weihnachtsinsel zum Meer. Zu welchem Land gehört die Insel?',
    fact: 'Die Weihnachtsinsel gehört zu Australien. Während der Krabbenwanderung werden Straßen gesperrt und eigens Brücken für die Krabben gebaut.',
  },
  snow_monkeys: {
    q: 'Affen, die im Winter in heißen Quellen baden, leben in welchem Land?',
    fact: 'Die Schneeaffen Japans wärmen sich in heißen Quellen in den Bergen. Sie leben weiter nördlich als alle anderen Affen.',
  },
  baikal_water: {
    q: 'Wie viel des nicht gefrorenen Süßwassers an der Erdoberfläche liegt im Baikalsee?',
    a: ['Etwa ein Fünftel', 'Etwa die Hälfte', 'Etwa ein Zehntel', 'Etwa ein Hundertstel'],
    fact: 'Der Baikalsee in Russland enthält etwa ein Fünftel des nicht gefrorenen Süßwassers an der Erdoberfläche, mehr als alle Großen Seen zusammen.',
  },
  cano_cristales: {
    q: 'Caño Cristales, ein Fluss, der rot, gelb, grün und blau leuchtet, liegt in welchem Land?',
    fact: 'Der Caño Cristales in Kolumbien heißt Fluss der fünf Farben. Eine Pflanze auf seinem Grund färbt sich jedes Jahr für einige Monate leuchtend rot.',
  },
  pamukkale: {
    q: 'Pamukkale mit seinen weißen Terrassen voller warmer Mineralbecken liegt in welchem Land?',
    fact: 'Pamukkale heißt auf Türkisch Baumwollburg. Die weißen Terrassen bestehen aus Mineralien, die heißes Quellwasser zurückgelassen hat.',
  },
  glowworm_caves: {
    q: 'Die Waitomo-Höhlen, erleuchtet von Tausenden Glühwürmchen, liegen in welchem Land?',
    fact: 'Die Waitomo-Höhlen in Neuseeland leuchten blau von Tausenden winzigen Glühwürmchen an der Decke. Besucher sehen sie im Dunkeln vom Boot aus.',
  },
  green_sahara: {
    q: 'Was war ein Großteil der Sahara vor etwa 6.000 Jahren?',
    a: ['Grasland mit Seen', 'Mit Eis bedeckt', 'Unter dem Meer', 'Dichter Kiefernwald'],
    fact: 'Die Sahara war bis vor etwa 5.000 Jahren grün, mit Seen, Flusspferden und Giraffen. Felsbilder dort zeigen sie noch heute.',
  },
  sahara_dust: {
    q: 'Staub aus welcher Wüste hilft, den Regenwald am Amazonas zu düngen?',
    a: ['Die Sahara', 'Die Gobi', 'Die Atacama', 'Die Kalahari'],
    fact: 'Der Wind trägt Staub aus der Sahara über den Atlantik. Er bringt Mineralien mit, die Pflanzen am Amazonas wachsen lassen.',
  },
  lake_natron: {
    q: 'Der Natronsee, so salzig und heiß, dass kaum Tiere darin leben können, liegt in welchem Land?',
    fact: 'Der Natronsee in Tansania kann rot und heißer als 40 Grad Celsius sein. Kaum ein Tier hält das aus, doch Millionen Flamingos brüten dort.',
  },
  longest_cave: {
    q: 'Das längste bekannte Höhlensystem der Welt liegt in welchem Land?',
    fact: 'Die Mammoth Cave in den Vereinigten Staaten hat mehr als 680 km kartierte Gänge. Die Son-Doong-Höhle in Vietnam ist die größte Höhle nach Volumen.',
  },
  lake_nyos: {
    q: 'Ein See in welchem Land stieß 1986 plötzlich eine tödliche Gaswolke aus?',
    fact: 'Der Nyos-See in Kamerun stieß 1986 eine riesige Wolke aus Kohlendioxid aus. Heute lassen Rohre das Gas langsam entweichen.',
  },
  antarctic_ice_depth: {
    q: 'Wie dick ist das Eis der Antarktis an seiner dicksten Stelle ungefähr?',
    a: ['Etwa 4,8 km', 'Etwa 500 m', 'Etwa 50 m', 'Etwa 20 km'],
    fact: 'Das Eis der Antarktis ist stellenweise fast 4,8 km dick. Würde es ganz schmelzen, stiege das Meer um etwa 58 Meter.',
  },
  snake_island: {
    q: 'Die Schlangeninsel, die Besucher wegen ihrer Giftschlangen nicht betreten dürfen, liegt vor der Küste welches Landes?',
    fact: 'Auf der Schlangeninsel vor Brasilien lebt die Goldene Lanzenotter, eine Giftschlange, die es nirgends sonst gibt. Nur Forscher und die Marine dürfen an Land.',
  },
  coco_de_mer: {
    q: 'Der größte Samen der Welt, die Seychellennuss, wächst wild in welchem Land?',
    fact: 'Die Seychellenpalme wächst wild nur auf den Seychellen. Ihr Samen kann mehr als 20 kg wiegen.',
  },
  russia_pluto: {
    q: 'Welches Land hat eine größere Fläche als die Oberfläche des Zwergplaneten Pluto?',
    fact: 'Russland umfasst etwa 17,1 Millionen Quadratkilometer. Pluto hat etwa 16,7 Millionen Quadratkilometer Oberfläche.',
  },
  africa_size: {
    q: 'Welcher Kontinent ist größer als China, Indien und die Vereinigten Staaten zusammen?',
    a: ['Afrika', 'Südamerika', 'Europa', 'Antarktika'],
    fact: 'Afrika umfasst mehr als 30 Millionen Quadratkilometer. Die meisten Weltkarten lassen es viel kleiner aussehen, als es ist.',
  },
  rome_north: {
    q: 'Welche dieser Städte liegt weiter nördlich als New York?',
    a: ['Rom', 'Kairo', 'Mexiko-Stadt', 'Tokio'],
    fact: 'Rom liegt etwas weiter nördlich als New York. Warme Meeresströmungen machen weite Teile Europas milder als Orte auf gleicher Breite.',
  },
  point_nemo: {
    q: 'Point Nemo, der Ort im Meer, der am weitesten von jedem Land entfernt ist, liegt in welchem Ozean?',
    a: ['Im Pazifik', 'Im Atlantik', 'Im Indischen Ozean', 'Im Südlichen Ozean'],
    fact: 'Point Nemo im Südpazifik liegt etwa 2.700 km vom nächsten Land entfernt. Alte Raumfahrzeuge werden dort absichtlich versenkt.',
  },
  pheasant_island: {
    q: 'Die Fasaneninsel wechselt alle sechs Monate zwischen Frankreich und welchem anderen Land?',
    fact: 'Die Fasaneninsel liegt in einem Grenzfluss und gehört ein halbes Jahr zu Spanien und das andere halbe Jahr zu Frankreich.',
  },
  baarle: {
    q: 'In der Stadt Baarle verläuft die Grenze durch Cafés und Häuser. Welche zwei Länder teilen sie sich?',
    a: ['Belgien und die Niederlande', 'Frankreich und Spanien', 'Deutschland und Österreich', 'Schweden und Norwegen'],
    fact: 'Baarle ist ein Flickenteppich aus belgischem und niederländischem Gebiet. Ein Haus gehört zu dem Land, in dem seine Haustür liegt.',
  },
  gambia_senegal: {
    q: 'Welches Land ist bis auf seine kurze Küste ganz vom Senegal umgeben?',
    fact: 'Gambia folgt dem Gambia-Fluss ins Landesinnere und ist nirgends breiter als etwa 50 km.',
  },
  tristan_da_cunha: {
    q: 'Tristan da Cunha, oft die abgelegenste bewohnte Insel genannt, gehört zu welchem Land?',
    fact: 'Tristan da Cunha ist eine britische Insel im Südatlantik, etwa 2.400 km von der nächsten Stadt entfernt. Dort leben weniger als 300 Menschen.',
  },
  france_brazil_border: {
    q: 'Mit welchem Land hat Frankreich seine längste Landgrenze?',
    fact: 'Französisch-Guayana, ein Teil Frankreichs in Südamerika, hat etwa 730 km Grenze mit Brasilien. Das ist mehr als die Grenze zu Spanien.',
  },
  turkey_in_asia: {
    q: 'Wie viel der Türkei liegt ungefähr in Asien?',
    a: ['Etwa 97 %', 'Etwa die Hälfte', 'Etwa 75 %', 'Etwa 10 %'],
    fact: 'Etwa 97 % der Türkei liegen in Asien. Nur der kleine Teil um Istanbul und Edirne liegt in Europa.',
  },
  sri_lanka_capital: {
    q: 'Colombo ist die größte Stadt Sri Lankas. Welche Stadt ist die offizielle Hauptstadt?',
    a: ['Sri Jayawardenepura Kotte', 'Kandy', 'Galle', 'Jaffna'],
    fact: 'Das Parlament Sri Lankas tagt in Sri Jayawardenepura Kotte, direkt neben Colombo.',
  },
  mexico_city_sinking: {
    q: 'Welche Hauptstadt sinkt um bis zu 50 cm im Jahr, weil Wasser unter ihr abgepumpt wird?',
    a: ['Mexiko-Stadt', 'Lima', 'Madrid', 'Kairo'],
    fact: 'Mexiko-Stadt wurde auf einem alten Seebett gebaut. Weil Grundwasser abgepumpt wird, sinken Teile der Stadt um bis zu 50 cm im Jahr.',
  },
  spain_time_zone: {
    q: 'Welches Land nutzt die Mitteleuropäische Zeit, obwohl es größtenteils westlich von Greenwich liegt?',
    fact: 'Spanien stellte 1940 seine Uhren auf die Zeit Deutschlands um und hat sie seitdem so gelassen.',
  },
  detroit_canada: {
    q: 'In welchem Land ist man, wenn man von Detroit aus den Fluss nach Süden überquert?',
    fact: 'Windsor in Kanada liegt direkt südlich von Detroit, auf der anderen Seite des Detroit River.',
  },
  lake_chad_shrinking: {
    q: 'Um wie viel ist der Tschadsee seit den 1960er-Jahren ungefähr geschrumpft?',
    a: ['Um etwa 90 %', 'Um etwa 10 %', 'Um etwa 25 %', 'Um etwa die Hälfte'],
    fact: 'Der Tschadsee hat seit den 1960er-Jahren etwa 90 % seiner Fläche verloren, durch Dürre und Wasser für die Landwirtschaft.',
  },
  mongolia_two_neighbours: {
    q: 'Welches Land grenzt nur an Russland und China?',
    fact: 'Die Mongolei liegt zwischen Russland und China und berührt kein anderes Land. Kasachstan kommt ihr bis auf etwa 40 km nahe.',
  },
  cape_agulhas: {
    q: 'Was ist die Südspitze Afrikas?',
    a: ['Das Kap Agulhas', 'Das Kap der Guten Hoffnung', 'Kap Hoorn', 'Kap Verde'],
    fact: 'Die Südspitze Afrikas ist das Kap Agulhas in Südafrika, nicht das Kap der Guten Hoffnung. Dort treffen Atlantik und Indischer Ozean aufeinander.',
  },
  cleopatra_pyramid: {
    q: 'Kleopatra lebte zeitlich näher an der Mondlandung als am Bau von was?',
    a: ['Der Cheops-Pyramide', 'Dem Parthenon', 'Dem Kolosseum', 'Den ersten Olympischen Spielen'],
    fact: 'Die Cheops-Pyramide wurde etwa 2.500 Jahre vor der Geburt Kleopatras gebaut. Die Mondlandung kam etwa 2.000 Jahre nach ihr.',
  },
  oxford_aztecs: {
    q: 'An der Universität Oxford wurde schon gelehrt, bevor welche Stadt gegründet wurde?',
    a: ['Tenochtitlan', 'Rom', 'Athen', 'London'],
    fact: 'In Oxford wurde spätestens 1096 gelehrt. Die Azteken gründeten ihre Hauptstadt Tenochtitlan 1325.',
  },
  mammoths_pyramids: {
    q: 'Als die Pyramiden gebaut wurden, lebten auf einer Arktisinsel noch Wollhaarmammuts. Zu welchem Land gehört die Insel heute?',
    fact: 'Wollhaarmammuts überlebten auf der russischen Wrangelinsel bis vor etwa 4.000 Jahren, Jahrhunderte nach der Fertigstellung der Cheops-Pyramide.',
  },
  emu_war: {
    q: 'In welchem Land wurden 1932 Soldaten in den Großen Emu-Krieg geschickt?',
    fact: 'Australische Soldaten mit Maschinengewehren sollten 1932 Emus davon abhalten, die Ernte zu fressen. Die Emus waren zu schnell, und die Soldaten gaben auf.',
  },
  guillotine_1977: {
    q: 'Welches Land nutzte 1977, im Jahr von Star Wars, noch die Guillotine?',
    fact: 'Die letzte Hinrichtung mit der Guillotine fand in Frankreich im September 1977 statt. Frankreich schaffte die Todesstrafe 1981 ab.',
  },
  tomato_origin: {
    q: 'Aus welchem Teil der Welt stammen Tomaten, heute aus der italienischen Küche nicht wegzudenken?',
    a: ['Aus Amerika', 'Aus Asien', 'Aus Afrika', 'Aus Australien'],
    fact: 'Tomaten kamen im 16. Jahrhundert aus Amerika nach Europa. Viele Europäer zogen sie anfangs nur als Zierpflanze.',
  },
  mongol_empire: {
    q: 'Welches Reich beherrschte das größte zusammenhängende Gebiet der Geschichte?',
    a: ['Das Mongolische Reich', 'Das Römische Reich', 'Das Britische Weltreich', 'Das Inkareich'],
    fact: 'Auf seinem Höhepunkt reichte das Mongolische Reich von Korea bis Ungarn. Das Britische Weltreich war größer, aber über die ganze Welt verteilt.',
  },
  inca_quipu: {
    q: 'Womit hielten die Inka Aufzeichnungen fest?',
    a: ['Mit geknoteten Schnüren', 'Mit Tontafeln', 'Mit Papierrollen', 'Mit geschnitzten Knochen'],
    fact: 'Die Inka nutzten Quipu, Schnüre mit Knoten an verschiedenen Stellen und in verschiedenen Farben, um Zahlen, Steuern und mehr festzuhalten.',
  },
  canberra_design: {
    q: 'Architekten aus welchem Land entwarfen Canberra, die Hauptstadt Australiens?',
    fact: 'Walter Burley Griffin und Marion Mahony Griffin aus den Vereinigten Staaten gewannen 1912 einen weltweiten Wettbewerb für den Entwurf Canberras.',
  },
  brasilia_year: {
    q: 'Brasília wurde in etwa vier Jahren aus dem Nichts gebaut. In welchem Jahr wurde es Hauptstadt?',
    a: ['1960', '1900', '1922', '1985'],
    fact: 'Brasília wurde 1960 Hauptstadt Brasiliens. Von oben sieht der Stadtplan aus wie ein Flugzeug oder ein Vogel.',
  },
  secret_ballot: {
    q: 'Die geheime Wahl, bei der man privat auf einem gedruckten Stimmzettel wählt, gab es zuerst in welchem Land?',
    fact: 'Zwei australische Kolonien nutzten 1856 als erste die geheime Wahl. Anderswo hieß sie lange der australische Stimmzettel.',
  },
  turkey_alphabet: {
    q: 'Welches Land wechselte 1928 von der arabischen Schrift zum lateinischen Alphabet?',
    fact: 'Die Türkei wechselte 1928 zum lateinischen Alphabet. Innerhalb weniger Monate mussten Zeitungen und Schilder es verwenden.',
  },
  swiss_guard: {
    q: 'Seit 1506 wird der Papst von Soldaten aus welchem Land bewacht?',
    fact: 'Die Garde des Papstes im Vatikan besteht aus katholischen Schweizer Männern. Ihre gestreiften Uniformen sind blau, rot und gelb.',
  },
  train_early_apology: {
    q: 'Eine Bahngesellschaft in welchem Land entschuldigte sich, weil ein Zug 20 Sekunden zu früh abfuhr?',
    fact: 'Eine Bahngesellschaft bei Tokio entschuldigte sich 2017 für die Unannehmlichkeiten, als ein Zug 20 Sekunden zu früh abfuhr.',
  },
  wife_carrying: {
    q: 'Die Weltmeisterschaft im Frauentragen findet jedes Jahr in welchem Land statt?',
    fact: 'Das Rennen findet in Sonkajärvi in Finnland statt. Das Siegerpaar bekommt das Gewicht der Frau in Bier.',
  },
  la_tomatina: {
    q: 'La Tomatina, bei der Tausende Menschen sich mit Tomaten bewerfen, findet in welchem Land statt?',
    fact: 'La Tomatina findet jeden August in Buñol bei Valencia in Spanien statt. In einer Stunde werden mehr als 100 Tonnen Tomaten geworfen.',
  },
  monkey_buffet: {
    q: 'Welches Land veranstaltet jedes Jahr ein Festmahl nur für Affen?',
    fact: 'Lopburi in Thailand tischt jeden November seinen Tausenden Affen ein Büfett aus Obst und Süßigkeiten auf, als Dank dafür, dass sie Besucher anlocken.',
  },
  gross_national_happiness: {
    q: 'Welches Land misst seinen Fortschritt am Bruttonationalglück?',
    fact: 'Die Regierung Bhutans zählt Glück, Gesundheit und Natur, nicht nur Geld, wenn sie beurteilt, wie es dem Land geht.',
  },
  icelandic_names: {
    q: 'In welchem Land werden die meisten Nachnamen aus dem Vornamen eines Elternteils gebildet, wie Jónsdóttir?',
    fact: 'Die meisten Isländer sind nach einem Elternteil benannt: ein Sohn von Jón heißt Jónsson, eine Tochter Jónsdóttir. Sogar das Telefonbuch ordnet nach Vornamen.',
  },
  trafalgar_tree: {
    q: 'Welches Land schenkt London seit 1947 jedes Jahr den Weihnachtsbaum am Trafalgar Square?',
    fact: 'Oslo schickt jedes Jahr einen Baum nach London, als Dank für die britische Hilfe im Zweiten Weltkrieg.',
  },
  ice_hotel: {
    q: 'Ein Hotel aus Eis und Schnee, das seit 1989 jeden Winter neu gebaut wird, steht in welchem Land?',
    fact: 'Das Icehotel in Jukkasjärvi in Schweden wird jeden Winter aus Flusseis gebaut und schmilzt im Frühling zurück in den Fluss.',
  },
  saint_nicholas: {
    q: 'Der heilige Nikolaus, das Vorbild des Weihnachtsmanns, lebte im heutigen welchem Land?',
    fact: 'Der heilige Nikolaus war im 4. Jahrhundert Bischof von Myra an der Südküste der heutigen Türkei. Er war für heimliche Geschenke bekannt.',
  },
  badminton_name: {
    q: 'Badminton ist nach einem Landsitz in welchem Land benannt?',
    fact: 'Badminton hat seinen Namen vom Badminton House in England, wo das Spiel im 19. Jahrhundert gespielt wurde.',
  },
  vatican_latin_atm: {
    q: 'Geldautomaten in welchem Land bieten eine Anleitung auf Latein?',
    fact: 'An Geldautomaten in der Vatikanstadt kann man Latein wählen, die Amtssprache des Heiligen Stuhls.',
  },
  santa_postcode: {
    q: 'Welches Land gab dem Weihnachtsmann eine eigene Postleitzahl, H0H 0H0?',
    fact: 'Die kanadische Post gab dem Weihnachtsmann die Postleitzahl H0H 0H0. Freiwillige beantworten die Briefe der Kinder in vielen Sprachen.',
  },
  nintendo_cards: {
    q: 'Nintendo wurde 1889 in Japan gegründet, um was herzustellen?',
    a: ['Spielkarten', 'Spielzeugeisenbahnen', 'Radios', 'Fahrräder'],
    fact: 'Nintendo begann mit Hanafuda, japanischen Spielkarten mit Blumenmotiven. Die Firma stellt sie bis heute her.',
  },
  kit_kat_flavours: {
    q: 'In welchem Land gab es schon mehr als 300 Sorten Kit Kat?',
    fact: 'In Japan gab es Kit Kat mit Geschmack wie Grüntee, Sake und Wasabi. Der Name klingt wie kitto katsu, du wirst sicher gewinnen.',
  },
  christmas_book_flood: {
    q: 'In welchem Land ist es Brauch, an Heiligabend Bücher zu verschenken und die Nacht mit Lesen zu verbringen?',
    fact: 'Die Isländer nennen es Jólabókaflóð, die Weihnachtsbücherflut. Die meisten neuen Bücher erscheinen in den Wochen vor Weihnachten.',
  },
  south_africa_flag_1994: {
    q: 'In welchem Jahr wurde die heutige Flagge Südafrikas zum ersten Mal gehisst, als die Apartheid endete?',
    a: ['1994', '1961', '1910', '2004'],
    fact: 'Die Flagge Südafrikas wurde am 27. April 1994 zum ersten Mal gehisst, am Tag der ersten Wahl, die allen Bevölkerungsgruppen offenstand.',
  },
  japan_flag_law: {
    q: 'In welchem Jahr machte Japan den Hinomaru per Gesetz zur offiziellen Flagge?',
    a: ['1999', '1868', '1945', '1964'],
    fact: 'Die rote Scheibe stand schon seit Jahrhunderten für Japan, wurde aber erst 1999 per Gesetz zur offiziellen Nationalflagge.',
  },
  union_flag_1801: {
    q: 'Der Union Jack bekam 1801 seine heutige Form, als ein rotes Diagonalkreuz für welches Land hinzukam?',
    fact: 'Im Jahr 1801 kam das rote Kreuz des heiligen Patrick für Irland hinzu. Seitdem hat der Union Jack sein heutiges Aussehen.',
  },
  canada_flag_1965: {
    q: 'In welchem Jahr wurde die Ahornblattflagge Kanadas zum ersten Mal gehisst?',
    a: ['1965', '1867', '1931', '1982'],
    fact: 'Die Ahornblattflagge Kanadas wurde am 15. Februar 1965 zum ersten Mal gehisst. Heute wird an diesem Tag der Tag der kanadischen Nationalflagge gefeiert.',
  },
  nz_flag_vote: {
    q: 'Welches Land stimmte 2016 in einer Volksabstimmung dafür, seine Flagge zu behalten statt eines neuen Entwurfs?',
    fact: 'Neuseeland stimmte 2015 und 2016 zweimal über eine neue Flagge ab. Am Ende wollten 57 % die alte behalten.',
  },
  nile_longest_africa: {
    q: 'Welcher ist der längste Fluss Afrikas?',
    a: ['Der Nil', 'Der Kongo', 'Der Niger', 'Der Sambesi'],
    fact: 'Der Nil fließt etwa 6.650 km nach Norden und mündet in Ägypten ins Mittelmeer.',
  },
  amazon_longest_south_america: {
    q: 'Welcher ist der längste Fluss Südamerikas?',
    a: ['Der Amazonas', 'Der Paraná', 'Der Orinoco', 'Der Magdalena'],
    fact: 'Der Amazonas durchquert den Kontinent von den Anden in Peru bis zum Atlantik in Brasilien.',
  },
  largest_hot_desert: {
    q: 'Welche ist die größte heiße Wüste der Welt?',
    a: ['Die Sahara', 'Die Arabische Wüste', 'Die Gobi', 'Die Kalahari'],
    fact: 'Die Sahara erstreckt sich über etwa 9 Millionen Quadratkilometer in Nordafrika. Nur die Kältewüsten der Antarktis und der Arktis sind größer.',
  },
  russia_land_share: {
    q: 'Wie viel der Landfläche der Erde nimmt Russland ungefähr ein?',
    a: ['Etwa ein Achtel', 'Etwa ein Drittel', 'Etwa ein Zwanzigstel', 'Etwa die Hälfte'],
    fact: 'Russland umfasst etwa 17,1 Millionen Quadratkilometer, etwa ein Achtel der Landfläche der Erde.',
  },
  vatican_population: {
    q: 'Wie viele Menschen leben ungefähr in der Vatikanstadt?',
    a: ['Etwa 800', 'Etwa 8.000', 'Etwa 80', 'Etwa 80.000'],
    fact: 'In der Vatikanstadt leben weniger als 1.000 Menschen. Sie ist nach Fläche und Einwohnern das kleinste Land der Welt.',
  },
  world_eight_billion: {
    q: 'In welchem Jahr erreichte die Weltbevölkerung laut den Vereinten Nationen 8 Milliarden?',
    a: ['2022', '2000', '2011', '2030'],
    fact: 'Die Vereinten Nationen erklärten den 15. November 2022 zum Tag, an dem die Welt 8 Milliarden Menschen erreichte. Die 7 Milliarden waren 2011 erreicht.',
  },
  pacific_share: {
    q: 'Wie viel der Erdoberfläche bedeckt der Pazifik ungefähr?',
    a: ['Etwa ein Drittel', 'Etwa ein Zehntel', 'Etwa die Hälfte', 'Etwa zwei Drittel'],
    fact: 'Der Pazifik bedeckt etwa ein Drittel der Erdoberfläche, mehr als alle Landflächen der Erde zusammen.',
  },
  everest_height: {
    q: 'Wie hoch ist der Mount Everest laut der gemeinsamen Messung von Nepal und China aus dem Jahr 2020?',
    a: ['Etwa 8.850 m', 'Etwa 6.950 m', 'Etwa 9.900 m', 'Etwa 7.500 m'],
    fact: 'Nepal und China gaben 2020 gemeinsam eine Höhe von 8.848,86 Metern über dem Meeresspiegel für den Everest bekannt.',
  },
  amazon_countries: {
    q: 'Über wie viele Länder und Gebiete erstreckt sich der Regenwald am Amazonas?',
    a: ['9', '3', '5', '12'],
    fact: 'Der Amazonas-Regenwald bedeckt Teile von Brasilien, Peru, Kolumbien, Venezuela, Ecuador, Bolivien, Guyana, Suriname und Französisch-Guayana. Etwa 60 % liegen in Brasilien.',
  },
  galapagos_name: {
    q: 'Nach welchen Tieren sind die Galápagosinseln benannt?',
    a: ['Riesenschildkröten', 'Vulkane', 'Seelöwen', 'Pinguine'],
    fact: 'Galápago ist ein altes spanisches Wort für Schildkröte. Auf den Inseln leben Riesenschildkröten, die mehr als 100 Jahre alt werden können.',
  },
  great_pyramid_tallest: {
    q: 'Wie lange war die Cheops-Pyramide ungefähr das höchste Bauwerk der Erde?',
    a: ['Etwa 3.800 Jahre', 'Etwa 100 Jahre', 'Etwa 500 Jahre', 'Etwa 10.000 Jahre'],
    fact: 'Die Cheops-Pyramide war etwa 3.800 Jahre lang das höchste Bauwerk der Erde, bis 1311 die Kathedrale von Lincoln in England fertig wurde.',
  },
  magna_carta: {
    q: 'In welchem Jahr stimmte König Johann von England der Magna Carta zu?',
    a: ['1215', '1066', '1492', '1776'],
    fact: 'Die Magna Carta von 1215 legte fest, dass sich auch der König an das Gesetz halten muss.',
  },
  un_founded: {
    q: 'In welchem Jahr wurden die Vereinten Nationen gegründet?',
    a: ['1945', '1919', '1955', '1960'],
    fact: 'Die Vereinten Nationen wurden 1945 nach dem Zweiten Weltkrieg mit 51 Mitgliedsländern gegründet. Heute sind es 193.',
  },
  channel_tunnel: {
    q: 'In welchem Jahr wurde der Eurotunnel zwischen England und Frankreich eröffnet?',
    a: ['1994', '1964', '1984', '2004'],
    fact: 'Der Eurotunnel wurde 1994 eröffnet. Sein Abschnitt unter dem Meer ist etwa 38 km lang, der längste Eisenbahntunnel unter dem Meer weltweit.',
  },
  panama_canal_year: {
    q: 'In welchem Jahr wurde der Panamakanal eröffnet?',
    a: ['1914', '1869', '1945', '1880'],
    fact: 'Der Panamakanal wurde 1914 eröffnet. Schiffe mussten nicht mehr ganz um Südamerika herumfahren.',
  },
  everest_first_ascent: {
    q: 'In welchem Jahr erreichten Edmund Hillary und Tenzing Norgay als Erste den Gipfel des Mount Everest?',
    a: ['1953', '1923', '1969', '1975'],
    fact: 'Edmund Hillary aus Neuseeland und Tenzing Norgay, ein Sherpa aus Nepal, erreichten den Gipfel am 29. Mai 1953.',
  },
  south_pole_first: {
    q: 'Die erste Expedition zum Südpol im Jahr 1911 wurde von einem Forscher aus welchem Land geleitet?',
    fact: 'Der Norweger Roald Amundsen erreichte den Südpol am 14. Dezember 1911, etwa fünf Wochen vor dem Briten Robert Falcon Scott.',
  },
  treaty_of_rome: {
    q: 'Wie viele Länder unterzeichneten 1957 die Römischen Verträge, den Anfang der heutigen Europäischen Union?',
    a: ['6', '12', '3', '27'],
    fact: 'Belgien, Frankreich, Westdeutschland, Italien, Luxemburg und die Niederlande unterzeichneten 1957 die Römischen Verträge.',
  },
  olympics_2024: {
    q: 'Welche Stadt war 2024 Gastgeber der Olympischen Sommerspiele?',
    a: ['Paris', 'Los Angeles', 'Tokio', 'London'],
    fact: 'Paris richtete 2024 die Olympischen Sommerspiele aus, genau 100 Jahre nach den letzten Spielen dort im Jahr 1924.',
  },
  rio_olympics: {
    q: 'Welche Stadt richtete 2016 als erste in Südamerika die Olympischen Sommerspiele aus?',
    a: ['Rio de Janeiro', 'Buenos Aires', 'São Paulo', 'Santiago'],
    fact: 'Rio de Janeiro richtete 2016 die Olympischen Sommerspiele aus, die ersten in Südamerika.',
  },
  qatar_world_cup: {
    q: 'Welches Land richtete 2022 die Fußball-Weltmeisterschaft der Männer aus, die erste im Nahen Osten?',
    fact: 'Katar richtete die Weltmeisterschaft 2022 aus. Es war die erste Weltmeisterschaft der Männer, die im November und Dezember gespielt wurde.',
  },
  world_cup_2026_hosts: {
    q: 'Welches dieser Länder war keiner der drei Gastgeber der Fußball-Weltmeisterschaft der Männer 2026?',
    fact: 'Die Vereinigten Staaten, Kanada und Mexiko richteten die Weltmeisterschaft 2026 gemeinsam aus, die erste mit 48 Mannschaften.',
  },
  first_world_cup: {
    q: 'Welches Land richtete 1930 die erste Fußball-Weltmeisterschaft der Männer aus und gewann sie?',
    fact: 'Uruguay richtete 1930 die erste Weltmeisterschaft aus und schlug Argentinien im Finale in Montevideo 4 zu 2.',
  },
  mona_lisa: {
    q: 'In einem Museum welcher Stadt hängt die Mona Lisa?',
    a: ['Paris', 'Florenz', 'Rom', 'Madrid'],
    fact: 'Der italienische Künstler Leonardo da Vinci malte die Mona Lisa. Sie hängt seit mehr als 200 Jahren im Louvre in Paris.',
  },
  nobel_peace_oslo: {
    q: 'In welcher Stadt wird der Friedensnobelpreis verliehen, während die anderen Nobelpreise in Stockholm vergeben werden?',
    a: ['Oslo', 'Kopenhagen', 'Helsinki', 'Genf'],
    fact: 'Alfred Nobel wollte, dass ein norwegisches Komitee den Friedenspreis vergibt. Er wird jedes Jahr im Dezember in Oslo überreicht.',
  },
};
