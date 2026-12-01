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
  denmark_oldest: {
    q: 'Welches Land hat die älteste Nationalflagge, die noch in Gebrauch ist?',
    fact: 'Die Flagge Dänemarks, der Dannebrog, ist spätestens seit dem 14. Jahrhundert in Gebrauch. Der Sage nach fiel sie 1219 während einer Schlacht vom Himmel.',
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
  longest_river: {
    q: 'Welcher Fluss gilt meist als der längste der Welt?',
    a: ['Nil', 'Amazonas', 'Jangtse', 'Mississippi'],
    fact: 'Der Nil ist etwa 6.650 Kilometer lang. Manche Messungen sehen den Amazonas knapp vorn.',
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
  most_islands: {
    q: 'Welches Land hat die meisten Inseln?',
    fact: 'Schweden hat etwa 267.000 Inseln. Auf weniger als 1.000 davon leben Menschen.',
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
  wettest_place: {
    q: 'In welchem Land liegt das Dorf mit dem höchsten je gemessenen durchschnittlichen Niederschlag?',
    fact: 'In Mawsynram im Nordosten Indiens fallen fast 12 Meter Regen im Jahr, das meiste davon in den Monsunmonaten.',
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
    q: 'Der Pazifische Feuerring ist eine Kette von Vulkanen rund um welchen Ozean?',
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
  carbon_negative: {
    q: 'Welches Land nimmt mehr Kohlendioxid auf, als es ausstößt?',
    fact: 'Wald bedeckt etwa 70 Prozent Bhutans. Laut Verfassung müssen für immer mindestens 60 Prozent Wald bleiben.',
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
  oldest_desert: {
    q: 'In welchem Land liegt die vermutlich älteste Wüste der Welt?',
    fact: 'Die Namib in Namibia ist seit mindestens 55 Millionen Jahren trocken. Ihre Dünen gehören zu den höchsten der Welt.',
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
  coffee_origin: {
    q: 'In welchem Land wurde Kaffee zuerst entdeckt?',
    fact: 'Kaffee stammt aus Äthiopien. Der Legende nach bemerkte ein Ziegenhirte, dass seine Ziegen nach dem Fressen der Beeren nicht schlafen wollten.',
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
  never_colonised_africa: {
    q: 'Welches afrikanische Land wurde außer Liberia nie von einer europäischen Macht kolonisiert?',
    fact: 'Äthiopien schlug 1896 eine italienische Invasion zurück und blieb unabhängig, abgesehen von fünf Jahren italienischer Besatzung ab 1936.',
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
  oldest_parliament: {
    q: 'Welches Land hat das älteste noch bestehende Parlament der Welt?',
    fact: 'Das Parlament Islands, das Althing, trat im Jahr 930 zum ersten Mal zusammen, auf einer offenen Ebene.',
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
  oldest_university: {
    q: 'Die älteste noch bestehende Universität wurde 859 in welchem Land gegründet?',
    fact: 'Die Universität al-Qarawiyyin in Fès, Marokko, wurde 859 von einer Frau gegründet, Fatima al-Fihri.',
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
  tango: {
    q: 'Aus welchem Land kommt der Tango?',
    fact: 'Der Tango entstand in den 1880er-Jahren in den Hafenvierteln von Buenos Aires in Argentinien und Montevideo in Uruguay.',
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
  croissant: {
    q: 'Das Croissant geht auf ein Gebäck aus welchem Land zurück?',
    fact: 'Das Croissant geht auf das Kipferl zurück, ein halbmondförmiges Gebäck aus Österreich. In den 1830er-Jahren kam es nach Paris.',
  },
  chess_origin: {
    q: 'In welchem Land wurde Schach erfunden?',
    fact: 'Schach entstand vor etwa 1.500 Jahren in Indien als Spiel namens Chaturanga. Über Persien verbreitete es sich nach Westen.',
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
  land_of_rabbits: {
    q: 'Welcher Landesname geht vielleicht auf einen antiken Ausdruck für Land der Kaninchen zurück?',
    fact: 'Einer Theorie zufolge benannten phönizische Seefahrer Spanien nach den vielen Kaninchen, die sie an seiner Küste sahen.',
  },
};
