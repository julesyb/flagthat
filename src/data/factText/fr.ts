import type { FactText } from '../factPool/types';

// Translations of the fact pool, keyed by fact id. See ../factPool for the English source.
export const factTextFr: Record<string, FactText> = {
  // ─── flags ───
  nepal_shape: {
    q: "Quel pays a le seul drapeau national qui n'est pas un rectangle ?",
    fact: 'Le drapeau du Népal est formé de deux triangles superposés. Tous les autres drapeaux nationaux sont des rectangles ou des carrés.',
  },
  canada_leaf: {
    q: "Quel pays a une feuille d'érable sur son drapeau ?",
    fact: "Le Canada a adopté le drapeau à la feuille d'érable en 1965. Avant, il arborait un drapeau rouge avec l'Union Jack dans le coin.",
  },
  japan_sun: {
    q: 'Quel drapeau est un disque rouge sur fond blanc ?',
    fact: "Le drapeau du Japon s'appelle le Hinomaru, le disque du soleil. Le Bangladesh et les Palaos ont aussi un seul disque, dans d'autres couleurs.",
  },
  us_stars: {
    q: "Combien d'étoiles y a-t-il sur le drapeau des États-Unis ?",
    a: ['50', '48', '51', '52'],
    fact: "Une étoile pour chacun des 50 États. Le drapeau actuel date de 1960, après qu'Hawaï est devenu un État.",
  },
  us_stripes: {
    q: 'Que représentent les 13 bandes du drapeau des États-Unis ?',
    a: ["Les 13 colonies d'origine", 'Les 13 premiers présidents', 'Les 13 plus grands États', 'Les 13 années fondatrices'],
    fact: 'Les 13 bandes représentent les 13 colonies britanniques qui ont déclaré leur indépendance en 1776.',
  },
  switzerland_square: {
    q: 'Lequel de ces pays a un drapeau carré ?',
    fact: 'Seuls deux pays ont un drapeau carré : la Suisse et la Cité du Vatican.',
  },
  bhutan_dragon: {
    q: 'Quel pays a un dragon sur son drapeau ?',
    fact: 'Le drapeau du Bhoutan montre Druk, le dragon du tonnerre. Le nom que le pays se donne signifie Pays du dragon du tonnerre.',
  },
  mexico_eagle: {
    q: 'Quel drapeau montre un aigle dévorant un serpent sur un cactus ?',
    fact: "Selon la légende aztèque, le peuple devait bâtir sa ville là où il verrait un aigle dévorant un serpent sur un cactus. Cette ville est aujourd'hui Mexico.",
  },
  italy_tricolour: {
    q: 'Vert, blanc et rouge en trois bandes verticales, sans emblème. Quel pays ?',
    fact: "Le drapeau de l'Italie est vert, blanc et rouge. Le Mexique a les mêmes couleurs avec un emblème, et l'Irlande remplace le rouge par de l'orange.",
  },
  france_tricolour: {
    q: 'Bleu, blanc et rouge en trois bandes verticales. Quel pays ?',
    fact: 'Le drapeau tricolore de la France date de la Révolution française. Les Pays-Bas, la Russie et le Luxembourg ont les mêmes couleurs en bandes horizontales.',
  },
  germany_colours: {
    q: 'Quel drapeau a des bandes horizontales noire, rouge et or ?',
    fact: "Le drapeau de l'Allemagne est noir, rouge et or. La Belgique utilise les trois mêmes couleurs en bandes verticales.",
  },
  israel_star: {
    q: 'Quel drapeau a une étoile bleue à six branches ?',
    fact: "Le drapeau d'Israël montre l'étoile de David entre deux bandes bleues. Il a été adopté en 1948.",
  },
  union_jack_australia: {
    q: "Lequel de ces pays a encore l'Union Jack sur son drapeau ?",
    fact: "Outre le Royaume-Uni, quatre pays portent encore l'Union Jack sur leur drapeau : l'Australie, la Nouvelle-Zélande, les Fidji et Tuvalu.",
  },
  most_common_colour: {
    q: 'Quelle couleur figure sur le plus de drapeaux nationaux ?',
    a: ['Rouge', 'Bleu', 'Vert', 'Jaune'],
    fact: 'Le rouge figure sur environ trois drapeaux nationaux sur quatre. Viennent ensuite le blanc et le bleu.',
  },
  china_stars: {
    q: "Combien d'étoiles y a-t-il sur le drapeau de la Chine ?",
    a: ['Cinq', 'Une', 'Quatre', 'Sept'],
    fact: 'Le drapeau de la Chine a une grande étoile et quatre petites. La grande étoile représente le Parti communiste.',
  },
  croatia_checks: {
    q: 'Quel drapeau a un écu à damier rouge et blanc ?',
    fact: 'Le damier de la Croatie compte 25 cases rouges et blanches. Ce motif est un symbole croate depuis le Moyen Âge.',
  },
  cyprus_map: {
    q: 'Lequel de ces drapeaux montre la carte de son propre pays ?',
    fact: "Chypre et le Kosovo sont les deux seuls pays dont le drapeau montre leur propre contour. Chypre a choisi l'orange cuivré et a évité le bleu et le rouge de la Grèce et de la Turquie.",
  },
  cambodia_temple: {
    q: 'Quel pays a un temple célèbre sur son drapeau ?',
    fact: 'Le drapeau du Cambodge montre Angkor Vat, le plus grand monument religieux du monde.',
  },
  mozambique_rifle: {
    q: 'Quel drapeau montre un fusil AK-47 ?',
    fact: "Le drapeau du Mozambique porte un AK-47 croisé avec une houe, sur un livre ouvert. C'est le seul drapeau national avec un fusil d'assaut moderne.",
  },
  indonesia_monaco: {
    q: "Quel drapeau est presque identique à celui de l'Indonésie ?",
    fact: "L'Indonésie et Monaco ont tous deux un drapeau rouge sur blanc. Seules les proportions diffèrent. La Pologne a les deux mêmes couleurs, dans l'autre sens.",
  },
  denmark_oldest: {
    q: 'Quel pays a le plus ancien drapeau national encore utilisé ?',
    fact: 'Le drapeau du Danemark, le Dannebrog, est utilisé depuis au moins le XIVe siècle. Selon la légende, il est tombé du ciel pendant une bataille en 1219.',
  },
  brazil_motto: {
    q: 'Que signifient les mots inscrits sur le drapeau du Brésil ?',
    a: ['Ordre et progrès', 'Unité et liberté', 'Dieu et patrie', 'Paix et justice'],
    fact: 'La banderole porte « Ordem e Progresso », Ordre et progrès. Les étoiles montrent le ciel de Rio de Janeiro le 15 novembre 1889.',
  },
  brazil_stars: {
    q: 'Que représentent les 27 étoiles du drapeau du Brésil ?',
    a: ['Ses États et le district de la capitale', 'Ses héros fondateurs', 'Ses plus grandes villes', 'Ses principaux fleuves'],
    fact: 'Le drapeau du Brésil a 27 étoiles : une pour chacun des 26 États et une pour le District fédéral.',
  },
  southern_cross: {
    q: "Quel groupe d'étoiles figure sur les drapeaux de l'Australie et de la Nouvelle-Zélande ?",
    a: ['La Croix du Sud', 'La Grande Ourse', 'Orion', 'Les Pléiades'],
    fact: "La Croix du Sud figure sur cinq drapeaux nationaux : l'Australie, le Brésil, la Nouvelle-Zélande, la Papouasie-Nouvelle-Guinée et les Samoa.",
  },
  purple_rare: {
    q: 'Quelle couleur ne figure sur presque aucun drapeau national ?',
    a: ['Violet', 'Orange', 'Noir', 'Bleu clair'],
    fact: "La teinture violette coûtait autrefois extrêmement cher. Aujourd'hui, seuls la Dominique (un perroquet) et le Nicaragua (un arc-en-ciel) montrent du violet.",
  },
  lebanon_cedar: {
    q: 'Quel pays a un cèdre sur son drapeau ?',
    fact: "Le cèdre est un symbole du Liban depuis des milliers d'années. Son bois était prisé dans tout le monde antique.",
  },
  uganda_crane: {
    q: 'Quel drapeau montre une grue debout sur une patte ?',
    fact: "La grue royale est l'oiseau national de l'Ouganda. Sur le drapeau, elle lève une patte pour montrer que le pays avance.",
  },
  kenya_shield: {
    q: 'Quel drapeau montre un bouclier massaï et deux lances ?',
    fact: 'Le bouclier et les lances du drapeau du Kenya représentent la défense de la liberté.',
  },
  saudi_sword: {
    q: "Quel drapeau montre une épée sous une ligne d'écriture arabe ?",
    fact: "L'inscription du drapeau de l'Arabie saoudite est la profession de foi islamique. C'est pourquoi le drapeau n'est jamais mis en berne.",
  },
  albania_eagle: {
    q: 'Quel drapeau est un aigle noir à deux têtes sur fond rouge ?',
    fact: "L'aigle de l'Albanie vient de la bannière de Skanderbeg, le héros national du XVe siècle.",
  },
  sri_lanka_lion: {
    q: 'Quel drapeau montre un lion tenant une épée ?',
    fact: 'Le lion du drapeau du Sri Lanka représente les Cinghalais. Les bandes verte et orange représentent les communautés musulmane et tamoule.',
  },
  south_africa_colours: {
    q: "Combien de couleurs y a-t-il sur le drapeau de l'Afrique du Sud ?",
    a: ['Six', 'Trois', 'Quatre', 'Cinq'],
    fact: "Le drapeau de l'Afrique du Sud a six couleurs : rouge, blanc, bleu, vert, jaune et noir. Il a été adopté en 1994.",
  },
  no_crescent: {
    q: "Lequel de ces drapeaux n'a pas de croissant de lune ?",
    fact: "Le drapeau du Maroc est une étoile verte à cinq branches sur fond rouge. La Turquie, le Pakistan et l'Algérie ont tous un croissant et une étoile.",
  },
  no_nordic_cross: {
    q: "Lequel de ces pays n'a pas de croix sur son drapeau ?",
    fact: "Le Danemark, la Suède, la Norvège, la Finlande et l'Islande utilisent tous la croix nordique. Le drapeau de l'Estonie est formé de trois bandes : bleue, noire et blanche.",
  },
  ireland_ivory_coast: {
    q: "Quel pays a pour drapeau celui de l'Irlande en miroir ?",
    fact: "Le drapeau de l'Irlande est vert, blanc, orange. Celui de la Côte d'Ivoire est orange, blanc, vert.",
  },
  netherlands_luxembourg: {
    q: 'Quel drapeau ressemble à celui des Pays-Bas avec un bleu plus clair ?',
    fact: 'Le drapeau du Luxembourg a les mêmes bandes rouge, blanche et bleue que celui des Pays-Bas. Son bleu est plus clair et le drapeau est plus long.',
  },
  liberia_star: {
    q: 'Quel drapeau africain a des bandes rouges et blanches et une seule étoile blanche sur fond bleu ?',
    fact: 'Le Liberia a été fondé par des esclaves affranchis venus des États-Unis, et son drapeau suit le modèle américain. La capitale, Monrovia, porte le nom du président James Monroe.',
  },
  sun_of_may: {
    q: "Un soleil avec un visage figure sur le drapeau de l'Argentine et de quel autre pays ?",
    fact: "Le Soleil de Mai figure sur les drapeaux de l'Argentine et de l'Uruguay. Il rappelle la révolution de mai 1810 contre la domination espagnole.",
  },
  vatican_keys: {
    q: 'Quel drapeau montre deux clés croisées ?',
    fact: "Les clés d'or et d'argent du drapeau de la Cité du Vatican sont les clés de saint Pierre.",
  },
  south_korea_symbol: {
    q: 'Que représente le cercle rouge et bleu du drapeau de la Corée du Sud ?',
    a: ['Le yin et le yang', 'Le soleil levant', 'Une fleur de lotus', 'La pleine lune'],
    fact: 'Le cercle du drapeau de la Corée du Sud est le taegeuk : le yin et le yang, des forces opposées en équilibre.',
  },
  vexillology: {
    q: "Comment s'appelle l'étude des drapeaux ?",
    a: ['La vexillologie', "L'héraldique", 'La numismatique', 'La cartographie'],
    fact: "La vexillologie est l'étude des drapeaux. Le mot vient de « vexillum », un étendard porté par les soldats romains.",
  },
  eu_stars: {
    q: "Combien d'étoiles y a-t-il sur le drapeau de l'Union européenne ?",
    a: ['12', '15', '27', '50'],
    fact: "Le drapeau européen a 12 étoiles. Ce nombre n'a jamais correspondu au nombre de pays membres.",
  },
  red_cross_swiss: {
    q: "L'emblème de la Croix-Rouge est le drapeau de quel pays aux couleurs inversées ?",
    fact: 'La Croix-Rouge a été fondée à Genève en 1863. Son emblème est le drapeau de la Suisse inversé : une croix rouge sur fond blanc.',
  },
  georgia_crosses: {
    q: 'Quel drapeau a cinq croix rouges sur fond blanc ?',
    fact: 'Le drapeau de la Géorgie a une grande croix et quatre petites. Ce motif remonte au Moyen Âge et est revenu en 2004.',
  },
  moon_flags: {
    q: 'Combien de drapeaux des États-Unis ont été plantés sur la Lune ?',
    a: ['Six', 'Un', 'Trois', 'Douze'],
    fact: 'Six missions Apollo ont chacune laissé un drapeau sur la Lune. Des décennies de soleil les ont sans doute blanchis.',
  },
  romania_chad: {
    q: 'Quel drapeau est presque identique à celui de la Roumanie ?',
    fact: 'Le Tchad et la Roumanie ont tous deux des bandes verticales bleue, jaune et rouge. Le bleu du Tchad est légèrement plus foncé.',
  },
  libya_green: {
    q: 'Quel pays avait autrefois un drapeau entièrement vert, sans rien dessus ?',
    fact: "De 1977 à 2011, le drapeau de la Libye était entièrement vert. C'était le seul drapeau national d'une seule couleur et sans motif.",
  },
  paraguay_two_sides: {
    q: 'Quel drapeau a un emblème différent au recto et au verso ?',
    fact: 'Le drapeau du Paraguay montre les armoiries nationales au recto et le sceau du Trésor au verso.',
  },
  philippines_war: {
    q: "Quel pays hisse son drapeau à l'envers en temps de guerre ?",
    fact: 'En temps de paix, le drapeau des Philippines flotte avec la bande bleue en haut. En temps de guerre, il est retourné pour mettre le rouge en haut.',
  },
  jamaica_colours: {
    q: 'Quel est le seul drapeau national sans rouge, ni blanc, ni bleu ?',
    fact: 'Le drapeau de la Jamaïque est vert, or et noir. Tous les autres drapeaux nationaux ont au moins du rouge, du blanc ou du bleu.',
  },
  dominica_parrot: {
    q: 'Quel drapeau montre un perroquet violet ?',
    fact: "Le drapeau de la Dominique montre le perroquet sisserou, qui ne vit que sur cette île. C'est l'un des rares drapeaux avec du violet.",
  },
  kiribati_bird: {
    q: "Quel drapeau montre un oiseau volant au-dessus d'un soleil levant et de vagues ?",
    fact: "Le drapeau de Kiribati montre une frégate au-dessus d'un soleil levant. Les trois lignes ondulées représentent ses trois archipels.",
  },
  png_bird: {
    q: 'Quel drapeau montre un oiseau de paradis ?',
    fact: 'Le drapeau de la Papouasie-Nouvelle-Guinée a été dessiné en 1971 par Susan Karike, une écolière de 15 ans.',
  },
  barbados_trident: {
    q: "Quel drapeau montre la tête d'un trident ?",
    fact: 'Le trident du drapeau de la Barbade a un manche brisé. Il marque la rupture avec le régime colonial en 1966.',
  },
  lesotho_hat: {
    q: 'Quel drapeau montre un chapeau de paille traditionnel ?',
    fact: 'Le drapeau du Lesotho montre un mokorotlo, le chapeau de paille conique du peuple basotho.',
  },
  kazakhstan_eagle: {
    q: 'Quel drapeau montre un aigle doré volant sous un soleil ?',
    fact: 'Le drapeau du Kazakhstan montre un aigle des steppes sous un soleil à 32 rayons, sur fond bleu ciel.',
  },
  turkmenistan_carpet: {
    q: "Quel drapeau a une bande de motifs de tapis sur l'un de ses côtés ?",
    fact: "Le drapeau du Turkménistan porte cinq motifs de tapis, un pour chacune de ses principales tribus. C'est l'un des drapeaux nationaux les plus détaillés.",
  },
  belize_woodcutters: {
    q: "Quel drapeau montre deux bûcherons debout près d'un arbre ?",
    fact: 'Le drapeau du Belize montre deux bûcherons et un acajou. La colonie est née du commerce du bois.',
  },
  zimbabwe_bird: {
    q: 'Quel drapeau montre un oiseau sculpté dans la pierre, trouvé dans des ruines anciennes ?',
    fact: "L'oiseau du Zimbabwe est une sculpture en stéatite provenant des ruines du Grand Zimbabwe, une ville bâtie il y a environ 900 ans.",
  },
  india_wheel: {
    q: "Combien de rayons a la roue au centre du drapeau de l'Inde ?",
    a: ['24', '8', '12', '36'],
    fact: "La roue du drapeau de l'Inde est l'Ashoka Chakra. Elle a 24 rayons.",
  },
  greece_stripes: {
    q: 'Combien de bandes y a-t-il sur le drapeau de la Grèce ?',
    a: ['Neuf', 'Cinq', 'Sept', 'Onze'],
    fact: 'Le drapeau de la Grèce a neuf bandes. Elles correspondraient aux neuf syllabes de « La liberté ou la mort » en grec.',
  },
  nz_red_stars: {
    q: "Comment distinguer le drapeau de la Nouvelle-Zélande de celui de l'Australie ?",
    a: ['Ses étoiles sont rouges', "Il n'a pas d'Union Jack", 'Son fond est vert', "Il a plus d'étoiles"],
    fact: "Le drapeau de la Nouvelle-Zélande a quatre étoiles rouges bordées de blanc. Celui de l'Australie a six étoiles blanches.",
  },
  ethiopia_colours: {
    q: 'Le vert, le jaune et le rouge de nombreux drapeaux africains viennent de quel pays ?',
    fact: "L'Éthiopie a résisté à la colonisation, si bien que de nombreux pays africains devenus indépendants ont repris son vert, son jaune et son rouge.",
  },
  portugal_sphere: {
    q: "Qu'est-ce que le globe doré du drapeau du Portugal ?",
    a: ['Un instrument de navigation', 'Une couronne royale', 'Le soleil', 'Un boulet de canon'],
    fact: "C'est une sphère armillaire, un outil dont les marins se servaient pour lire les étoiles. Elle rappelle l'époque des grandes explorations portugaises.",
  },
  bangladesh_circle: {
    q: 'Pourquoi le disque rouge du drapeau du Bangladesh est-il légèrement décentré ?',
    a: ['Pour paraître centré quand il flotte', 'Pour marquer la capitale', "C'est une erreur d'impression", 'Pour suivre le lever du soleil'],
    fact: 'Le disque du drapeau du Bangladesh est un peu décalé vers la hampe. Quand le drapeau flotte, il paraît centré.',
  },
  olympic_colours: {
    q: 'Pourquoi les couleurs des anneaux olympiques ont-elles été choisies ?',
    a: ['Chaque drapeau national en avait au moins une', 'Chaque couleur représente un continent', 'Une par pays fondateur', "Une par sport d'origine"],
    fact: 'Bleu, jaune, noir, vert et rouge sur fond blanc : en 1913, chaque drapeau national du monde avait au moins une de ces couleurs.',
  },
  un_flag_plant: {
    q: 'Quelle plante entoure la carte du monde sur le drapeau des Nations unies ?',
    a: ["Des rameaux d'olivier", 'Des feuilles de laurier', 'Du blé', 'Des palmes'],
    fact: "Le drapeau des Nations unies montre une carte du monde entre deux rameaux d'olivier, symbole de paix.",
  },
  grenada_nutmeg: {
    q: 'Quel drapeau montre une noix de muscade ?',
    fact: "La Grenade est surnommée l'île aux épices et compte parmi les plus grands producteurs de muscade au monde. Une noix de muscade figure à gauche de son drapeau.",
  },
  kyrgyzstan_yurt: {
    q: 'Que montre le symbole au centre du drapeau du Kirghizistan ?',
    a: ["Le toit d'une yourte", "Le dôme d'une mosquée", 'Un sommet de montagne', 'Une roue de charrette'],
    fact: "C'est un tunduk, la couronne en bois au sommet d'une yourte, vue de l'intérieur. Il se trouve dans un soleil à 40 rayons.",
  },
  qatar_ratio: {
    q: 'Quel est le seul drapeau national plus de deux fois plus large que haut ?',
    fact: 'Le drapeau du Qatar a des proportions de 11 sur 28, le plus allongé de tous les drapeaux nationaux.',
  },
  spain_pillars: {
    q: "Que représentent les deux colonnes du drapeau de l'Espagne ?",
    a: ["Les colonnes d'Hercule", 'Les portes de Madrid', 'Deux rois fondateurs', 'Les Pyrénées'],
    fact: "Ce sont les colonnes d'Hercule, l'ancien nom des deux rives du détroit de Gibraltar.",
  },

  // ─── records ───
  largest_country: {
    q: 'Quel est le plus grand pays du monde ?',
    fact: 'La Russie couvre environ 17 millions de kilomètres carrés, presque deux fois la taille du Canada, le deuxième plus grand.',
  },
  smallest_country: {
    q: 'Quel est le plus petit pays du monde ?',
    fact: "La Cité du Vatican couvre moins d'un demi-kilomètre carré. On peut la traverser à pied en 20 minutes environ.",
  },
  most_people: {
    q: "Quel pays compte le plus d'habitants ?",
    fact: "L'Inde a dépassé la Chine en 2023 et compte aujourd'hui plus de 1,4 milliard d'habitants.",
  },
  largest_ocean: {
    q: 'Quel est le plus grand océan ?',
    a: ['Pacifique', 'Atlantique', 'Indien', 'Arctique'],
    fact: 'Le Pacifique couvre environ un tiers de la planète. Il est plus grand que toutes les terres émergées réunies.',
  },
  highest_mountain: {
    q: 'Quelle est la plus haute montagne du monde ?',
    a: ['Le mont Everest', 'Le K2', 'Le Kilimandjaro', 'Le Denali'],
    fact: "Le mont Everest culmine à 8 849 mètres d'altitude, à la frontière du Népal et de la Chine.",
  },
  longest_river: {
    q: 'Quel fleuve est généralement considéré comme le plus long du monde ?',
    a: ['Le Nil', "L'Amazone", 'Le Yangtsé', 'Le Mississippi'],
    fact: "Le Nil mesure environ 6 650 kilomètres. Certaines mesures placent l'Amazone légèrement devant.",
  },
  largest_continent: {
    q: 'Quel est le plus grand continent ?',
    a: ['Asie', 'Afrique', 'Amérique du Nord', 'Antarctique'],
    fact: "L'Asie compte environ 30 % des terres émergées du monde et environ 60 % de sa population.",
  },
  smallest_continent: {
    q: 'Quel est le plus petit continent ?',
    a: ['Australie', 'Europe', 'Antarctique', 'Amérique du Sud'],
    fact: "L'Australie est le plus petit continent. C'est aussi le seul continent qui forme un seul pays.",
  },
  africa_most_countries: {
    q: 'Quel continent compte le plus de pays ?',
    a: ['Afrique', 'Asie', 'Europe', 'Amérique du Sud'],
    fact: "L'Afrique compte 54 pays, plus que tout autre continent.",
  },
  largest_rainforest: {
    q: 'Quelle est la plus grande forêt tropicale du monde ?',
    a: ['Amazonie', 'Congo', 'Bornéo', 'Daintree'],
    fact: 'La forêt amazonienne couvre environ 5,5 millions de kilomètres carrés. Environ 60 % de sa surface se trouve au Brésil.',
  },
  great_barrier_reef: {
    q: 'Le plus grand récif corallien du monde se trouve au large de quel pays ?',
    fact: "La Grande Barrière de corail s'étend sur environ 2 300 kilomètres le long des côtes de l'Australie. Elle est visible depuis l'espace.",
  },
  tallest_building: {
    q: 'Quel pays possède le plus haut bâtiment du monde ?',
    fact: "La Burj Khalifa, à Dubaï, mesure 828 mètres. C'est le plus haut bâtiment du monde depuis 2010.",
  },
  largest_island: {
    q: 'Quelle est la plus grande île du monde ?',
    a: ['Groenland', 'Madagascar', 'Bornéo', 'Grande-Bretagne'],
    fact: "Le Groenland est la plus grande île, avec environ 2,1 millions de kilomètres carrés. L'Australie est plus grande mais compte comme un continent.",
  },
  most_visited: {
    q: 'Quel pays reçoit le plus de visiteurs étrangers chaque année ?',
    fact: 'La France accueille environ 100 millions de visiteurs étrangers par an, plus que tout autre pays.',
  },
  coldest_continent: {
    q: 'Sur quel continent a-t-on mesuré la température la plus froide jamais enregistrée ?',
    a: ['Antarctique', 'Asie', 'Amérique du Nord', 'Europe'],
    fact: 'La station Vostok, en Antarctique, a enregistré moins 89,2 degrés Celsius en juillet 1983.',
  },
  longest_mountain_range: {
    q: 'Quelle est la plus longue chaîne de montagnes terrestre ?',
    a: ['Les Andes', "L'Himalaya", 'Les Rocheuses', 'Les Alpes'],
    fact: "Les Andes s'étendent sur environ 7 000 kilomètres le long de l'ouest de l'Amérique du Sud, à travers sept pays.",
  },
  everest_border: {
    q: 'Le mont Everest se trouve à la frontière du Népal et de quel autre pays ?',
    fact: "Le sommet de l'Everest est sur la frontière entre le Népal et la Chine. Les alpinistes peuvent monter par l'un ou l'autre versant.",
  },
  largest_africa: {
    q: "Quel est le plus grand pays d'Afrique ?",
    fact: "L'Algérie est devenue le plus grand pays d'Afrique en 2011, quand le Soudan du Sud s'est séparé du Soudan.",
  },
  longest_coastline: {
    q: 'Quel pays a le plus long littoral ?',
    fact: 'Le littoral du Canada mesure environ 243 000 kilomètres, de loin le plus long de tous les pays.',
  },
  most_lakes: {
    q: 'Quel pays compte le plus de lacs ?',
    fact: 'Le Canada compte plus de lacs que tout autre pays. Selon certains décomptes, il en a plus que le reste du monde réuni.',
  },
  china_one_timezone: {
    q: 'Combien de fuseaux horaires la Chine utilise-t-elle ?',
    a: ['Un', 'Trois', 'Quatre', 'Cinq'],
    fact: "La Chine est assez large pour cinq fuseaux horaires mais n'en utilise qu'un : l'heure de Pékin. Dans l'extrême ouest, le soleil peut se lever à 10 heures du matin.",
  },
  russia_timezones: {
    q: 'Combien de fuseaux horaires la Russie compte-t-elle ?',
    a: ['11', '5', '7', '9'],
    fact: "La Russie s'étend sur 11 fuseaux horaires. Quand c'est l'heure du petit-déjeuner à l'ouest, c'est le soir dans l'extrême est.",
  },
  longest_border: {
    q: 'Quels deux pays partagent la plus longue frontière du monde ?',
    a: ['Le Canada et les États-Unis', 'La Russie et le Kazakhstan', "L'Argentine et le Chili", 'La Chine et la Mongolie'],
    fact: "La frontière entre le Canada et les États-Unis mesure 8 891 kilomètres, frontière avec l'Alaska comprise.",
  },
  highest_capital: {
    q: 'Quel pays a la capitale la plus haute du monde ?',
    fact: "La Paz, siège du gouvernement de la Bolivie, se trouve à environ 3 640 mètres d'altitude. Les visiteurs y sont souvent essoufflés.",
  },
  lowest_land: {
    q: "Les terres les plus basses de la planète bordent quelle étendue d'eau ?",
    a: ['La mer Morte', 'La mer Caspienne', 'La mer Rouge', "La mer d'Aral"],
    fact: 'Le rivage de la mer Morte se trouve à environ 430 mètres sous le niveau de la mer, les terres les plus basses de la planète.',
  },
  deepest_ocean: {
    q: "Où se trouve le point le plus profond de l'océan ?",
    a: ['La fosse des Mariannes', 'La fosse de Porto Rico', 'La fosse de Java', 'La fosse des Tonga'],
    fact: 'La fosse des Mariannes, dans le Pacifique, atteint près de 11 kilomètres de profondeur. Le mont Everest y tiendrait avec 2 kilomètres de marge.',
  },
  largest_lake: {
    q: 'Quel est le plus grand lac du monde ?',
    a: ['La mer Caspienne', 'Le lac Supérieur', 'Le lac Victoria', 'Le lac Baïkal'],
    fact: "La mer Caspienne est un lac, le plus grand du monde. Elle est plus grande que l'Allemagne.",
  },
  angel_falls: {
    q: "Quel pays possède la plus haute chute d'eau du monde ?",
    fact: "Le Salto Ángel, au Venezuela, fait une chute de 979 mètres. Une grande partie de l'eau se change en brume avant de toucher le sol.",
  },
  driest_desert: {
    q: "Le désert le plus sec hors des pôles, l'Atacama, se trouve dans quel pays ?",
    fact: "Certaines zones du désert d'Atacama, au Chili, sont restées des années sans pluie mesurable. Les agences spatiales y testent des robots martiens.",
  },
  coldest_town: {
    q: "Quel pays abrite la localité habitée toute l'année la plus froide ?",
    fact: 'Oïmiakon, en Sibérie, a enregistré moins 67,7 degrés Celsius. Environ 500 personnes y vivent.',
  },
  thin_country: {
    q: 'Quel pays fait plus de 4 000 km de long mais seulement 180 km de large environ en moyenne ?',
    fact: "Le Chili s'étend sur environ 4 300 kilomètres du nord au sud. Sa largeur moyenne est d'environ 180 kilomètres.",
  },
  least_crowded: {
    q: "Quel pays compte le moins d'habitants par rapport à sa superficie ?",
    fact: "La Mongolie compte environ deux habitants par kilomètre carré. Elle a plus de chevaux que d'habitants.",
  },
  newest_country: {
    q: 'Quel est le pays le plus récent du monde ?',
    fact: 'Le Soudan du Sud est devenu indépendant du Soudan le 9 juillet 2011.',
  },
  largest_caribbean: {
    q: 'Quel est le plus grand pays des Caraïbes ?',
    fact: "Cuba est la plus grande île des Caraïbes, longue d'environ 1 250 kilomètres d'un bout à l'autre.",
  },
  largest_in_europe: {
    q: 'Quel est le plus grand pays situé entièrement en Europe ?',
    fact: "L'Ukraine couvre environ 600 000 kilomètres carrés, c'est le plus grand pays entièrement européen. La Russie est plus grande, mais elle se trouve surtout en Asie.",
  },
  smaller_than_central_park: {
    q: 'Quel pays est plus petit que Central Park, à New York ?',
    fact: 'Monaco couvre environ 2 kilomètres carrés. Central Park en fait 3,4.',
  },
  salt_flat: {
    q: 'Quel pays possède le plus grand désert de sel du monde ?',
    fact: "Le salar d'Uyuni, en Bolivie, couvre plus de 10 000 kilomètres carrés. Après la pluie, il devient un miroir géant.",
  },
  kilimanjaro: {
    q: "Le Kilimandjaro, plus haut sommet d'Afrique, se trouve dans quel pays ?",
    fact: "Le Kilimandjaro, en Tanzanie, culmine à 5 895 mètres. C'est la plus haute montagne du monde qui ne fait pas partie d'une chaîne.",
  },
  mont_blanc: {
    q: 'Le mont Blanc, plus haut sommet des Alpes, est à la frontière de la France et de quel pays ?',
    fact: "Le mont Blanc culmine à environ 4 800 mètres, à la frontière de la France et de l'Italie. Un tunnel routier passe dessous.",
  },
  seventeen_thousand_islands: {
    q: 'Quel pays compte plus de 17 000 îles ?',
    fact: "L'Indonésie compte plus de 17 000 îles. Environ 6 000 d'entre elles sont habitées.",
  },
  lake_victoria: {
    q: "Quel est le plus grand lac d'Afrique ?",
    a: ['Le lac Victoria', 'Le lac Tanganyika', 'Le lac Malawi', 'Le lac Tchad'],
    fact: "Le lac Victoria est partagé entre la Tanzanie, l'Ouganda et le Kenya. Il a à peu près la taille de l'Irlande.",
  },
  sahara_size: {
    q: 'Le Sahara a à peu près la taille de quel pays ?',
    a: ['Les États-Unis', "L'Inde", 'Le Mexique', 'La France'],
    fact: 'Le Sahara couvre environ 9 millions de kilomètres carrés, presque la taille des États-Unis ou de la Chine.',
  },
  krakatoa: {
    q: "Le son le plus fort jamais enregistré venait d'un volcan de quel pays ?",
    fact: "Lors de l'éruption du Krakatoa, en Indonésie, en 1883, l'explosion a été entendue à environ 4 800 kilomètres.",
  },
  most_crowded: {
    q: 'Quel est le pays le plus densément peuplé du monde ?',
    fact: 'Monaco réunit environ 38 000 habitants sur 2 kilomètres carrés.',
  },
  longest_place_name: {
    q: 'Un village au nom de 58 lettres, commençant par « Llanfair », se trouve dans quelle partie du Royaume-Uni ?',
    a: ['Pays de Galles', 'Islande', 'Finlande', 'Irlande'],
    fact: 'Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch se trouve au pays de Galles. Le nom a été allongé dans les années 1860 pour attirer les visiteurs.',
  },
  largest_desert: {
    q: 'Quel est le plus grand désert du monde ?',
    a: ["L'Antarctique", 'Le Sahara', 'Le désert de Gobi', "Le désert d'Arabie"],
    fact: "Un désert se définit par le peu de pluie ou de neige qu'il reçoit, pas par la chaleur. L'Antarctique est le plus grand, devant l'Arctique et le Sahara.",
  },
  most_islands: {
    q: "Quel pays compte le plus d'îles ?",
    fact: "La Suède compte environ 267 000 îles. Moins de 1 000 d'entre elles sont habitées.",
  },
  france_timezones: {
    q: "Quel pays s'étend sur le plus de fuseaux horaires ?",
    fact: "En comptant ses territoires d'outre-mer, la France s'étend sur 12 fuseaux horaires, un de plus que la Russie.",
  },
  most_neighbours: {
    q: 'Quels deux pays ont chacun 14 voisins, plus que tout autre pays ?',
    a: ['La Chine et la Russie', "Le Brésil et l'Allemagne", "L'Inde et la Chine", 'La Russie et le Brésil'],
    fact: 'La Chine et la Russie ont chacune des frontières terrestres avec 14 pays.',
  },
  largest_landlocked: {
    q: "Quel est le plus grand pays sans accès à l'océan ?",
    fact: 'Le Kazakhstan est le neuvième plus grand pays du monde et le plus grand pays enclavé.',
  },
  deepest_lake: {
    q: 'Quel est le lac le plus profond du monde ?',
    a: ['Le lac Baïkal', 'Le lac Tanganyika', 'La mer Caspienne', 'Le lac Supérieur'],
    fact: "Le lac Baïkal, en Sibérie, atteint 1 642 mètres de profondeur. Il contient environ un cinquième de l'eau douce non gelée du monde.",
  },
  hottest_temperature: {
    q: "La température de l'air la plus chaude jamais mesurée a été enregistrée dans quel pays ?",
    fact: 'La vallée de la Mort, en Californie, a atteint 56,7 degrés Celsius en juillet 1913.',
  },
  wettest_place: {
    q: 'Le village aux plus fortes précipitations moyennes jamais relevées se trouve dans quel pays ?',
    fact: "Mawsynram, dans le nord-est de l'Inde, reçoit près de 12 mètres de pluie par an, surtout pendant les mois de mousson.",
  },
  most_languages: {
    q: 'Quel pays compte le plus de langues ?',
    fact: 'Environ 840 langues sont parlées en Papouasie-Nouvelle-Guinée, plus que dans tout autre pays.',
  },
  most_pyramids: {
    q: 'Quel pays compte le plus de pyramides ?',
    fact: "Le Soudan compte plus de 200 pyramides, environ deux fois plus que l'Égypte. Elles ont été construites par le royaume de Koush.",
  },
  oldest_republic: {
    q: 'Quel pays se dit la plus ancienne république du monde ?',
    fact: "Saint-Marin fait remonter sa fondation à l'an 301. Il est entièrement entouré par l'Italie.",
  },
  smallest_africa: {
    q: "Quel est le plus petit pays d'Afrique ?",
    fact: "Les Seychelles forment un archipel de 115 îles dans l'océan Indien, avec environ 120 000 habitants.",
  },
  no_rivers: {
    q: "Lequel de ces pays n'a aucun cours d'eau permanent ?",
    fact: "L'Arabie saoudite est le plus grand pays sans cours d'eau permanent. Ses lits de rivière ne se remplissent qu'après la pluie.",
  },
  largest_cave: {
    q: 'Quel pays abrite la plus grande grotte du monde ?',
    fact: 'La grotte de Son Doong, au Viêt Nam, pourrait contenir un immeuble de 40 étages. Elle a sa propre rivière et sa propre jungle.',
  },
  mauna_kea: {
    q: 'Mesurée de la base au sommet, quelle est la plus haute montagne de la Terre ?',
    a: ['Le Mauna Kea', 'Le mont Everest', 'Le Denali', 'Le Kilimandjaro'],
    fact: "Le Mauna Kea, à Hawaï, s'élève à plus de 10 000 mètres depuis le fond de la mer. Il est en grande partie sous l'eau.",
  },
  aconcagua: {
    q: "La plus haute montagne hors d'Asie se trouve dans quel pays ?",
    fact: "L'Aconcagua, en Argentine, culmine à 6 961 mètres, le plus haut sommet hors d'Asie.",
  },
  k2_border: {
    q: 'Le K2, deuxième plus haute montagne, est à la frontière de la Chine et de quel pays ?',
    fact: "Le K2 culmine à 8 611 mètres, à la frontière du Pakistan et de la Chine. Il est plus difficile à gravir que l'Everest.",
  },
  danube_countries: {
    q: 'Quel fleuve traverse dix pays, plus que tout autre ?',
    a: ['Le Danube', 'Le Nil', 'Le Rhin', "L'Amazone"],
    fact: 'Le Danube traverse dix pays et quatre capitales : Vienne, Bratislava, Budapest et Belgrade.',
  },
  bangkok_long_name: {
    q: 'Quelle capitale a un nom officiel complet de 168 lettres ?',
    a: ['Bangkok', 'Reykjavik', 'Kuala Lumpur', 'Oulan-Bator'],
    fact: "Le nom cérémoniel de Bangkok est le plus long nom de lieu de toutes les capitales. Les habitants l'abrègent en Krung Thep.",
  },
  lowest_country: {
    q: 'Quel est le pays le plus bas du monde ?',
    fact: 'Le point naturel le plus élevé des Maldives se trouve à environ 2,4 mètres au-dessus de la mer.',
  },
  double_landlocked: {
    q: 'Seuls deux pays sont entièrement entourés de pays enclavés. Le Liechtenstein et lequel ?',
    fact: "Depuis l'Ouzbékistan ou le Liechtenstein, il faut franchir au moins deux frontières pour atteindre un océan.",
  },
  four_hemispheres: {
    q: 'Quel est le seul pays situé dans les quatre hémisphères ?',
    fact: "Les îles de Kiribati s'étendent de part et d'autre de l'équateur et du 180e méridien. Le pays est donc à la fois au nord, au sud, à l'est et à l'ouest.",
  },
  chimborazo: {
    q: 'Le sommet le plus éloigné du centre de la Terre se trouve dans quel pays ?',
    fact: "La Terre est renflée à l'équateur, donc le sommet du Chimborazo, en Équateur, est plus loin du centre de la planète que celui de l'Everest.",
  },
  all_above_1000m: {
    q: 'Quel est le seul pays situé entièrement au-dessus de 1 000 mètres ?',
    fact: "Le point le plus bas du Lesotho est à environ 1 400 mètres d'altitude, le point bas le plus élevé de tous les pays.",
  },
  lightning_lake: {
    q: "L'endroit qui reçoit le plus d'éclairs sur Terre est un lac de quel pays ?",
    fact: "Des orages se forment au-dessus du lac Maracaibo, au Venezuela, la plupart des nuits de l'année. Les marins se servaient autrefois des éclairs pour s'orienter.",
  },

  // ─── nature ───
  kangaroos: {
    q: "Quel pays compte plus de kangourous que d'habitants ?",
    fact: "L'Australie compte environ 27 millions d'habitants et, les bonnes années, plus de 40 millions de kangourous.",
  },
  pandas: {
    q: "Les pandas géants ne vivent à l'état sauvage que dans un seul pays. Lequel ?",
    fact: "Moins de 2 000 pandas géants vivent à l'état sauvage, tous dans les forêts de montagne du centre de la Chine.",
  },
  kiwi_bird: {
    q: 'Le kiwi, un oiseau qui ne vole pas, vient de quel pays ?',
    fact: "Le kiwi ne vit qu'en Nouvelle-Zélande. Par rapport à sa taille, il pond l'un des plus gros œufs de tous les oiseaux.",
  },
  polar_bears: {
    q: 'Où vivent les ours polaires ?',
    a: ["Dans l'Arctique", 'En Antarctique', 'Aux deux pôles', 'À aucun des deux pôles'],
    fact: "Les ours polaires vivent dans l'Arctique, et les manchots dans le Sud. À l'état sauvage, ils ne se rencontrent jamais.",
  },
  dead_sea_float: {
    q: 'Pourquoi flotte-t-on si facilement dans la mer Morte ?',
    a: ['Elle est très salée', 'Elle est très chaude', 'Elle est très peu profonde', 'Elle a de forts courants'],
    fact: "La mer Morte est presque dix fois plus salée que l'océan. Le sel rend l'eau assez dense pour vous porter.",
  },
  water_cover: {
    q: "Quelle part de la surface de la Terre est couverte par l'eau ?",
    a: ['Environ 70 %', 'Environ 50 %', 'Environ 60 %', 'Environ 90 %'],
    fact: "L'eau couvre environ 71 % de la surface de la Terre. Presque toute cette eau est salée.",
  },
  midnight_sun: {
    q: 'Dans lequel de ces pays le soleil reste-t-il levé toute la nuit en été ?',
    fact: 'Au nord du cercle polaire arctique, le soleil ne se couche pas pendant des semaines en été. Dans le nord de la Norvège, cela dure de mai à juillet.',
  },
  ring_of_fire: {
    q: 'La ceinture de feu est une chaîne de volcans autour de quel océan ?',
    a: ['Le Pacifique', "L'Atlantique", "L'océan Indien", "L'Arctique"],
    fact: 'Environ trois quarts des volcans du monde et la plupart de ses séismes se trouvent le long de la ceinture de feu du Pacifique.',
  },
  amazon_most_water: {
    q: "Quel fleuve transporte le plus d'eau ?",
    a: ["L'Amazone", 'Le Nil', 'Le Congo', 'Le Mississippi'],
    fact: "L'Amazone apporte environ un cinquième de toute l'eau des fleuves qui arrive dans les océans.",
  },
  smallest_ocean: {
    q: 'Quel est le plus petit océan ?',
    a: ['Arctique', 'Indien', 'Atlantique', 'Pacifique'],
    fact: "L'océan Arctique est le plus petit et le moins profond des océans. Une grande partie est couverte de glace toute l'année.",
  },
  gorillas: {
    q: 'Sur quel continent vivent les gorilles sauvages ?',
    a: ['Afrique', 'Asie', 'Amérique du Sud', 'Australie'],
    fact: "Tous les gorilles sauvages vivent en Afrique centrale. Les gorilles des montagnes ne vivent qu'au Rwanda, en Ouganda et en RD Congo.",
  },
  fjords: {
    q: 'Lequel de ces pays est célèbre pour ses fjords ?',
    fact: 'La Norvège compte plus de 1 000 fjords, de profonds bras de mer creusés par les glaciers. Le mot fjord est norvégien.',
  },
  sheep_nz: {
    q: 'Quel pays compte environ cinq moutons par habitant ?',
    fact: "La Nouvelle-Zélande compte environ 5 millions d'habitants et plus de 23 millions de moutons. Dans les années 1980, le rapport était de 22 pour un.",
  },
  no_snakes: {
    q: "Lequel de ces pays n'a aucun serpent terrestre ?",
    fact: "La Nouvelle-Zélande n'a aucun serpent terrestre. L'Irlande et l'Islande non plus.",
  },
  lemurs: {
    q: "Les lémuriens ne vivent à l'état sauvage que dans un seul pays. Lequel ?",
    fact: "Les plus de 100 espèces de lémuriens vivent toutes à Madagascar. La plupart de la faune de l'île n'existe nulle part ailleurs.",
  },
  komodo: {
    q: 'Le dragon de Komodo, le plus grand lézard du monde, vit dans quel pays ?',
    fact: "Les dragons de Komodo vivent sur quelques îles d'Indonésie. Ils peuvent atteindre 3 mètres de long.",
  },
  tigers: {
    q: 'Quel pays compte le plus de tigres sauvages ?',
    fact: "L'Inde abrite environ trois quarts des tigres sauvages du monde.",
  },
  orangutans: {
    q: 'Où vivent les orangs-outans sauvages ?',
    a: ['À Bornéo et Sumatra', 'À Madagascar', 'Dans le bassin du Congo', 'En Amazonie'],
    fact: 'Les orangs-outans ne vivent que sur les îles de Bornéo et de Sumatra. Leur nom signifie « personne de la forêt » en malais.',
  },
  unicorn_scotland: {
    q: 'Quelle nation a la licorne pour animal national ?',
    a: ['Écosse', 'Pays de Galles', 'Islande', 'Irlande'],
    fact: "La licorne est un symbole de l'Écosse depuis le XIIe siècle. Deux licornes soutiennent les anciennes armoiries royales écossaises.",
  },
  nile_direction: {
    q: 'Dans quelle direction coule le Nil ?',
    a: ['Vers le nord', 'Vers le sud', "Vers l'est", "Vers l'ouest"],
    fact: "Le Nil coule vers le nord, des hauts plateaux d'Afrique de l'Est jusqu'à la mer Méditerranée.",
  },
  himalayas_formed: {
    q: "L'Himalaya s'est formé quand quelle masse continentale a poussé contre l'Asie ?",
    a: ["L'Inde", "L'Australie", "L'Arabie", "L'Afrique"],
    fact: "L'Inde a commencé à pousser contre l'Asie il y a environ 50 millions d'années. Elle avance encore, et l'Himalaya continue de s'élever.",
  },
  fresh_water: {
    q: "Quelle part de l'eau de la Terre est de l'eau douce ?",
    a: ['Environ 3 %', 'Environ 10 %', 'Environ 25 %', 'Environ 50 %'],
    fact: "Seulement 3 % environ de l'eau de la Terre est douce, et la plus grande partie est prise dans la glace.",
  },
  most_forest: {
    q: 'Quel pays a le plus de forêts ?',
    fact: 'La Russie possède environ un cinquième des forêts du monde, plus que le Brésil et le Canada.',
  },
  gobi: {
    q: "Le désert de Gobi s'étend sur la Chine et quel autre pays ?",
    fact: 'Le Gobi couvre le sud de la Mongolie et le nord de la Chine. En hiver, la température peut y descendre à moins 40 degrés Celsius.',
  },
  tsunami_word: {
    q: 'De quelle langue vient le mot tsunami ?',
    a: ['Japonais', 'Hawaïen', 'Malais', 'Thaï'],
    fact: 'Tsunami signifie « vague de port » en japonais.',
  },
  mediterranean_meaning: {
    q: 'Que signifie le nom Méditerranée ?',
    a: ['Milieu des terres', 'Eau chaude', 'Grande mer', 'Mer bleue'],
    fact: "Méditerranée vient du latin « au milieu des terres ». Cette mer se trouve entre l'Europe, l'Afrique et l'Asie.",
  },
  greenland_ice: {
    q: 'Quelle part du Groenland est couverte de glace ?',
    a: ['Environ 80 %', 'Environ 20 %', 'Environ 50 %', 'La totalité'],
    fact: "Environ 80 % du Groenland est sous la glace. L'Islande, dont le nom signifie « terre de glace », n'est couverte de glace qu'à environ 10 %.",
  },
  fake_sea: {
    q: "Laquelle de ces mers n'existe pas ?",
    a: ['Mer Violette', 'Mer Noire', 'Mer Rouge', 'Mer Jaune'],
    fact: "La mer Noire, la mer Rouge, la mer Jaune et la mer Blanche existent bien. Il n'y a pas de mer Violette.",
  },
  geyser_word: {
    q: "Le mot geyser vient d'une source chaude de quel pays ?",
    fact: "Geysir est une source chaude d'Islande. Tous les autres geysers du monde lui doivent leur nom.",
  },
  mosquito_free: {
    q: "Quel pays n'avait aucun moustique jusqu'en 2025 ?",
    fact: "L'Islande n'avait pas de moustiques jusqu'à ce que quelques-uns y soient trouvés en 2025. L'Antarctique est désormais le seul endroit sans moustiques.",
  },
  carbon_negative: {
    q: "Quel pays absorbe plus de dioxyde de carbone qu'il n'en rejette ?",
    fact: "La forêt couvre environ 70 % du Bhoutan. Sa Constitution impose qu'au moins 60 % du pays reste boisé pour toujours.",
  },
  galapagos_penguin: {
    q: "Quel est le seul manchot qui vit au nord de l'équateur ?",
    a: ['Manchot des Galápagos', 'Manchot empereur', 'Manchot royal', 'Manchot pygmée'],
    fact: "Quelques manchots des Galápagos vivent juste au nord de l'équateur, sur l'île Isabela. Des courants océaniques froids gardent l'eau assez fraîche.",
  },
  wild_camels: {
    q: 'Quel pays compte le plus grand troupeau de chameaux sauvages au monde ?',
    fact: "Les chameaux ont été amenés en Australie au XIXe siècle et vivent aujourd'hui à l'état sauvage dans l'outback. L'Australie exporte même des chameaux vers le Moyen-Orient.",
  },
  iceland_plates: {
    q: "L'Islande se trouve à la limite de quelles plaques tectoniques ?",
    a: ['Nord-américaine et eurasienne', 'Africaine et eurasienne', 'Pacifique et nord-américaine', 'Eurasienne et arabique'],
    fact: "En Islande, on peut marcher entre les plaques nord-américaine et eurasienne. Elles s'écartent d'environ 2 centimètres par an.",
  },
  everest_growth: {
    q: 'De combien le mont Everest grandit-il chaque année ?',
    a: ['Environ 4 millimètres', 'Environ 4 centimètres', 'Environ 40 centimètres', 'Il rétrécit'],
    fact: "L'Everest s'élève d'environ 4 millimètres par an, car l'Inde continue de pousser contre l'Asie.",
  },
  sahara_sand: {
    q: 'Quelle part du Sahara est couverte de dunes de sable ?',
    a: ['Environ 25 %', 'Environ 50 %', 'Environ 75 %', 'Presque tout'],
    fact: "Les dunes de sable ne couvrent qu'environ un quart du Sahara. L'essentiel est fait de roche et de gravier.",
  },
  antarctica_ice_water: {
    q: "Quelle part de l'eau douce du monde est gelée en Antarctique ?",
    a: ['Environ 70 %', 'Environ 10 %', 'Environ 30 %', 'Environ 50 %'],
    fact: "La calotte glaciaire de l'Antarctique contient environ 70 % de l'eau douce du monde. Par endroits, la glace dépasse 4 kilomètres d'épaisseur.",
  },
  kalahari: {
    q: 'La plus grande partie du désert du Kalahari se trouve dans quel pays ?',
    fact: "Le Kalahari couvre environ 70 % du Botswana et s'étend jusqu'en Namibie et en Afrique du Sud.",
  },
  oldest_desert: {
    q: 'Quel pays abrite ce qui serait le plus vieux désert du monde ?',
    fact: "Le désert du Namib, en Namibie, est sec depuis au moins 55 millions d'années. Ses dunes comptent parmi les plus hautes du monde.",
  },
  amazon_bridges: {
    q: "Combien de ponts franchissent le cours principal de l'Amazone ?",
    a: ['Aucun', 'Trois', 'Douze', 'Plus de cinquante'],
    fact: "Aucun pont ne franchit le cours principal de l'Amazone. Le fleuve traverse surtout une forêt tropicale avec peu de routes, et on le traverse en bateau.",
  },
  congo_equator: {
    q: "Quel grand fleuve traverse deux fois l'équateur ?",
    a: ['Le Congo', 'Le Nil', "L'Amazone", 'Le Niger'],
    fact: "Le fleuve Congo décrit un grand arc et traverse deux fois l'équateur. C'est aussi le fleuve le plus profond du monde.",
  },
  victoria_falls: {
    q: 'Les chutes Victoria sont à la frontière de la Zambie et de quel pays ?',
    fact: 'Les chutes Victoria se trouvent entre la Zambie et le Zimbabwe. Leur nom local, Mosi-oa-Tunya, signifie « la fumée qui gronde ».',
  },
  sargasso: {
    q: "Quelle mer n'a pas de côtes ?",
    a: ['La mer des Sargasses', 'La mer de Corail', "La mer d'Arabie", 'La mer Caspienne'],
    fact: "La mer des Sargasses est au milieu de l'Atlantique. Ses limites sont des courants océaniques, pas des terres.",
  },
  okavango: {
    q: "L'Okavango n'atteint jamais la mer. Où finit-il ?",
    a: ['Dans un désert', 'Dans le lac Victoria', 'Dans une grotte souterraine', 'Dans le Nil'],
    fact: "L'Okavango s'étale en un immense delta intérieur au Botswana et s'infiltre dans le Kalahari.",
  },
  socotra: {
    q: "L'île de Socotra, connue pour ses dragonniers, appartient à quel pays ?",
    fact: 'Socotra appartient au Yémen. Environ un tiers de ses plantes ne poussent nulle part ailleurs, dont un arbre à la sève rouge sombre.',
  },
  door_to_hell: {
    q: "Un cratère de gaz qui brûle depuis les années 1970, appelé la Porte de l'enfer, se trouve dans quel pays ?",
    fact: "Le cratère de Darvaza, au Turkménistan, mesure environ 70 mètres de large et brûle depuis une cinquantaine d'années.",
  },

  // ─── geography ───
  istanbul_two_continents: {
    q: "Quelle ville s'étend sur deux continents ?",
    a: ['Istanbul', 'Le Caire', 'Moscou', 'Athènes'],
    fact: "Istanbul s'étend des deux côtés du Bosphore : une partie de la ville est en Europe, l'autre en Asie.",
  },
  australia_continent: {
    q: 'Quel pays est aussi un continent ?',
    fact: "L'Australie est le seul pays qui occupe tout un continent.",
  },
  italy_boot: {
    q: "Quel pays a la forme d'une botte ?",
    fact: "L'Italie a la forme d'une botte à talon haut. La Sicile se trouve juste au bout de la pointe.",
  },
  antarctica_no_countries: {
    q: 'Quel continent ne compte aucun pays ?',
    a: ['Antarctique', 'Australie', 'Europe', 'Amérique du Sud'],
    fact: "L'Antarctique n'a ni pays ni habitants permanents. Un traité de 1959 le réserve à la paix et à la science.",
  },
  panama_canal: {
    q: 'Le canal de Panama relie quels deux océans ?',
    a: ['Atlantique et Pacifique', 'Atlantique et Indien', 'Pacifique et Indien', 'Arctique et Atlantique'],
    fact: "Le canal de Panama évite aux navires un trajet d'environ 13 000 kilomètres autour de l'Amérique du Sud.",
  },
  australia_capital: {
    q: "Quelle est la capitale de l'Australie ?",
    a: ['Canberra', 'Sydney', 'Melbourne', 'Perth'],
    fact: "Canberra a été construite comme nouvelle capitale parce que Sydney et Melbourne ne s'entendaient pas sur laquelle des deux devait l'être.",
  },
  canada_capital: {
    q: 'Quelle est la capitale du Canada ?',
    a: ['Ottawa', 'Toronto', 'Vancouver', 'Montréal'],
    fact: 'La reine Victoria a choisi Ottawa comme capitale en 1857. Toronto est la plus grande ville.',
  },
  rome_country_inside: {
    q: 'Quelle ville abrite tout un pays ?',
    a: ['Rome', 'Paris', 'Madrid', 'Vienne'],
    fact: 'La Cité du Vatican est un pays situé entièrement dans la ville de Rome.',
  },
  venice_islands: {
    q: 'Quelle ville est bâtie sur plus de 100 petites îles ?',
    a: ['Venise', 'Amsterdam', 'Lisbonne', 'Dubrovnik'],
    fact: "Venise repose sur 118 petites îles reliées par environ 400 ponts. Elle n'a pas de routes pour les voitures.",
  },
  haiti_island: {
    q: 'Haïti partage une île avec quel pays ?',
    fact: "Haïti et la République dominicaine se partagent l'île d'Hispaniola.",
  },
  niagara: {
    q: 'Les chutes du Niagara sont à la frontière de quels deux pays ?',
    a: ['Le Canada et les États-Unis', "Le Brésil et l'Argentine", 'La Zambie et le Zimbabwe', 'La Norvège et la Suède'],
    fact: 'Les chutes du Niagara sont trois chutes à la frontière du Canada et des États-Unis. La plus grande, celle du Fer-à-Cheval, est surtout au Canada.',
  },
  machu_picchu: {
    q: 'Le Machu Picchu se trouve dans quel pays ?',
    fact: "Le Machu Picchu a été bâti par les Incas au XVe siècle, en haut des Andes, au Pérou. Le reste du monde l'a découvert en 1911.",
  },
  taj_mahal: {
    q: 'Le Taj Mahal se trouve dans quel pays ?',
    fact: "Le Taj Mahal, à Agra en Inde, a été bâti par l'empereur Shah Jahan comme tombeau pour son épouse. Sa construction a pris environ 20 ans.",
  },
  dubai: {
    q: 'La ville de Dubaï se trouve dans quel pays ?',
    fact: 'Dubaï est la plus grande ville des Émirats arabes unis. La capitale est Abou Dabi.',
  },
  egypt_continent: {
    q: "Sur quel continent se trouve la plus grande partie de l'Égypte ?",
    a: ['Afrique', 'Asie', 'Europe', 'Amérique du Sud'],
    fact: "L'Égypte est dans le coin nord-est de l'Afrique. Une petite partie, la péninsule du Sinaï, est en Asie.",
  },
  emerald_isle: {
    q: "Quel pays est surnommé l'île d'Émeraude ?",
    fact: "L'Irlande doit son surnom d'île d'Émeraude à ses campagnes vertes, fruit d'un climat doux et de pluies abondantes.",
  },
  uk_countries: {
    q: 'Combien de pays forment le Royaume-Uni ?',
    a: ['Quatre', 'Deux', 'Trois', 'Cinq'],
    fact: "Le Royaume-Uni est formé de l'Angleterre, de l'Écosse, du pays de Galles et de l'Irlande du Nord.",
  },
  bali: {
    q: "L'île de Bali appartient à quel pays ?",
    fact: "Bali est l'une des plus de 17 000 îles de l'Indonésie.",
  },
  gibraltar_strait: {
    q: 'Quels deux continents ne sont séparés que de 14 km au détroit de Gibraltar ?',
    a: ["L'Europe et l'Afrique", "L'Europe et l'Asie", "L'Asie et l'Afrique", "L'Amérique du Nord et du Sud"],
    fact: "Au détroit de Gibraltar, l'Espagne et le Maroc sont à 14 kilomètres l'un de l'autre. Par temps clair, on voit l'un depuis l'autre.",
  },
  no_letter: {
    q: 'En anglais, aucun nom de pays ne commence par laquelle de ces lettres ?',
    a: ['X', 'Q', 'Y', 'O'],
    fact: 'En anglais, aucun nom de pays ne commence par X ou W. Qatar, Yemen et Oman ont chacun une lettre pour eux seuls.',
  },
  christ_redeemer: {
    q: 'La statue du Christ Rédempteur domine quelle ville ?',
    a: ['Rio de Janeiro', 'Lisbonne', 'Buenos Aires', 'Mexico'],
    fact: 'Le Christ Rédempteur mesure 30 mètres et se dresse sur une montagne au-dessus de Rio de Janeiro. Il a été achevé en 1931.',
  },
  turkey_capital: {
    q: 'Quelle est la capitale de la Turquie ?',
    a: ['Ankara', 'Istanbul', 'Izmir', 'Antalya'],
    fact: "Ankara est devenue la capitale de la Turquie en 1923. Istanbul est bien plus grande, mais ce n'est pas la capitale.",
  },
  brazil_capital: {
    q: 'Quelle est la capitale du Brésil ?',
    a: ['Brasília', 'Rio de Janeiro', 'São Paulo', 'Salvador'],
    fact: "Brasília a été construite à partir de rien dans les années 1950 et est devenue la capitale en 1960. Vue du ciel, elle a la forme d'un avion.",
  },
  south_africa_capitals: {
    q: "Combien de capitales l'Afrique du Sud a-t-elle ?",
    a: ['Trois', 'Une', 'Deux', 'Quatre'],
    fact: "L'Afrique du Sud a trois capitales : Pretoria pour le gouvernement, Le Cap pour le Parlement et Bloemfontein pour la justice.",
  },
  europe_and_asia: {
    q: 'Lequel de ces pays se trouve à la fois en Europe et en Asie ?',
    fact: "La majeure partie de la Turquie est en Asie. Une petite partie, dont la moitié d'Istanbul, est en Europe.",
  },
  egypt_asia: {
    q: 'Quel pays africain possède aussi des terres en Asie ?',
    fact: "La péninsule du Sinaï, en Égypte, se trouve à l'est du canal de Suez, en Asie.",
  },
  named_after_equator: {
    q: "Quel pays tire son nom de l'équateur ?",
    fact: "Ecuador, le nom espagnol de l'Équateur, signifie équateur. La ligne passe juste au nord de la capitale, Quito.",
  },
  prime_meridian: {
    q: "Le méridien d'origine, à zéro degré de longitude, passe par quelle ville ?",
    a: ['Londres', 'Paris', 'Lisbonne', 'Madrid'],
    fact: "Le méridien d'origine passe par l'Observatoire royal de Greenwich, à Londres. Les horloges du monde entier se règlent sur lui.",
  },
  lesotho_surrounded: {
    q: "Quel pays est entièrement entouré par l'Afrique du Sud ?",
    fact: "Le Lesotho se trouve entièrement à l'intérieur de l'Afrique du Sud. Seuls deux autres pays sont enclavés dans un seul voisin : Saint-Marin et la Cité du Vatican.",
  },
  south_america_landlocked: {
    q: "Combien de pays d'Amérique du Sud n'ont pas de littoral ?",
    a: ['Deux', 'Aucun', 'Un', 'Quatre'],
    fact: 'La Bolivie et le Paraguay sont les seuls pays enclavés des Amériques.',
  },
  bering_strait: {
    q: 'À leur point le plus proche, quelle distance sépare la Russie des États-Unis ?',
    a: ['Environ 4 km', 'Environ 80 km', 'Environ 400 km', 'Environ 1 500 km'],
    fact: "Deux îles du détroit de Béring, l'une russe et l'autre américaine, sont à moins de 4 kilomètres l'une de l'autre. Elles ont 21 heures de décalage horaire.",
  },
  suez_canal: {
    q: 'Le canal de Suez relie quelles deux mers ?',
    a: ['La Méditerranée et la mer Rouge', 'La mer Noire et la mer Caspienne', 'La mer Rouge et le golfe Persique', "L'Atlantique et la Méditerranée"],
    fact: "Le canal de Suez, en Égypte, relie la Méditerranée à la mer Rouge. Ainsi, les navires entre l'Europe et l'Asie n'ont pas à contourner l'Afrique.",
  },
  switzerland_capital: {
    q: 'Dans quelle ville siège le gouvernement suisse ?',
    a: ['Berne', 'Zurich', 'Genève', 'Bâle'],
    fact: 'Le gouvernement suisse siège à Berne. Zurich est la plus grande ville.',
  },
  nz_capital: {
    q: 'Quelle est la capitale de la Nouvelle-Zélande ?',
    a: ['Wellington', 'Auckland', 'Christchurch', 'Queenstown'],
    fact: "Wellington est la capitale d'État la plus au sud du monde.",
  },
  northernmost_capital: {
    q: "Quelle est la capitale d'État la plus au nord ?",
    a: ['Reykjavik', 'Oslo', 'Helsinki', 'Moscou'],
    fact: "Reykjavik, la capitale de l'Islande, se trouve juste au sud du cercle polaire arctique.",
  },
  stan_meaning: {
    q: 'Que signifie la terminaison « -stan » dans des noms comme Kazakhstan ?',
    a: ['Pays de', 'Peuple de', 'Montagne', 'Est'],
    fact: 'La terminaison « -stan » signifie « pays de » en persan. Le Kazakhstan est le pays des Kazakhs.',
  },
  netherlands_sea_level: {
    q: 'Quelle part des Pays-Bas se trouve sous le niveau de la mer ?',
    a: ['Environ un quart', 'Environ un dixième', 'Environ la moitié', 'Environ trois quarts'],
    fact: "Environ un quart des Pays-Bas se trouve sous le niveau de la mer. Digues, dunes et pompes tiennent l'eau à distance.",
  },
  easter_island: {
    q: "L'île de Pâques et ses têtes de pierre géantes appartiennent à quel pays ?",
    fact: "L'île de Pâques appartient au Chili, situé à environ 3 500 kilomètres. Elle compte près de 1 000 statues de pierre appelées moaï.",
  },
  galapagos: {
    q: 'Les îles Galápagos appartiennent à quel pays ?',
    fact: "Les Galápagos se trouvent à environ 1 000 kilomètres des côtes de l'Équateur. Leur faune a aidé Charles Darwin à élaborer sa théorie de l'évolution.",
  },
  greenland_denmark: {
    q: 'Le Groenland fait partie de quel royaume ?',
    fact: 'Le Groenland se gouverne lui-même mais fait partie du royaume de Danemark. Il est environ 50 fois plus grand que le Danemark.',
  },
  canary_islands: {
    q: 'Les îles Canaries appartiennent à quel pays ?',
    fact: "Les îles Canaries appartiennent à l'Espagne mais se trouvent au large du Maroc. Elles doivent leur nom à des chiens, pas à des oiseaux.",
  },
  petra: {
    q: 'Pétra, une ville taillée dans la roche rose, se trouve dans quel pays ?',
    fact: "Pétra, en Jordanie, a été taillée dans le grès il y a plus de 2 000 ans. C'était la capitale des marchands nabatéens.",
  },
  chichen_itza: {
    q: 'La pyramide maya de Chichén Itzá se trouve dans quel pays ?',
    fact: 'Chichén Itzá se trouve dans la péninsule du Yucatán, au Mexique. À chaque équinoxe, les ombres sur la pyramide principale dessinent un serpent.',
  },
  transylvania: {
    q: 'La Transylvanie est une région de quel pays ?',
    fact: "La Transylvanie se trouve au centre de la Roumanie. L'histoire de Dracula s'inspire de Vlad l'Empaleur, un prince du XVe siècle.",
  },
  serengeti: {
    q: 'Le Serengeti se trouve surtout dans quel pays ?',
    fact: "Chaque année, plus d'un million de gnous traversent le Serengeti, en Tanzanie, à la recherche d'herbe fraîche.",
  },
  ha_long_bay: {
    q: "La baie d'Ha Long, avec ses milliers d'îles calcaires, se trouve dans quel pays ?",
    fact: "La baie d'Ha Long, au Viêt Nam, compte environ 1 600 îles. Son nom signifie « dragon qui descend ».",
  },
  patagonia: {
    q: 'Quels deux pays se partagent la Patagonie ?',
    a: ["L'Argentine et le Chili", 'Le Pérou et la Bolivie', "Le Brésil et l'Uruguay", 'La Colombie et le Venezuela'],
    fact: "La Patagonie couvre l'extrémité sud de l'Amérique du Sud, en Argentine et au Chili. Peu de gens y vivent.",
  },
  lake_titicaca: {
    q: 'Le lac Titicaca est partagé entre le Pérou et quel autre pays ?',
    fact: "Le lac Titicaca se trouve à 3 800 mètres d'altitude dans les Andes, entre le Pérou et la Bolivie. C'est le lac le plus haut où peuvent naviguer de grands bateaux.",
  },
  matterhorn: {
    q: 'Le Cervin se trouve à la frontière de la Suisse et de quel pays ?',
    fact: "Le Cervin se dresse à la frontière de la Suisse et de l'Italie. Sa forme aurait inspiré la barre Toblerone.",
  },
  thousand_lakes: {
    q: 'Quel pays est surnommé le pays des mille lacs ?',
    fact: 'La Finlande compte environ 188 000 lacs, bien plus que mille.',
  },
  fire_and_ice: {
    q: 'Quel pays est surnommé la terre de feu et de glace ?',
    fact: "L'Islande a à la fois des glaciers et des volcans actifs. Environ un dixième du pays est couvert de glace.",
  },
  casablanca: {
    q: 'La ville de Casablanca se trouve dans quel pays ?',
    fact: 'Casablanca est la plus grande ville du Maroc. La capitale est Rabat.',
  },
  cliffs_of_moher: {
    q: 'Les falaises de Moher se trouvent dans quel pays ?',
    fact: "Les falaises de Moher s'étendent sur environ 14 kilomètres le long de la côte ouest de l'Irlande et s'élèvent à plus de 200 mètres au-dessus de l'Atlantique.",
  },
  drives_on_left: {
    q: 'Dans lequel de ces pays roule-t-on à gauche ?',
    fact: 'Environ un tiers de la population mondiale roule à gauche, notamment au Japon, en Inde, au Royaume-Uni et en Australie.',
  },
  eternal_city: {
    q: 'Quelle ville est surnommée la Ville éternelle ?',
    a: ['Rome', 'Athènes', 'Jérusalem', 'Le Caire'],
    fact: "Rome est surnommée la Ville éternelle depuis l'Antiquité. Selon la tradition, elle a été fondée en 753 av. J.-C.",
  },
  brazil_no_border: {
    q: "Le Brésil a une frontière avec tous les pays d'Amérique du Sud sauf lesquels ?",
    a: ["Le Chili et l'Équateur", 'Le Pérou et le Chili', "L'Équateur et la Bolivie", "Le Chili et l'Uruguay"],
    fact: "Le Brésil touche dix des douze autres pays et territoires d'Amérique du Sud. Seuls le Chili et l'Équateur n'ont pas de frontière avec lui.",
  },
  equator_count: {
    q: "Combien de pays l'équateur traverse-t-il ?",
    a: ['13', '7', '9', '21'],
    fact: "L'équateur traverse les terres ou les eaux de 13 pays, de l'Équateur à Kiribati.",
  },
  equator_and_capricorn: {
    q: "Quel est le seul pays traversé à la fois par l'équateur et le tropique du Capricorne ?",
    fact: "L'équateur traverse le nord du Brésil, et le tropique du Capricorne passe par São Paulo, au sud.",
  },
  first_new_day: {
    q: 'Quel pays est le premier à voir chaque nouveau jour ?',
    fact: "Les îles de la Ligne, à Kiribati, ont 14 heures d'avance sur l'heure de Greenwich, l'horloge la plus en avance du monde.",
  },
  three_enclaves: {
    q: "Trois pays se trouvent entièrement à l'intérieur d'un seul autre pays. Le Lesotho, la Cité du Vatican et lequel ?",
    fact: "Saint-Marin est entouré de tous côtés par l'Italie, tout comme la Cité du Vatican.",
  },
  borneo_three: {
    q: 'Quelle île est partagée entre trois pays ?',
    a: ['Bornéo', 'La Nouvelle-Guinée', 'Hispaniola', "L'Irlande"],
    fact: "Bornéo est partagée entre l'Indonésie, la Malaisie et Brunei. C'est la troisième plus grande île du monde.",
  },
  myanmar_capital: {
    q: 'Quelle est la capitale du Myanmar ?',
    a: ['Naypyidaw', 'Rangoun', 'Mandalay', 'Bago'],
    fact: 'Le Myanmar a déplacé sa capitale de Rangoun à Naypyidaw, une ville nouvelle, en 2005.',
  },
  nigeria_capital: {
    q: 'Quelle est la capitale du Nigeria ?',
    a: ['Abuja', 'Lagos', 'Kano', 'Ibadan'],
    fact: 'Abuja a remplacé Lagos comme capitale du Nigeria en 1991. Elle a été construite au centre du pays.',
  },
  kazakhstan_capital: {
    q: 'Quelle est la capitale du Kazakhstan ?',
    a: ['Astana', 'Almaty', 'Tachkent', 'Bichkek'],
    fact: "Astana a changé de nom plusieurs fois. Elle s'est appelée Noursoultan de 2019 à 2022.",
  },
  river_capitals: {
    q: "Quelles deux capitales se font face de part et d'autre d'un fleuve ?",
    a: ['Kinshasa et Brazzaville', 'Vienne et Budapest', 'Buenos Aires et Santiago', 'Helsinki et Stockholm'],
    fact: "Kinshasa et Brazzaville se trouvent sur les rives opposées du fleuve Congo, à quelques kilomètres l'une de l'autre.",
  },
  monrovia_president: {
    q: "La capitale de quel pays porte le nom d'un président des États-Unis ?",
    fact: 'Monrovia, la capitale du Liberia, porte le nom de James Monroe, cinquième président des États-Unis.',
  },
  spanish_in_africa: {
    q: "Quel est le seul pays africain qui a l'espagnol pour langue officielle ?",
    fact: "La Guinée équatoriale a été une colonie espagnole jusqu'en 1968. L'espagnol reste sa principale langue officielle.",
  },
  dutch_south_america: {
    q: "Quel pays d'Amérique du Sud a le néerlandais pour langue officielle ?",
    fact: "Le Suriname a été une colonie néerlandaise jusqu'en 1975. C'est le plus petit pays d'Amérique du Sud.",
  },
  english_central_america: {
    q: "Quel est le seul pays d'Amérique centrale qui a l'anglais pour langue officielle ?",
    fact: "Le Belize était une colonie britannique appelée Honduras britannique jusqu'en 1973. Il est devenu indépendant en 1981.",
  },
  zanzibar: {
    q: "L'île de Zanzibar fait partie de quel pays ?",
    fact: "Le nom Tanzanie réunit les deux territoires qui l'ont formée en 1964 : le Tanganyika et Zanzibar.",
  },
  timbuktu: {
    q: 'La ville de Tombouctou se trouve dans quel pays ?',
    fact: 'Tombouctou, au Mali, était un riche centre de commerce et de savoir au XIVe siècle. Ses bibliothèques conservent encore des milliers de manuscrits anciens.',
  },
  cappadocia: {
    q: 'La Cappadoce, connue pour ses tours de roche et ses montgolfières, se trouve dans quel pays ?',
    fact: 'En Cappadoce, au centre de la Turquie, les habitants ont creusé des maisons, des églises et des villes souterraines entières dans la roche tendre.',
  },
  borobudur: {
    q: 'Borobudur, le plus grand temple bouddhiste du monde, se trouve dans quel pays ?',
    fact: "Borobudur a été bâti sur l'île de Java, en Indonésie, il y a environ 1 200 ans. Il est resté caché sous la cendre volcanique et la jungle pendant des siècles.",
  },
  iguazu: {
    q: "Les chutes d'Iguazú sont à la frontière du Brésil et de quel pays ?",
    fact: "Les chutes d'Iguazú forment une chaîne d'environ 275 chutes d'eau à la frontière du Brésil et de l'Argentine.",
  },
  long_white_cloud: {
    q: 'Quel pays est surnommé le pays du long nuage blanc ?',
    fact: 'Aotearoa, le nom maori de la Nouvelle-Zélande, se traduit généralement par « pays du long nuage blanc ».',
  },
  plitvice: {
    q: 'Les lacs de Plitvice, une chaîne de 16 lacs reliés par des cascades, se trouvent dans quel pays ?',
    fact: "Les lacs de Plitvice, en Croatie, descendent une vallée l'un après l'autre. La couleur de l'eau change avec la lumière.",
  },
  no_capital: {
    q: "Quel pays n'a pas de capitale officielle ?",
    fact: "Nauru est si petit qu'il n'a jamais désigné de capitale. Les bureaux du gouvernement sont dans le district de Yaren.",
  },
  pacific_sunrise: {
    q: "Dans quel pays peut-on voir le soleil se lever sur le Pacifique et se coucher sur l'Atlantique ?",
    fact: "Le Panama forme un S, si bien qu'à certains endroits le Pacifique est à l'est et l'Atlantique à l'ouest.",
  },
  nepal_time: {
    q: 'Quel pays règle ses horloges 5 heures et 45 minutes en avance sur Greenwich ?',
    fact: "Le Népal est l'un des très rares endroits avec un décalage horaire de 45 minutes. Il a 15 minutes d'avance sur l'Inde.",
  },
  samoa_date_line: {
    q: "Quel pays a sauté le 30 décembre 2011 en passant de l'autre côté de la ligne de changement de date ?",
    fact: "Les Samoa sont passées du 29 au 31 décembre 2011 pour que leur semaine de travail coïncide avec celle de l'Australie et de la Nouvelle-Zélande.",
  },
  sweden_switch: {
    q: 'Quel pays est passé de la conduite à gauche à la conduite à droite du jour au lendemain en 1967 ?',
    fact: 'La Suède a changé de côté à 5 heures du matin le 3 septembre 1967, un jour appelé Dagen H.',
  },
  pearl_of_africa: {
    q: "Quel pays est surnommé la perle de l'Afrique ?",
    fact: "Winston Churchill a appelé l'Ouganda la perle de l'Afrique après une visite en 1907.",
  },
  lalibela: {
    q: 'Onze églises creusées vers le bas dans la roche massive se dressent dans la ville de Lalibela. Quel pays ?',
    fact: 'Les églises de Lalibela, en Éthiopie, ont été taillées dans le sol il y a environ 800 ans. Elles sont toujours en usage.',
  },
  pink_lake: {
    q: 'Le lac Retba, un lac qui devient rose, se trouve dans quel pays ?',
    fact: "Le lac Retba, au Sénégal, devient rose à la saison sèche. Sa couleur vient d'algues qui aiment le sel.",
  },

  // ─── history ───
  statue_of_liberty: {
    q: 'Quel pays a offert la statue de la Liberté aux États-Unis ?',
    fact: "La France a offert la statue de la Liberté aux États-Unis en 1886. Elle a traversé l'Atlantique en 350 morceaux.",
  },
  constantinople: {
    q: "Quelle ville s'appelait autrefois Constantinople ?",
    a: ['Istanbul', 'Athènes', 'Le Caire', 'Bagdad'],
    fact: "Constantinople était la capitale des empires byzantin et ottoman. Elle s'appelle officiellement Istanbul depuis 1930.",
  },
  persia: {
    q: "Quel pays s'appelait autrefois la Perse ?",
    fact: "En 1935, la Perse a demandé au monde de l'appeler Iran. C'est le nom que ses habitants lui avaient toujours donné.",
  },
  pompeii: {
    q: "Quelle ville romaine a été ensevelie par le Vésuve en l'an 79 ?",
    a: ['Pompéi', 'Athènes', 'Carthage', 'Troie'],
    fact: 'Les cendres du Vésuve ont enseveli Pompéi en une seule journée. La ville est restée cachée pendant près de 1 700 ans.',
  },
  machu_picchu_builders: {
    q: 'Quel peuple a bâti le Machu Picchu ?',
    a: ['Les Incas', 'Les Aztèques', 'Les Mayas', 'Les Romains'],
    fact: "Les Incas ont bâti le Machu Picchu vers 1450 et l'ont quitté environ un siècle plus tard. Les Espagnols ne l'ont jamais trouvé.",
  },
  named_after_columbus: {
    q: 'Quel pays porte le nom de Christophe Colomb ?',
    fact: "La Colombie porte le nom de Colomb, qui n'y a jamais mis les pieds.",
  },
  burma: {
    q: "Quel pays s'appelait autrefois la Birmanie ?",
    fact: 'La Birmanie a été rebaptisée Myanmar en 1989. Les deux noms viennent du même mot en birman.',
  },
  first_olympics: {
    q: 'Quel pays a accueilli les premiers Jeux olympiques modernes en 1896 ?',
    fact: 'Les premiers Jeux olympiques modernes ont eu lieu à Athènes en 1896, avec 14 pays participants.',
  },
  rising_sun: {
    q: 'Quel pays est surnommé le pays du Soleil-Levant ?',
    fact: 'Le nom japonais du Japon, Nihon, signifie « origine du soleil ».',
  },
  great_wall_purpose: {
    q: 'Pourquoi la Grande Muraille de Chine a-t-elle été construite ?',
    a: ['Pour repousser les envahisseurs du nord', 'Pour arrêter les inondations', 'Pour marquer une route commerciale', 'Pour retenir le désert'],
    fact: 'La Grande Muraille a été construite sur environ 2 000 ans pour se protéger des raids venus du nord. On ne peut pas la voir depuis la Lune.',
  },
  named_after_silver: {
    q: "Quel pays doit son nom à l'argent, le métal ?",
    fact: 'Argentine vient de « argentum », le mot latin pour argent. Les premiers explorateurs croyaient la région riche en ce métal.',
  },
  named_after_bolivar: {
    q: "Quel pays porte le nom du héros de l'indépendance Simón Bolívar ?",
    fact: 'La Bolivie a pris le nom de Simón Bolívar en 1825. Il a aidé six pays à se libérer de la domination espagnole.',
  },
  ceylon: {
    q: "Quel pays s'appelait autrefois Ceylan ?",
    fact: "Ceylan est devenu le Sri Lanka en 1972. L'ancien nom survit dans le thé de Ceylan.",
  },
  siam: {
    q: "Quel pays s'appelait autrefois le Siam ?",
    fact: 'Le Siam a pris le nom de Thaïlande en 1939. Ce nom signifie « pays des hommes libres ».',
  },
  never_colonised_thailand: {
    q: "Quel pays d'Asie du Sud-Est n'a jamais été colonisé par une puissance européenne ?",
    fact: "La Thaïlande est restée indépendante pendant que la Grande-Bretagne et la France s'emparaient des terres de part et d'autre.",
  },
  alaska_sale: {
    q: "Quel pays a vendu l'Alaska aux États-Unis ?",
    fact: "La Russie a vendu l'Alaska en 1867 pour 7,2 millions de dollars, soit environ 2 cents l'acre.",
  },
  berlin_wall: {
    q: 'En quelle année le mur de Berlin est-il tombé ?',
    a: ['1989', '1979', '1985', '1991'],
    fact: "Le mur de Berlin a divisé la ville pendant 28 ans. Il s'est ouvert le 9 novembre 1989.",
  },
  czechoslovakia: {
    q: "En 1993, la Tchécoslovaquie s'est divisée en République tchèque et en quel autre pays ?",
    fact: "La Tchécoslovaquie s'est séparée pacifiquement en République tchèque et Slovaquie le 1er janvier 1993.",
  },
  new_amsterdam: {
    q: "New York s'appelait autrefois Nouvelle-Amsterdam. Quel pays l'a fondée ?",
    fact: "Les Néerlandais ont fondé Nouvelle-Amsterdam dans les années 1620. Les Anglais l'ont prise en 1664 et l'ont rebaptisée New York.",
  },
  saigon: {
    q: "Quelle ville s'appelait autrefois Saïgon ?",
    a: ['Hô Chi Minh-Ville', 'Hanoï', 'Bangkok', 'Phnom Penh'],
    fact: "Saïgon a été rebaptisée Hô Chi Minh-Ville en 1976. Beaucoup d'habitants l'appellent encore Saïgon.",
  },
  vikings_america: {
    q: "Quels Européens ont atteint l'Amérique du Nord environ 500 ans avant Colomb ?",
    a: ['Les Vikings', 'Les Romains', 'Les Portugais', 'Les Grecs'],
    fact: "Les Vikings ont fondé un établissement à Terre-Neuve, au Canada, vers l'an 1000.",
  },
  paper_money: {
    q: 'Quel pays a été le premier à utiliser le papier-monnaie ?',
    fact: "Le papier-monnaie a été utilisé pour la première fois en Chine il y a plus de 1 000 ans. L'Europe l'a adopté environ 600 ans plus tard.",
  },
  coffee_origin: {
    q: 'Le café a été découvert dans quel pays ?',
    fact: "Le café vient d'Éthiopie. Selon la légende, un chevrier a remarqué que ses chèvres ne dormaient plus après avoir mangé les baies.",
  },
  costa_rica_no_army: {
    q: 'Quel pays a aboli son armée en 1948 ?',
    fact: "Le Costa Rica n'a plus d'armée depuis 1948. L'argent va aux écoles et à la santé.",
  },
  australia_name: {
    q: "Le nom Australie vient d'un mot latin qui signifie quoi ?",
    a: ['Du sud', 'Doré', 'Île', 'Lointain'],
    fact: "D'anciennes cartes montraient une terre australe inconnue, « Terra Australis », bien avant qu'un Européen ait vu l'Australie.",
  },
  montenegro_meaning: {
    q: 'Quel pays a un nom qui signifie Montagne noire ?',
    fact: 'Monténégro signifie Montagne noire. Le pays doit son nom aux forêts sombres du mont Lovćen.',
  },
  costa_rica_meaning: {
    q: 'Quel pays a un nom qui signifie Côte riche ?',
    fact: "Costa Rica signifie Côte riche en espagnol. Les explorateurs espéraient y trouver de l'or et en ont trouvé très peu.",
  },
  sierra_leone_meaning: {
    q: 'Quel pays a un nom qui signifie Montagnes du lion ?',
    fact: 'En 1462, un explorateur portugais a nommé les collines Serra Lyoa, Montagnes du lion. Le nom viendrait peut-être du tonnerre, qui ressemblait à un rugissement.',
  },
  singapore_meaning: {
    q: 'Quel pays a un nom qui signifie Ville du lion ?',
    fact: "Singapour signifie Ville du lion en sanskrit. Il n'y a jamais eu de lions sur place. L'animal de la légende était sans doute un tigre.",
  },
  bangladesh_split: {
    q: 'Le Bangladesh est devenu indépendant en 1971. De quel pays faisait-il partie avant ?',
    fact: "Le Bangladesh était le Pakistan oriental jusqu'en 1971. Il était séparé du reste du Pakistan par 1 600 kilomètres de territoire indien.",
  },
  never_colonised_africa: {
    q: "Outre le Liberia, quel pays africain n'a jamais été colonisé par une puissance européenne ?",
    fact: "L'Éthiopie a repoussé une invasion italienne en 1896 et est restée indépendante, à part cinq ans d'occupation italienne à partir de 1936.",
  },
  zaire: {
    q: "Quel pays s'appelait Zaïre de 1971 à 1997 ?",
    fact: "La RD Congo s'est appelée Zaïre pendant 26 ans. Zaïre était un ancien nom du fleuve Congo.",
  },
  rhodesia: {
    q: "Quel pays s'appelait Rhodésie jusqu'en 1980 ?",
    fact: 'La Rhodésie est devenue le Zimbabwe en 1980. Le nouveau nom vient du Grand Zimbabwe, une cité de pierre en ruine.',
  },
  swaziland: {
    q: 'Quel pays a abandonné le nom de Swaziland en 2018 ?',
    fact: "Le roi a rebaptisé le Swaziland Eswatini en 2018, en partie parce qu'en anglais on le confondait souvent avec la Suisse, Switzerland.",
  },
  edo: {
    q: "Quelle ville s'appelait Edo jusqu'en 1868 ?",
    a: ['Tokyo', 'Kyoto', 'Osaka', 'Nara'],
    fact: "Edo a été rebaptisée Tokyo, « capitale de l'Est », quand l'empereur s'y est installé en quittant Kyoto en 1868.",
  },
  not_yugoslavia: {
    q: "Lequel de ces pays n'a jamais fait partie de la Yougoslavie ?",
    fact: "La Yougoslavie s'est divisée en sept pays. L'Albanie n'en a jamais fait partie.",
  },
  soviet_republics: {
    q: "En combien de pays l'Union soviétique s'est-elle divisée ?",
    a: ['15', '9', '12', '21'],
    fact: "L'Union soviétique a pris fin en 1991 et ses 15 républiques sont devenues des pays indépendants. La Russie est de loin le plus grand.",
  },
  panama_split: {
    q: "De quel pays le Panama s'est-il séparé en 1903 ?",
    fact: "Le Panama s'est séparé de la Colombie en 1903 avec l'aide des États-Unis, qui voulaient construire le canal.",
  },
  eritrea_split: {
    q: "De quel pays l'Érythrée est-elle devenue indépendante en 1993 ?",
    fact: "L'Érythrée a quitté l'Éthiopie en 1993 après 30 ans de guerre. Depuis, l'Éthiopie n'a plus de littoral.",
  },
  singapore_expelled: {
    q: 'Quel pays est devenu indépendant en 1965 après avoir été exclu de la Malaisie ?',
    fact: 'Singapour est le seul pays des temps modernes à être devenu indépendant contre sa volonté.',
  },
  women_vote: {
    q: 'Quel pays a été le premier à accorder le droit de vote aux femmes, en 1893 ?',
    fact: 'La Nouvelle-Zélande a accordé le droit de vote à toutes les femmes en 1893, le premier pays autonome à le faire.',
  },
  tenochtitlan: {
    q: 'Mexico a été bâtie sur quelle cité aztèque ?',
    a: ['Tenochtitlan', 'Cuzco', 'Chichén Itzá', 'Tikal'],
    fact: "Tenochtitlan se trouvait sur une île au milieu d'un lac. Le lac a été asséché, et Mexico s'enfonce encore lentement dans son sol meuble.",
  },
  oldest_parliament: {
    q: 'Quel pays a le plus ancien parlement du monde encore en activité ?',
    fact: "Le parlement de l'Islande, l'Althing, s'est réuni pour la première fois en 930, sur une plaine à ciel ouvert.",
  },
  tulips: {
    q: 'Les tulipes sont arrivées aux Pays-Bas depuis quel pays ?',
    fact: "Les tulipes sont arrivées aux Pays-Bas depuis l'Empire ottoman, aujourd'hui la Turquie, au XVIe siècle. En moins d'un siècle, un seul bulbe pouvait coûter autant qu'une maison.",
  },
  oldest_monarchy: {
    q: 'Quel pays a la plus ancienne monarchie ininterrompue du monde ?',
    fact: 'La famille impériale du Japon règne depuis plus de 1 500 ans, et depuis 660 av. J.-C. selon la tradition.',
  },
  named_after_philip: {
    q: "Quel pays porte le nom d'un roi d'Espagne ?",
    fact: "Les Philippines portent le nom du roi Philippe II d'Espagne, qui régnait quand les îles ont été colonisées au XVIe siècle.",
  },
  little_venice: {
    q: 'Quel pays a un nom qui signifie Petite Venise ?',
    fact: 'Des explorateurs ont vu des maisons sur pilotis au-dessus du lac Maracaibo et ont appelé la région Venezuela, Petite Venise.',
  },
  canada_name: {
    q: "Le nom Canada vient d'un mot iroquoien qui signifie quoi ?",
    a: ['Village', 'Terre froide', 'Grand fleuve', 'Érable'],
    fact: "Le mot « kanata » signifie village. L'explorateur Jacques Cartier l'a pris pour le nom de tout le pays.",
  },
  great_wall_length: {
    q: 'Quelle est la longueur de la Grande Muraille de Chine, toutes sections comprises ?',
    a: ['Environ 21 000 km', 'Environ 2 000 km', 'Environ 6 000 km', 'Environ 50 000 km'],
    fact: 'Toutes les sections de la Grande Muraille mises bout à bout font environ 21 000 kilomètres, plus de la moitié du tour de la Terre.',
  },
  named_after_woman: {
    q: "Quel est le seul pays qui porte le nom d'une femme ayant réellement existé ?",
    fact: 'Sainte-Lucie porte le nom de sainte Lucie de Syracuse, qui a vécu il y a environ 1 700 ans.',
  },
  upper_volta: {
    q: "Quel pays s'appelait Haute-Volta jusqu'en 1984 ?",
    fact: 'La Haute-Volta est devenue le Burkina Faso en 1984. Ce nom signifie « pays des hommes intègres ».',
  },
  pakistan_acronym: {
    q: 'Le nom de quel pays a été inventé en 1933 à partir des noms de ses régions ?',
    fact: 'Pakistan reprend des lettres de Punjab, Afghania, Kashmir, Sindh et Baluchistan. Le nom signifie aussi « pays des purs ».',
  },
  shortest_war: {
    q: "La guerre la plus courte de l'histoire a duré environ 38 minutes. Quel pays a affronté Zanzibar ?",
    fact: "La guerre entre le Royaume-Uni et Zanzibar a commencé et s'est terminée le matin du 27 août 1896.",
  },
  oldest_university: {
    q: 'La plus ancienne université encore en activité a été fondée en 859 dans quel pays ?',
    fact: "L'université al-Qarawiyyin de Fès, au Maroc, a été fondée en 859 par une femme, Fatima al-Fihri.",
  },
  named_after_prawns: {
    q: 'Quel pays doit son nom à des crevettes ?',
    fact: "Des marins portugais ont trouvé une rivière pleine de crevettes et l'ont appelée Rio dos Camarões. Ce nom est devenu Cameroun.",
  },
  christiania: {
    q: "Quelle capitale s'appelait Christiania jusqu'en 1925 ?",
    a: ['Oslo', 'Copenhague', 'Stockholm', 'Helsinki'],
    fact: "Oslo a été rebaptisée Christiania en 1624, d'après un roi danois. Elle a repris son ancien nom en 1925.",
  },
  norway_independence: {
    q: 'La Norvège a mis fin à son union avec quel pays en 1905 ?',
    fact: "La Norvège a été unie au Danemark pendant environ 400 ans, puis à la Suède jusqu'en 1905.",
  },

  // ─── culture ───
  brazil_language: {
    q: 'Quelle est la langue principale du Brésil ?',
    a: ['Portugais', 'Espagnol', 'Brésilien', 'Français'],
    fact: "Le Brésil est le seul pays des Amériques où l'on parle portugais, et il compte plus de lusophones que tout autre pays.",
  },
  lego: {
    q: 'LEGO vient de quel pays ?',
    fact: 'LEGO a été fondé au Danemark en 1932. Le nom vient du danois « leg godt », bien jouer.',
  },
  reggae: {
    q: 'Le reggae vient de quel pays ?',
    fact: "Le reggae est né en Jamaïque à la fin des années 1960. Bob Marley l'a fait connaître dans le monde entier.",
  },
  tango: {
    q: 'Le tango vient de quel pays ?',
    fact: 'Le tango est né dans les années 1880 dans les quartiers portuaires de Buenos Aires, en Argentine, et de Montevideo, en Uruguay.',
  },
  haka: {
    q: 'Le haka est une danse traditionnelle de quel pays ?',
    fact: "Le haka est une danse cérémonielle du peuple maori. L'équipe de rugby de Nouvelle-Zélande en exécute un avant chaque match.",
  },
  yen: {
    q: 'Quel pays utilise le yen ?',
    fact: 'Le yen est la monnaie du Japon depuis 1871. Le mot signifie « rond ».',
  },
  sushi: {
    q: 'Les sushis viennent de quel pays ?',
    fact: "Les sushis étaient à l'origine un moyen de conserver le poisson dans du riz fermenté. Le style frais connu aujourd'hui est apparu à Tokyo dans les années 1820.",
  },
  most_coffee: {
    q: 'Quel pays produit le plus de café ?',
    fact: 'Le Brésil produit plus de café que tout autre pays depuis plus de 150 ans, environ un tiers de la production mondiale.',
  },
  most_native_speakers: {
    q: 'Quelle langue compte le plus de locuteurs natifs ?',
    a: ['Le chinois mandarin', "L'anglais", "L'espagnol", "L'hindi"],
    fact: "Le chinois mandarin compte plus de 900 millions de locuteurs natifs. L'anglais a le plus de locuteurs si l'on compte ceux qui le parlent comme langue seconde.",
  },
  oktoberfest: {
    q: "Dans quelle ville se tient l'Oktoberfest ?",
    a: ['Munich', 'Berlin', 'Vienne', 'Hambourg'],
    fact: "L'Oktoberfest a lieu à Munich, en Allemagne. Malgré son nom, elle se déroule surtout en septembre.",
  },
  pizza: {
    q: 'De quelle ville italienne vient la pizza moderne ?',
    a: ['Naples', 'Rome', 'Venise', 'Milan'],
    fact: "La pizza telle qu'on la connaît vient de Naples. La margherita, aux couleurs du drapeau italien, porte le nom d'une reine.",
  },
  city_of_light: {
    q: 'Quelle ville est surnommée la Ville Lumière ?',
    a: ['Paris', 'Las Vegas', 'Tokyo', 'Vienne'],
    fact: "Paris a été l'une des premières villes d'Europe à éclairer ses rues, et un grand centre du savoir au siècle des Lumières.",
  },
  hawaiian_pizza: {
    q: 'La pizza hawaïenne a été inventée dans quel pays ?',
    fact: 'La pizza hawaïenne a été inventée en 1962 en Ontario, au Canada, par Sam Panopoulos, né en Grèce.',
  },
  sauna_word: {
    q: 'De quelle langue vient le mot sauna ?',
    a: ['Finnois', 'Suédois', 'Russe', 'Allemand'],
    fact: "La Finlande compte environ 3 millions de saunas pour 5,6 millions d'habitants.",
  },
  most_official_language: {
    q: 'Quelle langue est officielle dans le plus de pays ?',
    a: ["L'anglais", 'Le français', "L'espagnol", "L'arabe"],
    fact: "L'anglais est langue officielle dans plus de 55 pays. Le français arrive deuxième.",
  },
  switzerland_languages: {
    q: 'Combien de langues nationales la Suisse a-t-elle ?',
    a: ['Quatre', 'Une', 'Deux', 'Trois'],
    fact: "La Suisse a quatre langues nationales : l'allemand, le français, l'italien et le romanche.",
  },
  most_spanish_speakers: {
    q: "Quel pays compte le plus d'hispanophones ?",
    fact: "Le Mexique compte environ 130 millions d'hispanophones, plus de deux fois plus que l'Espagne.",
  },
  no_euro: {
    q: "Lequel de ces pays n'utilise pas l'euro ?",
    fact: "La Suède fait partie de l'Union européenne mais a gardé sa propre monnaie, la couronne.",
  },
  land_of_smiles: {
    q: 'Quel pays est surnommé le pays du sourire ?',
    fact: 'La Thaïlande se présente aux visiteurs comme le pays du sourire depuis des décennies.',
  },
  buenos_aires_meaning: {
    q: 'Quelle capitale a un nom qui signifie Bons airs ?',
    a: ['Buenos Aires', 'Bogota', 'Lima', 'Santiago'],
    fact: "Buenos Aires signifie « bons airs » ou « vents favorables » en espagnol. Des marins l'ont nommée d'après leur sainte patronne.",
  },
  croissant: {
    q: "Le croissant s'inspire d'une pâtisserie de quel pays ?",
    fact: "Le croissant s'inspire du kipferl, une pâtisserie autrichienne en forme de croissant. Il est arrivé à Paris dans les années 1830.",
  },
  chess_origin: {
    q: 'Les échecs ont été inventés dans quel pays ?',
    fact: "Les échecs sont nés en Inde il y a environ 1 500 ans, sous la forme d'un jeu appelé chaturanga. Ils se sont répandus vers l'ouest par la Perse.",
  },
  windmills: {
    q: 'Quel pays est célèbre pour ses moulins à vent, ses tulipes et ses sabots ?',
    fact: "Les Pays-Bas ont compté environ 10 000 moulins à vent. Beaucoup servaient à pomper l'eau des terres situées sous le niveau de la mer.",
  },
  aztec_chocolate: {
    q: "Les Aztèques buvaient le chocolat en boisson amère. Ils vivaient dans ce qui est aujourd'hui quel pays ?",
    fact: 'Les Aztèques buvaient le chocolat froid, amer et relevé de piment. Le sucre a été ajouté plus tard, en Europe.',
  },
  panama_hat: {
    q: 'Dans quel pays fabrique-t-on les panamas ?',
    fact: "Les panamas ont toujours été tissés en Équateur. Ils doivent leur nom au fait qu'ils étaient expédiés via le Panama.",
  },
  dollar_ecuador: {
    q: "Quel pays d'Amérique du Sud a pour monnaie le dollar américain ?",
    fact: "L'Équateur a abandonné sa propre monnaie, le sucre, pour passer au dollar en 2000.",
  },
  spain_anthem: {
    q: 'Quel pays a un hymne national sans paroles ?',
    fact: "L'hymne de l'Espagne, la Marcha Real, n'a pas de paroles officielles. Dans les stades, le public le fredonne.",
  },
  village_named_hell: {
    q: 'Un village appelé Hell, enfer en anglais, gèle chaque hiver. Dans quel pays se trouve-t-il ?',
    fact: 'Hell est un village de Norvège qui a une gare. En hiver, la température peut descendre à moins 20 degrés Celsius.',
  },
  ethiopian_calendar: {
    q: 'Quel pays utilise un calendrier de 13 mois ?',
    fact: "Le calendrier de l'Éthiopie compte 12 mois de 30 jours et un court 13e mois. Il a sept à huit ans de retard sur le calendrier occidental.",
  },
  most_bicycles: {
    q: "Quel pays compte plus de vélos que d'habitants ?",
    fact: "Les Pays-Bas comptent environ 23 millions de vélos pour 18 millions d'habitants.",
  },
  greek_anthem: {
    q: 'Quel pays a un hymne national de 158 strophes ?',
    fact: "L'hymne de la Grèce, l'Hymne à la liberté, est un poème de 158 strophes. D'habitude, seules les deux premières sont chantées.",
  },
  bhutan_tv: {
    q: "Quel pays n'a pas autorisé la télévision avant 1999 ?",
    fact: 'Le Bhoutan a été le dernier pays au monde à introduire la télévision, en 1999. Internet est arrivé la même année.',
  },
  city_named_batman: {
    q: 'Une ville appelée Batman se trouve dans quel pays ?',
    fact: "Batman est une ville d'environ 450 000 habitants dans le sud-est de la Turquie. Elle doit son nom à la rivière Batman.",
  },
  addis_ababa_meaning: {
    q: 'Quelle capitale a un nom qui signifie Nouvelle fleur ?',
    a: ['Addis-Abeba', 'Nairobi', 'Kampala', 'Accra'],
    fact: "Addis-Abeba, la capitale de l'Éthiopie, signifie « nouvelle fleur » en amharique. La ville a été fondée en 1886.",
  },
  kuala_lumpur_meaning: {
    q: 'Quelle capitale a un nom qui signifie Confluent boueux ?',
    a: ['Kuala Lumpur', 'Jakarta', 'Manille', 'Hanoï'],
    fact: "Kuala Lumpur, la capitale de la Malaisie, est née d'un camp de mineurs d'étain, là où deux rivières boueuses se rejoignent.",
  },
  land_of_rabbits: {
    q: "Le nom de quel pays viendrait d'une expression antique signifiant Pays des lapins ?",
    fact: "Selon une théorie, des marins phéniciens auraient nommé l'Espagne d'après les nombreux lapins vus sur ses côtes.",
  },
};
