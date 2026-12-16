import type { FactText } from '../factPool/types';

// Translations of the fact pool, keyed by fact id. See ../factPool for the English source.
export const factTextPtBR: Record<string, FactText> = {
  // ─── flags ───
  nepal_shape: {
    q: 'Qual país tem a única bandeira nacional que não é um retângulo?',
    fact: 'A bandeira do Nepal é formada por dois triângulos, um sobre o outro. Todas as outras bandeiras nacionais são retangulares ou quadradas.',
  },
  canada_leaf: {
    q: 'Qual país tem uma folha de bordo na bandeira?',
    fact: 'O Canadá adotou a bandeira com a folha de bordo em 1965. Antes, usava uma bandeira vermelha com a Union Jack no canto.',
  },
  japan_sun: {
    q: 'Qual bandeira é um círculo vermelho sobre fundo branco?',
    fact: 'A bandeira do Japão se chama Hinomaru, o círculo do sol. Bangladesh e Palau também usam um único círculo, em outras cores.',
  },
  us_stars: {
    q: 'Quantas estrelas há na bandeira dos Estados Unidos?',
    a: ['50', '48', '51', '52'],
    fact: 'Uma estrela para cada um dos 50 estados. A bandeira atual é de 1960, depois que o Havaí virou estado.',
  },
  us_stripes: {
    q: 'O que representam as 13 listras da bandeira dos Estados Unidos?',
    a: ['As 13 colônias originais', 'Os 13 primeiros presidentes', 'Os 13 maiores estados', 'Os 13 anos de fundação'],
    fact: 'As 13 listras representam as 13 colônias britânicas que declararam independência em 1776.',
  },
  switzerland_square: {
    q: 'Qual destes países tem uma bandeira quadrada?',
    fact: 'Só dois países têm bandeira quadrada: a Suíça e a Cidade do Vaticano.',
  },
  bhutan_dragon: {
    q: 'A bandeira de qual país mostra um dragão?',
    fact: 'A bandeira do Butão mostra Druk, o dragão do trovão. O nome que o país dá a si mesmo significa Terra do Dragão do Trovão.',
  },
  mexico_eagle: {
    q: 'Qual bandeira mostra uma águia comendo uma serpente sobre um cacto?',
    fact: 'Segundo uma lenda asteca, o povo deveria construir sua cidade onde visse uma águia comendo uma serpente sobre um cacto. Essa cidade hoje é a Cidade do México.',
  },
  italy_tricolour: {
    q: 'Verde, branco e vermelho em três faixas verticais, sem emblema. Qual país?',
    fact: 'A bandeira da Itália é verde, branca e vermelha. O México usa as mesmas cores com um emblema, e a Irlanda troca o vermelho por laranja.',
  },
  france_tricolour: {
    q: 'Azul, branco e vermelho em três faixas verticais. Qual país?',
    fact: 'A tricolor da França vem da Revolução Francesa. Países Baixos, Rússia e Luxemburgo usam as mesmas cores em faixas horizontais.',
  },
  germany_colours: {
    q: 'Qual bandeira tem faixas horizontais preta, vermelha e dourada?',
    fact: 'A bandeira da Alemanha é preta, vermelha e dourada. A Bélgica usa preto, amarelo e vermelho em faixas verticais.',
  },
  israel_star: {
    q: 'Qual bandeira tem uma estrela azul de seis pontas?',
    fact: 'A bandeira de Israel mostra a Estrela de Davi entre duas faixas azuis. Foi adotada em 1948.',
  },
  union_jack_australia: {
    q: 'Qual destes países ainda tem a Union Jack na bandeira?',
    fact: 'Além do Reino Unido, quatro países ainda trazem a Union Jack na bandeira: Austrália, Nova Zelândia, Fiji e Tuvalu.',
  },
  most_common_colour: {
    q: 'Qual cor aparece em mais bandeiras nacionais?',
    a: ['Vermelho', 'Azul', 'Verde', 'Amarelo'],
    fact: 'O vermelho aparece em cerca de três de cada quatro bandeiras nacionais. Depois vêm o branco e o azul.',
  },
  china_stars: {
    q: 'Quantas estrelas há na bandeira da China?',
    a: ['Cinco', 'Uma', 'Quatro', 'Sete'],
    fact: 'A bandeira da China tem uma estrela grande e quatro pequenas. A estrela grande representa o Partido Comunista.',
  },
  croatia_checks: {
    q: 'Qual bandeira tem um escudo quadriculado vermelho e branco?',
    fact: 'O quadriculado da Croácia tem 25 quadrados vermelhos e brancos. O padrão é um símbolo croata desde a Idade Média.',
  },
  cyprus_map: {
    q: 'Qual destas bandeiras mostra o mapa do próprio país?',
    fact: 'Chipre e Kosovo são os únicos dois países com o próprio contorno na bandeira. Chipre escolheu um laranja cor de cobre e evitou o azul e o vermelho da Grécia e da Turquia.',
  },
  cambodia_temple: {
    q: 'A bandeira de qual país mostra um templo famoso?',
    fact: 'A bandeira do Camboja mostra Angkor Wat, o maior monumento religioso do mundo.',
  },
  mozambique_rifle: {
    q: 'Qual bandeira mostra um fuzil AK-47?',
    fact: 'A bandeira de Moçambique tem um AK-47 cruzado com uma enxada sobre um livro aberto. É a única bandeira nacional com um fuzil de assalto moderno.',
  },
  indonesia_monaco: {
    q: 'A bandeira de qual país é quase idêntica à da Indonésia?',
    fact: 'Indonésia e Mônaco usam vermelho sobre branco. Só as proporções mudam. A Polônia tem as mesmas duas cores, invertidas.',
  },
  brazil_motto: {
    q: 'Quais palavras estão escritas na bandeira do Brasil?',
    a: ['Ordem e Progresso', 'União e Liberdade', 'Deus e Pátria', 'Paz e Justiça'],
    fact: 'A faixa diz "Ordem e Progresso". As estrelas mostram o céu do Rio de Janeiro em 15 de novembro de 1889.',
  },
  brazil_stars: {
    q: 'O que representam as 27 estrelas da bandeira do Brasil?',
    a: ['Os estados e o Distrito Federal', 'Os heróis da fundação', 'As maiores cidades', 'Os principais rios'],
    fact: 'A bandeira do Brasil tem 27 estrelas: uma para cada um dos 26 estados e uma para o Distrito Federal.',
  },
  southern_cross: {
    q: 'Qual grupo de estrelas aparece nas bandeiras da Austrália e da Nova Zelândia?',
    a: ['O Cruzeiro do Sul', 'A Ursa Maior', 'Órion', 'As Plêiades'],
    fact: 'O Cruzeiro do Sul aparece em cinco bandeiras nacionais: Austrália, Brasil, Nova Zelândia, Papua-Nova Guiné e Samoa.',
  },
  purple_rare: {
    q: 'Qual cor quase não aparece em bandeiras nacionais?',
    a: ['Roxo', 'Laranja', 'Preto', 'Azul-claro'],
    fact: 'O corante roxo já foi caríssimo. Hoje, pouquíssimas bandeiras o usam: a Dominica tem um papagaio roxo e a Nicarágua, um arco-íris com uma faixa roxa.',
  },
  lebanon_cedar: {
    q: 'Qual país tem um cedro na bandeira?',
    fact: 'O cedro é símbolo do Líbano há milhares de anos. Sua madeira era valorizada em todo o mundo antigo.',
  },
  uganda_crane: {
    q: 'Qual bandeira mostra um grou apoiado em uma perna só?',
    fact: 'O grou-coroado-cinzento é a ave nacional de Uganda. Na bandeira, ele levanta uma perna para mostrar o país seguindo em frente.',
  },
  kenya_shield: {
    q: 'Qual bandeira mostra um escudo massai e duas lanças?',
    fact: 'O escudo e as lanças da bandeira do Quênia representam a defesa da liberdade.',
  },
  saudi_sword: {
    q: 'Qual bandeira mostra uma espada abaixo de uma linha de escrita árabe?',
    fact: 'O texto na bandeira da Arábia Saudita é a declaração de fé islâmica. Por isso, a bandeira nunca é hasteada a meio mastro.',
  },
  albania_eagle: {
    q: 'Qual bandeira é uma águia preta de duas cabeças sobre fundo vermelho?',
    fact: 'A águia da Albânia vem do estandarte de Skanderbeg, o herói nacional do país no século XV.',
  },
  sri_lanka_lion: {
    q: 'Qual bandeira mostra um leão segurando uma espada?',
    fact: 'O leão na bandeira do Sri Lanka representa o povo cingalês. As faixas verde e laranja representam as comunidades muçulmana e tâmil.',
  },
  south_africa_colours: {
    q: 'Quantas cores tem a bandeira da África do Sul?',
    a: ['Seis', 'Três', 'Quatro', 'Cinco'],
    fact: 'A bandeira da África do Sul tem seis cores: vermelho, branco, azul, verde, amarelo e preto. Foi adotada em 1994.',
  },
  no_crescent: {
    q: 'Qual destas bandeiras não tem lua crescente?',
    fact: 'A bandeira do Marrocos é uma estrela verde de cinco pontas sobre vermelho. Turquia, Paquistão e Argélia mostram um crescente e uma estrela.',
  },
  no_nordic_cross: {
    q: 'Qual destes países não tem uma cruz na bandeira?',
    fact: 'Dinamarca, Suécia, Noruega, Finlândia e Islândia usam a cruz nórdica. A bandeira da Estônia tem três faixas: azul, preta e branca.',
  },
  ireland_ivory_coast: {
    q: 'A bandeira de qual país é a da Irlanda espelhada?',
    fact: 'A Irlanda é verde, branca e laranja. A Costa do Marfim é laranja, branca e verde.',
  },
  netherlands_luxembourg: {
    q: 'Qual bandeira parece a dos Países Baixos com um azul mais claro?',
    fact: 'A bandeira de Luxemburgo tem as mesmas faixas vermelha, branca e azul dos Países Baixos. O azul é mais claro e a bandeira é mais comprida.',
  },
  liberia_star: {
    q: 'Qual bandeira africana tem listras vermelhas e brancas e uma única estrela branca sobre azul?',
    fact: 'A Libéria foi fundada por escravos libertos vindos dos Estados Unidos, e sua bandeira segue a americana. A capital, Monróvia, leva o nome do presidente James Monroe.',
  },
  sun_of_may: {
    q: 'Um sol com rosto aparece na bandeira da Argentina e de qual outro país?',
    fact: 'O Sol de Maio está nas bandeiras da Argentina e do Uruguai. Ele marca a revolução de maio de 1810 contra o domínio espanhol.',
  },
  vatican_keys: {
    q: 'Qual bandeira mostra duas chaves cruzadas?',
    fact: 'As chaves de ouro e de prata na bandeira da Cidade do Vaticano são as chaves de São Pedro.',
  },
  south_korea_symbol: {
    q: 'O que representa o círculo vermelho e azul da bandeira da Coreia do Sul?',
    a: ['Yin e yang', 'O sol nascente', 'Uma flor de lótus', 'A lua cheia'],
    fact: 'O círculo na bandeira da Coreia do Sul é o taegeuk: yin e yang, forças opostas em equilíbrio.',
  },
  vexillology: {
    q: 'Como se chama o estudo das bandeiras?',
    a: ['Vexilologia', 'Heráldica', 'Numismática', 'Cartografia'],
    fact: 'Vexilologia é o estudo das bandeiras. A palavra vem de "vexillum", um estandarte levado pelos soldados romanos.',
  },
  eu_stars: {
    q: 'Quantas estrelas há na bandeira da União Europeia?',
    a: ['12', '15', '27', '50'],
    fact: 'A bandeira europeia tem 12 estrelas. Elas representam a união, não os membros, por isso o número não muda quando novos países entram.',
  },
  red_cross_swiss: {
    q: 'O emblema da Cruz Vermelha é a bandeira de qual país com as cores invertidas?',
    fact: 'A Cruz Vermelha foi fundada em Genebra em 1863. Seu emblema é a bandeira da Suíça invertida: uma cruz vermelha sobre branco.',
  },
  georgia_crosses: {
    q: 'Qual bandeira tem cinco cruzes vermelhas sobre branco?',
    fact: 'A bandeira da Geórgia tem uma cruz grande e quatro pequenas. O desenho vem da Idade Média e voltou a ser usado em 2004.',
  },
  moon_flags: {
    q: 'Quantas bandeiras dos Estados Unidos foram fincadas na Lua?',
    a: ['Seis', 'Uma', 'Três', 'Doze'],
    fact: 'Cada uma das seis missões Apollo deixou uma bandeira na Lua. Décadas de sol provavelmente as desbotaram até ficarem brancas.',
  },
  romania_chad: {
    q: 'A bandeira de qual país é quase idêntica à da Romênia?',
    fact: 'Chade e Romênia usam faixas verticais azul, amarela e vermelha. O azul do Chade é um pouco mais escuro.',
  },
  libya_green: {
    q: 'Qual país já teve uma bandeira toda verde, sem nada nela?',
    fact: 'De 1977 a 2011, a bandeira da Líbia era toda verde. Era a única bandeira nacional de uma só cor e sem desenho.',
  },
  paraguay_two_sides: {
    q: 'Qual bandeira tem um emblema diferente na frente e no verso?',
    fact: 'A bandeira do Paraguai mostra o brasão nacional na frente e o selo do Tesouro no verso.',
  },
  philippines_war: {
    q: 'Qual país hasteia a bandeira de cabeça para baixo em tempo de guerra?',
    fact: 'Em tempo de paz, a bandeira das Filipinas fica com a faixa azul em cima. Em tempo de guerra, ela é virada e o vermelho fica em cima.',
  },
  jamaica_colours: {
    q: 'Qual é a única bandeira nacional sem vermelho, branco ou azul?',
    fact: 'A bandeira da Jamaica é verde, dourada e preta. Todas as outras bandeiras nacionais têm pelo menos uma destas cores: vermelho, branco ou azul.',
  },
  dominica_parrot: {
    q: 'Qual bandeira mostra um papagaio roxo?',
    fact: 'A bandeira da Dominica mostra o papagaio sisserou, que só vive nessa ilha. É uma das poucas bandeiras com roxo.',
  },
  kiribati_bird: {
    q: 'Qual bandeira mostra uma ave voando sobre um sol nascente e ondas do mar?',
    fact: 'A bandeira de Kiribati mostra uma ave-fragata sobre um sol nascente. As três linhas onduladas representam seus três grupos de ilhas.',
  },
  png_bird: {
    q: 'Qual bandeira mostra uma ave-do-paraíso?',
    fact: 'A bandeira de Papua-Nova Guiné foi desenhada em 1971 por Susan Karike, uma estudante de 15 anos.',
  },
  barbados_trident: {
    q: 'Qual bandeira mostra a ponta de um tridente?',
    fact: 'O tridente na bandeira de Barbados tem a haste quebrada. Ele marca a ruptura com o domínio colonial em 1966.',
  },
  lesotho_hat: {
    q: 'Qual bandeira mostra um chapéu de palha tradicional?',
    fact: 'A bandeira do Lesoto mostra um mokorotlo, o chapéu de palha cônico do povo basoto.',
  },
  kazakhstan_eagle: {
    q: 'Qual bandeira mostra uma águia voando sob um sol, sobre azul-celeste?',
    fact: 'A bandeira do Cazaquistão mostra uma águia-das-estepes sob um sol de 32 raios, sobre um fundo azul-celeste.',
  },
  turkmenistan_carpet: {
    q: 'Qual bandeira tem uma faixa com padrões de tapete em um dos lados?',
    fact: 'A bandeira do Turcomenistão traz cinco padrões de tapete, um para cada uma de suas principais tribos. É uma das bandeiras nacionais mais detalhadas.',
  },
  belize_woodcutters: {
    q: 'Qual bandeira mostra dois lenhadores ao lado de uma árvore?',
    fact: 'A bandeira de Belize mostra dois lenhadores e um mogno. O comércio de madeira deu origem à colônia.',
  },
  zimbabwe_bird: {
    q: 'Qual bandeira mostra uma ave esculpida em pedra, encontrada em ruínas antigas?',
    fact: 'A Ave do Zimbábue é uma escultura em pedra-sabão das ruínas do Grande Zimbábue, uma cidade construída há cerca de 900 anos.',
  },
  india_wheel: {
    q: 'Quantos raios tem a roda no centro da bandeira da Índia?',
    a: ['24', '8', '12', '36'],
    fact: 'A roda na bandeira da Índia é o Ashoka Chakra. Ela tem 24 raios.',
  },
  greece_stripes: {
    q: 'Quantas listras tem a bandeira da Grécia?',
    a: ['Nove', 'Cinco', 'Sete', 'Onze'],
    fact: 'A bandeira da Grécia tem nove listras. Dizem que elas correspondem às nove sílabas de "Liberdade ou Morte" em grego.',
  },
  nz_red_stars: {
    q: 'Como diferenciar a bandeira da Nova Zelândia da bandeira da Austrália?',
    a: ['As estrelas são vermelhas', 'Não tem a Union Jack', 'O fundo é verde', 'Tem mais estrelas'],
    fact: 'A bandeira da Nova Zelândia tem quatro estrelas vermelhas com bordas brancas. A da Austrália tem seis estrelas brancas.',
  },
  ethiopia_colours: {
    q: 'O verde, o amarelo e o vermelho de muitas bandeiras africanas vêm de qual país?',
    fact: 'A Etiópia resistiu ao domínio colonial, por isso muitos países africanos recém-independentes adotaram seu verde, amarelo e vermelho.',
  },
  portugal_sphere: {
    q: 'O que é o globo dourado na bandeira de Portugal?',
    a: ['Um instrumento de navegação', 'Uma coroa real', 'O sol', 'Uma bala de canhão'],
    fact: 'É uma esfera armilar, um instrumento que os navegadores usavam para ler as estrelas. Ela marca a era das grandes navegações de Portugal.',
  },
  bangladesh_circle: {
    q: 'Por que o círculo vermelho da bandeira de Bangladesh fica um pouco fora do centro?',
    a: ['Para parecer centralizado ao tremular', 'Para marcar a capital', 'Foi um erro de impressão', 'Para seguir o nascer do sol'],
    fact: 'O círculo da bandeira de Bangladesh fica um pouco mais perto do mastro. Quando a bandeira tremula, ele parece centralizado.',
  },
  olympic_colours: {
    q: 'Por que as cores dos anéis olímpicos foram escolhidas?',
    a: ['Toda bandeira nacional tinha pelo menos uma', 'Cada cor representa um continente', 'Uma para cada país fundador', 'Uma para cada esporte original'],
    fact: 'Azul, amarelo, preto, verde e vermelho sobre branco: em 1913, toda bandeira nacional do mundo tinha pelo menos uma dessas cores.',
  },
  un_flag_plant: {
    q: 'Qual planta envolve o mapa-múndi na bandeira das Nações Unidas?',
    a: ['Ramos de oliveira', 'Folhas de louro', 'Trigo', 'Folhas de palmeira'],
    fact: 'A bandeira das Nações Unidas mostra um mapa-múndi entre dois ramos de oliveira, símbolo de paz.',
  },
  grenada_nutmeg: {
    q: 'Qual bandeira mostra uma noz-moscada?',
    fact: 'Granada é conhecida como Ilha das Especiarias e é uma das maiores produtoras de noz-moscada do mundo. Uma noz-moscada fica à esquerda na bandeira.',
  },
  kyrgyzstan_yurt: {
    q: 'O que mostra o símbolo no centro da bandeira do Quirguistão?',
    a: ['O teto de uma iurta', 'A cúpula de uma mesquita', 'O pico de uma montanha', 'Uma roda de carroça'],
    fact: 'É um tunduk, a coroa de madeira no alto de uma iurta, vista de dentro. Ele fica dentro de um sol com 40 raios.',
  },
  qatar_ratio: {
    q: 'Qual é a única bandeira nacional mais de duas vezes mais larga do que alta?',
    fact: 'A bandeira do Catar tem proporção de 11 por 28, a mais comprida de todas as bandeiras nacionais.',
  },
  spain_pillars: {
    q: 'O que representam as duas colunas da bandeira da Espanha?',
    a: ['As Colunas de Hércules', 'Os portões de Madri', 'Dois reis fundadores', 'Os Pireneus'],
    fact: 'As colunas são as Colunas de Hércules, o nome antigo dos dois lados do Estreito de Gibraltar.',
  },

  // ─── records ───
  largest_country: {
    q: 'Qual é o maior país do mundo?',
    fact: 'A Rússia tem cerca de 17 milhões de quilômetros quadrados, cerca de 1,7 vez o tamanho do Canadá, o segundo maior.',
  },
  smallest_country: {
    q: 'Qual é o menor país do mundo?',
    fact: 'A Cidade do Vaticano tem menos de meio quilômetro quadrado. Dá para atravessá-la a pé em cerca de 20 minutos.',
  },
  most_people: {
    q: 'Qual país tem mais habitantes?',
    fact: 'A Índia passou a China em 2023 e hoje tem mais de 1,4 bilhão de habitantes.',
  },
  largest_ocean: {
    q: 'Qual é o maior oceano?',
    a: ['Pacífico', 'Atlântico', 'Índico', 'Ártico'],
    fact: 'O Pacífico cobre cerca de um terço do planeta. É maior do que toda a terra firme do mundo somada.',
  },
  highest_mountain: {
    q: 'Qual é a montanha mais alta do mundo?',
    a: ['Monte Everest', 'K2', 'Kilimanjaro', 'Denali'],
    fact: 'O Monte Everest tem 8.849 metros acima do nível do mar, na fronteira entre o Nepal e a China.',
  },
  largest_continent: {
    q: 'Qual é o maior continente?',
    a: ['Ásia', 'África', 'América do Norte', 'Antártida'],
    fact: 'A Ásia tem cerca de 30% das terras do mundo e cerca de 60% da sua população.',
  },
  smallest_continent: {
    q: 'Qual é o menor continente?',
    a: ['Austrália', 'Europa', 'Antártida', 'América do Sul'],
    fact: 'A Austrália é o menor continente. É também o único continente ocupado quase inteiramente por um só país.',
  },
  africa_most_countries: {
    q: 'Qual continente tem mais países?',
    a: ['África', 'Ásia', 'Europa', 'América do Sul'],
    fact: 'A África tem 54 países, mais do que qualquer outro continente.',
  },
  largest_rainforest: {
    q: 'Qual é a maior floresta tropical do mundo?',
    a: ['Amazônia', 'Congo', 'Bornéu', 'Daintree'],
    fact: 'A Floresta Amazônica cobre cerca de 5,5 milhões de quilômetros quadrados. Cerca de 60% dela fica no Brasil.',
  },
  great_barrier_reef: {
    q: 'O maior recife de coral do mundo fica na costa de qual país?',
    fact: 'A Grande Barreira de Corais se estende por cerca de 2.300 quilômetros ao longo da costa da Austrália. Ela pode ser vista do espaço.',
  },
  tallest_building: {
    q: 'Qual país tem o prédio mais alto do mundo?',
    fact: 'O Burj Khalifa, em Dubai, tem 828 metros de altura. É o prédio mais alto do mundo desde 2010.',
  },
  largest_island: {
    q: 'Qual é a maior ilha do mundo?',
    a: ['Groenlândia', 'Madagascar', 'Bornéu', 'Grã-Bretanha'],
    fact: 'A Groenlândia é a maior ilha, com cerca de 2,1 milhões de quilômetros quadrados. A Austrália é maior, mas conta como continente.',
  },
  most_visited: {
    q: 'Qual país recebe mais visitantes estrangeiros por ano?',
    fact: 'A França recebe cerca de 100 milhões de visitantes estrangeiros por ano, mais do que qualquer outro país.',
  },
  coldest_continent: {
    q: 'Em qual continente foi medida a temperatura mais baixa já registrada?',
    a: ['Antártida', 'Ásia', 'América do Norte', 'Europa'],
    fact: 'A Estação Vostok, na Antártida, registrou menos 89,2 graus Celsius em julho de 1983.',
  },
  longest_mountain_range: {
    q: 'Qual é a cordilheira mais longa em terra firme?',
    a: ['Os Andes', 'O Himalaia', 'As Montanhas Rochosas', 'Os Alpes'],
    fact: 'Os Andes se estendem por cerca de 7.000 quilômetros pelo lado oeste da América do Sul, passando por sete países.',
  },
  everest_border: {
    q: 'O Monte Everest fica na fronteira do Nepal com qual outro país?',
    fact: 'O cume do Everest fica na fronteira entre o Nepal e a China. Os alpinistas podem subir por qualquer um dos lados.',
  },
  largest_africa: {
    q: 'Qual é o maior país da África?',
    fact: 'A Argélia se tornou o maior país da África em 2011, quando o Sudão do Sul se separou do Sudão.',
  },
  longest_coastline: {
    q: 'Qual país tem o litoral mais extenso?',
    fact: 'O litoral do Canadá tem cerca de 243.000 quilômetros, de longe o mais extenso de todos os países.',
  },
  most_lakes: {
    q: 'Qual país tem mais lagos?',
    fact: 'O Canadá tem mais lagos do que qualquer outro país. Por algumas contagens, tem mais do que o resto do mundo somado.',
  },
  china_one_timezone: {
    q: 'Quantos fusos horários a China usa?',
    a: ['Um', 'Três', 'Quatro', 'Cinco'],
    fact: 'A China é larga o bastante para cinco fusos horários, mas usa um só: o horário de Pequim. No extremo oeste, o sol pode nascer às 10 da manhã.',
  },
  russia_timezones: {
    q: 'Quantos fusos horários tem a Rússia?',
    a: ['11', '5', '7', '9'],
    fact: 'A Rússia tem 11 fusos horários. Quando é hora do café da manhã no oeste, já é noite no extremo leste.',
  },
  longest_border: {
    q: 'Quais dois países têm a fronteira mais longa do mundo?',
    a: ['Canadá e Estados Unidos', 'Rússia e Cazaquistão', 'Argentina e Chile', 'China e Mongólia'],
    fact: 'A fronteira entre o Canadá e os Estados Unidos tem 8.891 quilômetros, incluindo a fronteira com o Alasca.',
  },
  highest_capital: {
    q: 'A sede de governo mais alta do mundo fica em qual país?',
    fact: 'La Paz, sede do governo da Bolívia, fica a cerca de 3.640 metros acima do nível do mar. Os visitantes costumam sentir falta de ar.',
  },
  lowest_land: {
    q: "O ponto mais baixo em terra firme fica na margem de qual corpo d'água?",
    a: ['O Mar Morto', 'O Mar Cáspio', 'O Mar Vermelho', 'O Mar de Aral'],
    fact: 'A margem do Mar Morto fica cerca de 430 metros abaixo do nível do mar, o ponto mais baixo em terra firme no planeta.',
  },
  deepest_ocean: {
    q: 'Onde fica o ponto mais profundo do oceano?',
    a: ['A Fossa das Marianas', 'A Fossa de Porto Rico', 'A Fossa de Java', 'A Fossa de Tonga'],
    fact: 'A Fossa das Marianas, no Pacífico, tem quase 11 quilômetros de profundidade. O Monte Everest caberia lá dentro com 2 quilômetros de folga.',
  },
  largest_lake: {
    q: 'Qual é o maior lago do mundo?',
    a: ['O Mar Cáspio', 'O Lago Superior', 'O Lago Vitória', 'O Lago Baikal'],
    fact: 'O Mar Cáspio é um lago, o maior do mundo. Ele é maior do que a Alemanha.',
  },
  angel_falls: {
    q: 'Qual país tem a cachoeira mais alta do mundo?',
    fact: 'O Salto Ángel, na Venezuela, tem uma queda de 979 metros. Boa parte da água vira névoa antes de chegar ao chão.',
  },
  driest_desert: {
    q: 'O deserto mais seco fora dos polos, o Atacama, fica em qual país?',
    fact: 'Partes do Deserto do Atacama, no Chile, passaram anos sem chuva mensurável. Agências espaciais testam veículos para Marte ali.',
  },
  coldest_town: {
    q: 'Qual país tem a cidade habitada o ano todo mais fria do mundo?',
    fact: 'Oymyakon, na Sibéria, já registrou menos 67,7 graus Celsius. Cerca de 500 pessoas vivem lá.',
  },
  thin_country: {
    q: 'Qual país tem mais de 4.000 km de comprimento, mas só cerca de 180 km de largura média?',
    fact: 'O Chile se estende por cerca de 4.300 quilômetros de norte a sul. Sua largura média é de cerca de 180 quilômetros.',
  },
  least_crowded: {
    q: 'Qual país tem menos habitantes para o seu tamanho?',
    fact: 'A Mongólia tem cerca de duas pessoas por quilômetro quadrado. Lá há mais cavalos do que pessoas.',
  },
  newest_country: {
    q: 'Qual é o país mais novo do mundo?',
    fact: 'O Sudão do Sul se tornou independente do Sudão em 9 de julho de 2011.',
  },
  largest_caribbean: {
    q: 'Qual é o maior país do Caribe?',
    fact: 'Cuba é a maior ilha do Caribe, com cerca de 1.250 quilômetros de uma ponta à outra.',
  },
  largest_in_europe: {
    q: 'Qual é o maior país que fica inteiramente na Europa?',
    fact: 'A Ucrânia tem cerca de 600.000 quilômetros quadrados, o maior país totalmente dentro da Europa. A Rússia é maior, mas a maior parte dela fica na Ásia.',
  },
  smaller_than_central_park: {
    q: 'Qual país é menor do que o Central Park, em Nova York?',
    fact: 'Mônaco tem cerca de 2 quilômetros quadrados. O Central Park tem 3,4.',
  },
  salt_flat: {
    q: 'Qual país tem o maior deserto de sal do mundo?',
    fact: 'O Salar de Uyuni, na Bolívia, cobre mais de 10.000 quilômetros quadrados. Depois da chuva, ele vira um espelho gigante.',
  },
  kilimanjaro: {
    q: 'O Kilimanjaro, a montanha mais alta da África, fica em qual país?',
    fact: 'O Kilimanjaro, na Tanzânia, tem 5.895 metros de altura. É a montanha mais alta do mundo que não faz parte de uma cordilheira.',
  },
  mont_blanc: {
    q: 'O Mont Blanc, o pico mais alto dos Alpes, fica na fronteira da França com qual país?',
    fact: 'O Mont Blanc tem cerca de 4.800 metros de altura e fica na fronteira entre a França e a Itália. Um túnel rodoviário passa por baixo dele.',
  },
  seventeen_thousand_islands: {
    q: 'Qual país é formado por mais de 17.000 ilhas?',
    fact: 'A Indonésia tem mais de 17.000 ilhas. Cerca de 6.000 delas são habitadas.',
  },
  lake_victoria: {
    q: 'Qual é o maior lago da África?',
    a: ['Lago Vitória', 'Lago Tanganica', 'Lago Malaui', 'Lago Chade'],
    fact: 'O Lago Vitória é dividido entre Tanzânia, Uganda e Quênia. Tem mais ou menos o tamanho da Irlanda.',
  },
  sahara_size: {
    q: 'O Saara tem mais ou menos o tamanho de qual país?',
    a: ['Os Estados Unidos', 'A Índia', 'O México', 'A França'],
    fact: 'O Saara cobre cerca de 9 milhões de quilômetros quadrados, perto do tamanho dos Estados Unidos ou da China.',
  },
  krakatoa: {
    q: 'O som mais alto já registrado veio de um vulcão em qual país?',
    fact: 'Quando o Krakatoa, na Indonésia, entrou em erupção em 1883, a explosão foi ouvida a cerca de 4.800 quilômetros de distância.',
  },
  most_crowded: {
    q: 'Qual é o país mais densamente povoado do mundo?',
    fact: 'Mônaco reúne cerca de 38.000 pessoas em 2 quilômetros quadrados.',
  },
  longest_place_name: {
    q: 'Um vilarejo com um nome de 58 caracteres, que começa com "Llanfair", fica em qual parte do Reino Unido?',
    a: ['País de Gales', 'Escócia', 'Inglaterra', 'Irlanda do Norte'],
    fact: 'Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch fica no País de Gales. O nome foi alongado na década de 1860 para atrair visitantes.',
  },
  largest_desert: {
    q: 'Qual é o maior deserto do mundo?',
    a: ['A Antártida', 'O Saara', 'O Gobi', 'O Deserto da Arábia'],
    fact: 'Um deserto é definido pela pouca chuva ou neve que recebe, não pelo calor. A Antártida é o maior, à frente do Ártico e do Saara.',
  },
  france_timezones: {
    q: 'Qual país abrange mais fusos horários?',
    fact: 'Contando seus territórios ultramarinos, a França abrange 12 fusos horários, um a mais que a Rússia.',
  },
  most_neighbours: {
    q: 'Quais dois países fazem fronteira com 14 outros cada um, mais do que qualquer outro país?',
    a: ['China e Rússia', 'Brasil e Alemanha', 'Índia e China', 'Rússia e Brasil'],
    fact: 'China e Rússia fazem fronteira terrestre com 14 países cada uma.',
  },
  largest_landlocked: {
    q: 'Qual é o maior país sem litoral oceânico?',
    fact: 'O Cazaquistão é o nono maior país do mundo e o maior sem saída para o mar.',
  },
  deepest_lake: {
    q: 'Qual é o lago mais profundo do mundo?',
    a: ['Lago Baikal', 'Lago Tanganica', 'Mar Cáspio', 'Lago Superior'],
    fact: 'O Lago Baikal, na Sibéria, tem 1.642 metros de profundidade. Ele guarda cerca de um quinto da água doce não congelada do mundo.',
  },
  hottest_temperature: {
    q: 'A temperatura do ar mais alta já medida foi registrada em qual país?',
    fact: 'O Vale da Morte, na Califórnia, chegou a 56,7 graus Celsius em julho de 1913.',
  },
  most_languages: {
    q: 'Qual país tem mais idiomas?',
    fact: 'Cerca de 840 idiomas são falados em Papua-Nova Guiné, mais do que em qualquer outro país.',
  },
  most_pyramids: {
    q: 'Qual país tem mais pirâmides?',
    fact: 'O Sudão tem mais de 200 pirâmides, cerca do dobro do Egito. Elas foram construídas pelo reino de Kush.',
  },
  oldest_republic: {
    q: 'Qual país se diz a república mais antiga do mundo?',
    fact: 'San Marino remonta sua fundação ao ano 301. O país é totalmente cercado pela Itália.',
  },
  smallest_africa: {
    q: 'Qual é o menor país da África?',
    fact: 'As Seicheles são um grupo de 115 ilhas no Oceano Índico, com cerca de 120.000 habitantes.',
  },
  no_rivers: {
    q: 'Qual destes países não tem rios permanentes?',
    fact: 'A Arábia Saudita é o maior país sem rios permanentes. Seus leitos de rio só enchem depois da chuva.',
  },
  largest_cave: {
    q: 'Qual país tem a maior caverna do mundo?',
    fact: 'A caverna Son Doong, no Vietnã, é grande o bastante para abrigar um prédio de 40 andares. Ela tem seu próprio rio e sua própria selva.',
  },
  mauna_kea: {
    q: 'Medida da base ao pico, qual é a montanha mais alta da Terra?',
    a: ['Mauna Kea', 'Monte Everest', 'Denali', 'Kilimanjaro'],
    fact: 'O Mauna Kea, no Havaí, se eleva mais de 10.000 metros a partir do fundo do mar. A maior parte dele está submersa.',
  },
  aconcagua: {
    q: 'A montanha mais alta fora da Ásia fica em qual país?',
    fact: 'O Aconcágua, na Argentina, tem 6.961 metros de altura, o pico mais alto fora da Ásia.',
  },
  k2_border: {
    q: 'O K2, a segunda montanha mais alta, fica na fronteira da China com qual país?',
    fact: 'O K2 tem 8.611 metros de altura e fica na fronteira entre o Paquistão e a China. É mais difícil de escalar que o Everest.',
  },
  danube_countries: {
    q: 'Qual rio atravessa dez países, mais do que qualquer outro?',
    a: ['O Danúbio', 'O Nilo', 'O Reno', 'O Amazonas'],
    fact: 'O Danúbio atravessa dez países e quatro capitais: Viena, Bratislava, Budapeste e Belgrado.',
  },
  bangkok_long_name: {
    q: 'Qual capital tem um nome oficial completo de 168 letras?',
    a: ['Bangkok', 'Reykjavík', 'Kuala Lumpur', 'Ulan Bator'],
    fact: 'O nome cerimonial de Bangkok é o nome mais longo entre todas as capitais. Os moradores o encurtam para Krung Thep.',
  },
  lowest_country: {
    q: 'Qual é o país mais baixo do mundo?',
    fact: 'O ponto natural mais alto das Maldivas fica a cerca de 2,4 metros acima do mar.',
  },
  double_landlocked: {
    q: 'Só dois países são cercados apenas por países sem saída para o mar. Liechtenstein e qual outro?',
    fact: 'Saindo do Uzbequistão ou de Liechtenstein, é preciso cruzar pelo menos duas fronteiras para chegar a um oceano.',
  },
  four_hemispheres: {
    q: 'Qual é o único país que fica nos quatro hemisférios?',
    fact: 'As ilhas de Kiribati se espalham dos dois lados do equador e do meridiano de 180 graus, por isso o país fica no norte, no sul, no leste e no oeste.',
  },
  chimborazo: {
    q: 'O pico de montanha mais distante do centro da Terra fica em qual país?',
    fact: 'A Terra é mais larga na linha do equador, por isso o topo do Chimborazo, no Equador, fica mais longe do centro do planeta que o topo do Everest.',
  },
  all_above_1000m: {
    q: 'Qual é o único país que fica inteiramente acima de 1.000 metros?',
    fact: 'O ponto mais baixo do Lesoto fica a cerca de 1.400 metros acima do nível do mar. Nenhum outro país tem o ponto mais baixo tão alto.',
  },
  lightning_lake: {
    q: 'O lugar com mais raios na Terra é um lago em qual país?',
    fact: 'Tempestades se formam sobre o Lago Maracaibo, na Venezuela, na maioria das noites do ano. Os navegantes já usaram os clarões para se orientar.',
  },

  // ─── nature ───
  kangaroos: {
    q: 'Qual país tem mais cangurus do que pessoas?',
    fact: 'A Austrália tem cerca de 27 milhões de habitantes e, num ano bom, mais de 40 milhões de cangurus.',
  },
  pandas: {
    q: 'Os pandas-gigantes só vivem na natureza em um país. Qual?',
    fact: 'Menos de 2.000 pandas-gigantes vivem na natureza, todos nas florestas de montanha do centro da China.',
  },
  kiwi_bird: {
    q: 'O kiwi, uma ave que não voa, vem de qual país?',
    fact: 'O kiwi só vive na Nova Zelândia. Ele põe um dos maiores ovos em relação ao tamanho do corpo entre todas as aves.',
  },
  polar_bears: {
    q: 'Onde vivem os ursos-polares?',
    a: ['No Ártico', 'Na Antártida', 'Nos dois polos', 'Em nenhum dos polos'],
    fact: 'Os ursos-polares vivem no Ártico e os pinguins, no sul. Na natureza, eles nunca se encontram.',
  },
  dead_sea_float: {
    q: 'Por que as pessoas flutuam com tanta facilidade no Mar Morto?',
    a: ['Ele é muito salgado', 'Ele é muito quente', 'Ele é muito raso', 'Ele tem correntes fortes'],
    fact: 'O Mar Morto é quase dez vezes mais salgado que o oceano. O sal deixa a água densa o bastante para sustentar uma pessoa.',
  },
  water_cover: {
    q: 'Quanto da superfície da Terra é coberto por água?',
    a: ['Cerca de 70%', 'Cerca de 50%', 'Cerca de 60%', 'Cerca de 90%'],
    fact: 'A água cobre cerca de 71% da superfície da Terra. Quase toda ela é água salgada.',
  },
  midnight_sun: {
    q: 'Em qual destes países o sol fica no céu a noite toda no verão?',
    fact: 'Ao norte do Círculo Polar Ártico, o sol não se põe por semanas no verão. No norte da Noruega, isso vai de maio a julho.',
  },
  ring_of_fire: {
    q: 'O Círculo de Fogo é uma cadeia de vulcões ao redor de qual oceano?',
    a: ['O Pacífico', 'O Atlântico', 'O Índico', 'O Ártico'],
    fact: 'Cerca de três quartos dos vulcões do mundo e a maioria dos terremotos ficam ao longo do Círculo de Fogo do Pacífico.',
  },
  amazon_most_water: {
    q: 'Qual rio transporta mais água?',
    a: ['O Amazonas', 'O Nilo', 'O Congo', 'O Mississippi'],
    fact: 'O Amazonas leva cerca de um quinto de toda a água de rios que chega aos oceanos.',
  },
  smallest_ocean: {
    q: 'Qual é o menor oceano?',
    a: ['Ártico', 'Índico', 'Atlântico', 'Pacífico'],
    fact: 'O Oceano Ártico é o menor e o mais raso dos oceanos. Boa parte dele fica coberta de gelo o ano todo.',
  },
  gorillas: {
    q: 'Os gorilas selvagens vivem em qual continente?',
    a: ['África', 'Ásia', 'América do Sul', 'Austrália'],
    fact: 'Todos os gorilas selvagens vivem na África central. Os gorilas-das-montanhas só existem em Ruanda, Uganda e na RD do Congo.',
  },
  fjords: {
    q: 'Qual destes países é famoso pelos fiordes?',
    fact: 'A Noruega tem mais de 1.000 fiordes, braços de mar profundos escavados por geleiras. A palavra fiorde vem do norueguês.',
  },
  sheep_nz: {
    q: 'Qual país tem mais de quatro ovelhas para cada pessoa?',
    fact: 'A Nova Zelândia tem cerca de 5 milhões de habitantes e mais de 23 milhões de ovelhas. Nos anos 1980, eram 22 ovelhas por pessoa.',
  },
  no_snakes: {
    q: 'Qual destes países não tem cobras terrestres?',
    fact: 'A Nova Zelândia não tem nenhuma cobra terrestre. A Irlanda e a Islândia também não.',
  },
  lemurs: {
    q: 'Os lêmures só vivem na natureza em um país. Qual?',
    fact: 'Todas as mais de 100 espécies de lêmure vivem em Madagascar. A maior parte da fauna da ilha não existe em nenhum outro lugar.',
  },
  komodo: {
    q: 'O dragão-de-komodo, o maior lagarto do mundo, vive em qual país?',
    fact: 'Os dragões-de-komodo vivem em algumas ilhas da Indonésia. Eles podem chegar a 3 metros de comprimento.',
  },
  tigers: {
    q: 'Qual país tem mais tigres selvagens?',
    fact: 'A Índia abriga cerca de três quartos dos tigres selvagens do mundo.',
  },
  orangutans: {
    q: 'Onde vivem os orangotangos selvagens?',
    a: ['Em Bornéu e Sumatra', 'Em Madagascar', 'Na Bacia do Congo', 'Na Amazônia'],
    fact: 'Os orangotangos só vivem nas ilhas de Bornéu e Sumatra. O nome deles significa "pessoa da floresta" em malaio.',
  },
  unicorn_scotland: {
    q: 'Qual nação tem o unicórnio como animal nacional?',
    a: ['Escócia', 'País de Gales', 'Islândia', 'Irlanda'],
    fact: 'O unicórnio é símbolo da Escócia desde o século XII. Dois deles sustentam o antigo brasão real escocês.',
  },
  nile_direction: {
    q: 'Em qual direção corre o Nilo?',
    a: ['Norte', 'Sul', 'Leste', 'Oeste'],
    fact: 'O Nilo corre para o norte, das terras altas da África Oriental até o Mar Mediterrâneo.',
  },
  himalayas_formed: {
    q: 'O Himalaia se formou quando qual massa de terra se chocou com a Ásia?',
    a: ['Índia', 'Austrália', 'Arábia', 'África'],
    fact: 'A Índia começou a empurrar a Ásia há cerca de 50 milhões de anos. Ela ainda se move, e o Himalaia continua subindo.',
  },
  fresh_water: {
    q: 'Quanto da água da Terra é doce?',
    a: ['Cerca de 3%', 'Cerca de 10%', 'Cerca de 25%', 'Cerca de 50%'],
    fact: 'Só cerca de 3% da água da Terra é doce, e a maior parte dela está congelada.',
  },
  most_forest: {
    q: 'Qual país tem mais florestas?',
    fact: 'A Rússia tem cerca de um quinto de todas as florestas do mundo, mais que o Brasil e o Canadá.',
  },
  gobi: {
    q: 'O Deserto de Gobi se estende pela China e por qual outro país?',
    fact: 'O Gobi cobre o sul da Mongólia e o norte da China. No inverno, a temperatura lá pode cair a menos 40 graus Celsius.',
  },
  tsunami_word: {
    q: 'A palavra tsunami vem de qual idioma?',
    a: ['Japonês', 'Havaiano', 'Malaio', 'Tailandês'],
    fact: 'Em japonês, tsunami quer dizer "onda do porto".',
  },
  mediterranean_meaning: {
    q: 'O que significa o nome Mediterrâneo?',
    a: ['Meio da terra', 'Água quente', 'Grande mar', 'Mar azul'],
    fact: 'Mediterrâneo vem do latim para "no meio da terra". O mar fica entre a Europa, a África e a Ásia.',
  },
  greenland_ice: {
    q: 'Quanto da Groenlândia é coberto de gelo?',
    a: ['Cerca de 80%', 'Cerca de 20%', 'Cerca de 50%', 'Toda ela'],
    fact: 'Cerca de 80% da Groenlândia fica sob o gelo. A Islândia, cujo nome quer dizer "terra do gelo", tem só cerca de 10% coberto de gelo.',
  },
  fake_sea: {
    q: 'Qual destes não é um mar de verdade?',
    a: ['Mar Roxo', 'Mar Negro', 'Mar Vermelho', 'Mar Amarelo'],
    fact: 'O Mar Negro, o Mar Vermelho, o Mar Amarelo e o Mar Branco existem. Não existe Mar Roxo.',
  },
  geyser_word: {
    q: 'A palavra gêiser vem de uma fonte termal de qual país?',
    fact: 'Geysir é uma fonte termal na Islândia. Todos os outros gêiseres do mundo levam o nome dela.',
  },
  mosquito_free: {
    q: 'Qual país não tinha nenhum mosquito até 2025?',
    fact: 'A Islândia não tinha mosquitos até que alguns foram encontrados lá em 2025. Agora, a Antártida é o único lugar sem eles.',
  },
  galapagos_penguin: {
    q: 'Qual é o único pinguim que vive ao norte do equador?',
    a: ['Pinguim-de-galápagos', 'Pinguim-imperador', 'Pinguim-rei', 'Pinguim-azul'],
    fact: 'Alguns pinguins-de-galápagos vivem logo ao norte do equador, na Ilha Isabela. Correntes oceânicas frias mantêm a água fria o bastante.',
  },
  wild_camels: {
    q: 'Qual país tem o maior rebanho de camelos selvagens do mundo?',
    fact: 'Os camelos foram levados para a Austrália no século XIX e hoje vivem soltos no interior do país. A Austrália até exporta camelos para o Oriente Médio.',
  },
  iceland_plates: {
    q: 'A Islândia fica na divisa entre quais duas placas tectônicas?',
    a: ['Norte-americana e euroasiática', 'Africana e euroasiática', 'Do Pacífico e norte-americana', 'Euroasiática e arábica'],
    fact: 'Na Islândia, dá para caminhar entre as placas norte-americana e euroasiática. Elas se afastam cerca de 2 centímetros por ano.',
  },
  everest_growth: {
    q: 'Quanto o Monte Everest cresce por ano?',
    a: ['Cerca de 4 milímetros', 'Cerca de 4 centímetros', 'Cerca de 40 centímetros', 'Ele está diminuindo'],
    fact: 'O Everest sobe cerca de 4 milímetros por ano, porque a Índia continua empurrando a Ásia.',
  },
  sahara_sand: {
    q: 'Quanto do Saara é coberto por dunas de areia?',
    a: ['Cerca de 25%', 'Cerca de 50%', 'Cerca de 75%', 'Quase todo'],
    fact: 'As dunas de areia cobrem só cerca de um quarto do Saara. A maior parte é rocha e cascalho.',
  },
  antarctica_ice_water: {
    q: 'Quanto da água doce do mundo está congelada na Antártida?',
    a: ['Cerca de 70%', 'Cerca de 10%', 'Cerca de 30%', 'Cerca de 50%'],
    fact: 'O manto de gelo da Antártida guarda cerca de 70% da água doce do mundo. Em alguns pontos, o gelo tem mais de 4 quilômetros de espessura.',
  },
  kalahari: {
    q: 'A maior parte do Deserto do Kalahari fica em qual país?',
    fact: 'O Kalahari cobre cerca de 70% de Botsuana e chega à Namíbia e à África do Sul.',
  },
  amazon_bridges: {
    q: 'Quantas pontes cruzam o leito principal do Rio Amazonas?',
    a: ['Nenhuma', 'Três', 'Doze', 'Mais de cinquenta'],
    fact: 'Nenhuma ponte cruza o leito principal do Rio Amazonas. Ele corre quase todo por floresta com poucas estradas, e as pessoas atravessam de barco.',
  },
  congo_equator: {
    q: 'Qual grande rio cruza o equador duas vezes?',
    a: ['O Congo', 'O Nilo', 'O Amazonas', 'O Níger'],
    fact: 'O Rio Congo faz um grande arco e cruza o equador duas vezes. Ele também é o rio mais profundo do mundo.',
  },
  victoria_falls: {
    q: 'As Cataratas Vitória ficam na fronteira da Zâmbia com qual país?',
    fact: 'As Cataratas Vitória ficam entre a Zâmbia e o Zimbábue. O nome local, Mosi-oa-Tunya, significa "a fumaça que troveja".',
  },
  sargasso: {
    q: 'Qual mar não tem litoral?',
    a: ['O Mar dos Sargaços', 'O Mar de Coral', 'O Mar da Arábia', 'O Mar Cáspio'],
    fact: 'O Mar dos Sargaços fica no meio do Atlântico. Seus limites são correntes oceânicas, não terra.',
  },
  okavango: {
    q: 'O Rio Okavango nunca chega ao mar. Onde ele termina?',
    a: ['Num deserto', 'No Lago Vitória', 'Numa caverna subterrânea', 'No Nilo'],
    fact: 'O Okavango se espalha num enorme delta interior em Botsuana e é absorvido pelo Kalahari.',
  },
  socotra: {
    q: 'A ilha de Socotorá, conhecida pelas árvores sangue-de-dragão, pertence a qual país?',
    fact: 'Socotorá pertence ao Iêmen. Cerca de um terço das suas plantas não cresce em nenhum outro lugar, incluindo uma árvore de seiva vermelho-escura.',
  },
  door_to_hell: {
    q: 'Uma cratera de gás que queima desde os anos 1970, chamada Porta do Inferno, fica em qual país?',
    fact: 'A cratera de gás de Darvaza, no Turcomenistão, tem cerca de 70 metros de largura. Ela queima desde 1971.',
  },

  // ─── geography ───
  istanbul_two_continents: {
    q: 'Qual cidade fica em dois continentes?',
    a: ['Istambul', 'Cairo', 'Moscou', 'Atenas'],
    fact: 'Istambul fica dos dois lados do Bósforo, com uma parte da cidade na Europa e outra na Ásia.',
  },
  australia_continent: {
    q: 'Qual país também é um continente?',
    fact: 'A Austrália é o único país que ocupa um continente inteiro.',
  },
  italy_boot: {
    q: 'Qual país tem forma de bota?',
    fact: 'A Itália tem a forma de uma bota de salto alto. A ilha da Sicília fica logo depois da ponta.',
  },
  antarctica_no_countries: {
    q: 'Qual continente não tem países?',
    a: ['Antártida', 'Austrália', 'Europa', 'América do Sul'],
    fact: 'A Antártida não tem países nem moradores permanentes. Um tratado de 1959 a reserva para a paz e a ciência.',
  },
  panama_canal: {
    q: 'O Canal do Panamá liga quais dois oceanos?',
    a: ['Atlântico e Pacífico', 'Atlântico e Índico', 'Pacífico e Índico', 'Ártico e Atlântico'],
    fact: 'O Canal do Panamá poupa os navios de uma viagem de cerca de 13.000 quilômetros contornando a América do Sul.',
  },
  australia_capital: {
    q: 'Qual é a capital da Austrália?',
    a: ['Camberra', 'Sydney', 'Melbourne', 'Perth'],
    fact: 'Camberra foi construída como nova capital porque Sydney e Melbourne não chegavam a um acordo sobre qual das duas deveria ser.',
  },
  canada_capital: {
    q: 'Qual é a capital do Canadá?',
    a: ['Ottawa', 'Toronto', 'Vancouver', 'Montreal'],
    fact: 'A rainha Vitória escolheu Ottawa como capital em 1857. Toronto é a maior cidade.',
  },
  rome_country_inside: {
    q: 'Qual cidade tem um país inteiro dentro dela?',
    a: ['Roma', 'Paris', 'Madri', 'Viena'],
    fact: 'A Cidade do Vaticano é um país que fica inteiramente dentro da cidade de Roma.',
  },
  venice_islands: {
    q: 'Qual cidade foi construída sobre mais de 100 ilhotas?',
    a: ['Veneza', 'Amsterdã', 'Lisboa', 'Dubrovnik'],
    fact: 'Veneza fica sobre 118 ilhotas ligadas por cerca de 400 pontes. Não há ruas para carros.',
  },
  haiti_island: {
    q: 'O Haiti divide uma ilha com qual país?',
    fact: 'O Haiti e a República Dominicana dividem a ilha de Hispaniola.',
  },
  niagara: {
    q: 'As Cataratas do Niágara ficam na fronteira entre quais dois países?',
    a: ['Canadá e Estados Unidos', 'Brasil e Argentina', 'Zâmbia e Zimbábue', 'Noruega e Suécia'],
    fact: 'As Cataratas do Niágara são três cachoeiras na fronteira entre o Canadá e os Estados Unidos. A maior, a Horseshoe Falls, fica quase toda no Canadá.',
  },
  machu_picchu: {
    q: 'Machu Picchu fica em qual país?',
    fact: 'Machu Picchu foi construída pelos incas no século XV, no alto dos Andes do Peru. O resto do mundo só soube dela em 1911.',
  },
  taj_mahal: {
    q: 'O Taj Mahal fica em qual país?',
    fact: 'O Taj Mahal, em Agra, na Índia, foi construído pelo imperador Shah Jahan como túmulo para a esposa. A obra levou cerca de 20 anos.',
  },
  dubai: {
    q: 'A cidade de Dubai fica em qual país?',
    fact: 'Dubai é a maior cidade dos Emirados Árabes Unidos. A capital é Abu Dhabi.',
  },
  egypt_continent: {
    q: 'Em qual continente fica a maior parte do Egito?',
    a: ['África', 'Ásia', 'Europa', 'América do Sul'],
    fact: 'O Egito fica no canto nordeste da África. Uma pequena parte dele, a Península do Sinai, fica na Ásia.',
  },
  emerald_isle: {
    q: 'Qual país é conhecido como Ilha Esmeralda?',
    fact: 'A Irlanda é chamada de Ilha Esmeralda por causa dos campos verdes, resultado do clima ameno e de muita chuva.',
  },
  uk_countries: {
    q: 'Quantos países formam o Reino Unido?',
    a: ['Quatro', 'Dois', 'Três', 'Cinco'],
    fact: 'O Reino Unido é formado por Inglaterra, Escócia, País de Gales e Irlanda do Norte.',
  },
  bali: {
    q: 'A ilha de Bali pertence a qual país?',
    fact: 'Bali é uma das mais de 17.000 ilhas da Indonésia.',
  },
  gibraltar_strait: {
    q: 'Quais dois continentes ficam a apenas 14 km de distância no Estreito de Gibraltar?',
    a: ['Europa e África', 'Europa e Ásia', 'Ásia e África', 'América do Norte e América do Sul'],
    fact: 'No Estreito de Gibraltar, a Espanha e o Marrocos ficam a 14 quilômetros um do outro. Num dia claro, dá para ver um a partir do outro.',
  },
  no_letter: {
    q: 'Nenhum país tem nome em inglês começando com qual destas letras?',
    a: ['X', 'Q', 'Y', 'O'],
    fact: 'Em inglês, nenhum país começa com X ou W. Qatar, Yemen e Oman têm cada um uma letra só para si.',
  },
  christ_redeemer: {
    q: 'A estátua do Cristo Redentor fica no alto de qual cidade?',
    a: ['Rio de Janeiro', 'Lisboa', 'Buenos Aires', 'Cidade do México'],
    fact: 'O Cristo Redentor tem 30 metros de altura e fica num morro acima do Rio de Janeiro. Foi concluído em 1931.',
  },
  turkey_capital: {
    q: 'Qual é a capital da Turquia?',
    a: ['Ancara', 'Istambul', 'Esmirna', 'Antália'],
    fact: 'Ancara virou a capital da Turquia em 1923. Istambul é bem maior, mas não é a capital.',
  },
  brazil_capital: {
    q: 'Qual é a capital do Brasil?',
    a: ['Brasília', 'Rio de Janeiro', 'São Paulo', 'Salvador'],
    fact: 'Brasília foi construída do zero na década de 1950 e virou a capital em 1960. Vista do alto, ela tem a forma de um avião.',
  },
  south_africa_capitals: {
    q: 'Quantas capitais tem a África do Sul?',
    a: ['Três', 'Uma', 'Duas', 'Quatro'],
    fact: 'A África do Sul tem três capitais: Pretória para o governo, Cidade do Cabo para o parlamento e Bloemfontein para os tribunais.',
  },
  europe_and_asia: {
    q: 'Qual destes países fica na Europa e na Ásia?',
    fact: 'A maior parte da Turquia fica na Ásia. Uma pequena parte, incluindo metade de Istambul, fica na Europa.',
  },
  egypt_asia: {
    q: 'Qual país africano também tem território na Ásia?',
    fact: 'A Península do Sinai, no Egito, fica a leste do Canal de Suez, na Ásia.',
  },
  named_after_equator: {
    q: 'Qual país tem o nome da linha que divide a Terra em dois hemisférios?',
    fact: 'Ecuador, o nome do país em espanhol, quer dizer equador. A linha passa logo ao norte da capital, Quito.',
  },
  prime_meridian: {
    q: 'O meridiano principal, zero grau de longitude, passa por qual cidade?',
    a: ['Londres', 'Paris', 'Lisboa', 'Madri'],
    fact: 'O meridiano principal passa pelo Observatório Real de Greenwich, em Londres. Os relógios do mundo todo são acertados a partir dele.',
  },
  lesotho_surrounded: {
    q: 'Qual país é totalmente cercado pela África do Sul?',
    fact: 'O Lesoto fica inteiramente dentro da África do Sul. Só outros dois países ficam dentro de um único vizinho: San Marino e a Cidade do Vaticano.',
  },
  south_america_landlocked: {
    q: 'Quantos países da América do Sul não têm litoral?',
    a: ['Dois', 'Nenhum', 'Um', 'Quatro'],
    fact: 'Bolívia e Paraguai são os únicos países sem saída para o mar nas Américas.',
  },
  bering_strait: {
    q: 'No ponto mais próximo, qual é a distância entre a Rússia e os Estados Unidos?',
    a: ['Cerca de 4 km', 'Cerca de 80 km', 'Cerca de 400 km', 'Cerca de 1.500 km'],
    fact: 'Duas ilhas no Estreito de Bering, uma russa e uma americana, ficam a menos de 4 quilômetros uma da outra. No relógio, a diferença entre elas é de 21 horas.',
  },
  suez_canal: {
    q: 'O Canal de Suez liga quais dois mares?',
    a: ['O Mediterrâneo e o Mar Vermelho', 'O Mar Negro e o Mar Cáspio', 'O Mar Vermelho e o Golfo Pérsico', 'O Atlântico e o Mediterrâneo'],
    fact: 'O Canal de Suez, no Egito, liga o Mediterrâneo ao Mar Vermelho, e assim os navios entre a Europa e a Ásia não precisam contornar a África.',
  },
  switzerland_capital: {
    q: 'Qual cidade é a sede do governo suíço?',
    a: ['Berna', 'Zurique', 'Genebra', 'Basileia'],
    fact: 'O governo suíço fica em Berna. Zurique é a maior cidade.',
  },
  nz_capital: {
    q: 'Qual é a capital da Nova Zelândia?',
    a: ['Wellington', 'Auckland', 'Christchurch', 'Queenstown'],
    fact: 'Wellington é a capital mais ao sul de todos os países do mundo.',
  },
  northernmost_capital: {
    q: 'Qual é a capital de país mais ao norte do mundo?',
    a: ['Reykjavík', 'Oslo', 'Helsinque', 'Moscou'],
    fact: 'Reykjavík, a capital da Islândia, fica a cerca de 64 graus de latitude norte. No inverno, os dias lá duram cerca de quatro horas.',
  },
  stan_meaning: {
    q: 'O que significa a terminação "-stão" em nomes como Cazaquistão?',
    a: ['Terra de', 'Povo de', 'Montanha', 'Leste'],
    fact: 'A terminação "-stão" vem do persa "-stan", que quer dizer "terra de". O Cazaquistão é a terra dos cazaques.',
  },
  netherlands_sea_level: {
    q: 'Quanto dos Países Baixos fica abaixo do nível do mar?',
    a: ['Cerca de um quarto', 'Cerca de um décimo', 'Cerca da metade', 'Cerca de três quartos'],
    fact: 'Cerca de um quarto dos Países Baixos fica abaixo do nível do mar. Diques, dunas e bombas mantêm a água do lado de fora.',
  },
  easter_island: {
    q: 'A Ilha de Páscoa e suas cabeças gigantes de pedra pertencem a qual país?',
    fact: 'A Ilha de Páscoa pertence ao Chile, que fica a cerca de 3.500 quilômetros. Ela tem quase 1.000 estátuas de pedra chamadas moais.',
  },
  galapagos: {
    q: 'As Ilhas Galápagos pertencem a qual país?',
    fact: 'As Galápagos ficam a cerca de 1.000 quilômetros da costa do Equador. Sua fauna ajudou a formar a teoria da evolução de Charles Darwin.',
  },
  greenland_denmark: {
    q: 'A Groenlândia faz parte de qual reino?',
    fact: 'A Groenlândia tem governo próprio, mas faz parte do Reino da Dinamarca. Ela tem cerca de 50 vezes o tamanho da Dinamarca.',
  },
  canary_islands: {
    q: 'As Ilhas Canárias pertencem a qual país?',
    fact: 'As Ilhas Canárias pertencem à Espanha, mas ficam perto da costa do Marrocos. O nome vem de cães, não de pássaros.',
  },
  petra: {
    q: 'Petra, uma cidade esculpida em rocha rosada, fica em qual país?',
    fact: 'Petra, na Jordânia, foi esculpida no arenito há mais de 2.000 anos. Era a capital dos comerciantes nabateus.',
  },
  chichen_itza: {
    q: 'A pirâmide maia de Chichén Itzá fica em qual país?',
    fact: 'Chichén Itzá fica na Península de Yucatán, no México. Em cada equinócio, as sombras na pirâmide principal formam a figura de uma serpente.',
  },
  transylvania: {
    q: 'A Transilvânia é uma região de qual país?',
    fact: 'A Transilvânia fica no centro da Romênia. A história de Drácula foi inspirada em Vlad, o Empalador, um príncipe do século XV.',
  },
  serengeti: {
    q: 'O Serengeti fica principalmente em qual país?',
    fact: 'Todo ano, mais de um milhão de gnus atravessam o Serengeti, na Tanzânia, em busca de pasto fresco.',
  },
  ha_long_bay: {
    q: 'A Baía de Ha Long, com seus milhares de ilhas de calcário, fica em qual país?',
    fact: 'A Baía de Ha Long, no Vietnã, tem cerca de 1.600 ilhas. O nome quer dizer "dragão que desce".',
  },
  patagonia: {
    q: 'A Patagônia é dividida entre quais dois países?',
    a: ['Argentina e Chile', 'Peru e Bolívia', 'Brasil e Uruguai', 'Colômbia e Venezuela'],
    fact: 'A Patagônia cobre o extremo sul da América do Sul, na Argentina e no Chile. Pouca gente vive lá.',
  },
  lake_titicaca: {
    q: 'O Lago Titicaca é dividido entre o Peru e qual outro país?',
    fact: 'O Lago Titicaca fica a 3.800 metros de altitude nos Andes, entre o Peru e a Bolívia. É o lago mais alto navegável por grandes embarcações.',
  },
  matterhorn: {
    q: 'O Matterhorn fica na fronteira da Suíça com qual país?',
    fact: 'O Matterhorn fica na fronteira entre a Suíça e a Itália. Dizem que seu formato inspirou o chocolate Toblerone.',
  },
  thousand_lakes: {
    q: 'Qual país é chamado de Terra dos Mil Lagos?',
    fact: 'A Finlândia tem cerca de 188.000 lagos, muito mais do que mil.',
  },
  fire_and_ice: {
    q: 'Qual país é conhecido como Terra do Fogo e do Gelo?',
    fact: 'A Islândia tem geleiras e vulcões ativos. Cerca de um décimo do país é coberto de gelo.',
  },
  casablanca: {
    q: 'A cidade de Casablanca fica em qual país?',
    fact: 'Casablanca é a maior cidade do Marrocos. A capital é Rabat.',
  },
  cliffs_of_moher: {
    q: 'Os Penhascos de Moher ficam em qual país?',
    fact: 'Os Penhascos de Moher se estendem por cerca de 14 quilômetros pela costa oeste da Irlanda e chegam a mais de 200 metros acima do Atlântico.',
  },
  drives_on_left: {
    q: 'Em qual destes países se dirige pela esquerda?',
    fact: 'Cerca de um terço das pessoas do mundo dirige pela esquerda, incluindo no Japão, na Índia, no Reino Unido e na Austrália.',
  },
  eternal_city: {
    q: 'Qual cidade é chamada de Cidade Eterna?',
    a: ['Roma', 'Atenas', 'Jerusalém', 'Cairo'],
    fact: 'Roma é chamada de Cidade Eterna desde a Antiguidade. Pela tradição, foi fundada em 753 a.C.',
  },
  brazil_no_border: {
    q: 'O Brasil faz fronteira com todos os países da América do Sul, menos quais dois?',
    a: ['Chile e Equador', 'Peru e Chile', 'Equador e Bolívia', 'Chile e Uruguai'],
    fact: 'O Brasil faz fronteira com dez dos outros doze países e territórios da América do Sul. Só o Chile e o Equador não fazem divisa com ele.',
  },
  equator_count: {
    q: 'Por quantos países passa a linha do equador?',
    a: ['13', '7', '9', '21'],
    fact: 'O equador passa pelas terras ou águas de 13 países, do Equador a Kiribati.',
  },
  equator_and_capricorn: {
    q: 'Qual é o único país cortado tanto pelo equador quanto pelo Trópico de Capricórnio?',
    fact: 'O equador corta o norte do Brasil, e o Trópico de Capricórnio passa por São Paulo, mais ao sul.',
  },
  first_new_day: {
    q: 'Qual país é o primeiro a ver cada novo dia?',
    fact: 'As Ilhas da Linha, em Kiribati, ficam 14 horas à frente do horário de Greenwich, o relógio mais adiantado do mundo.',
  },
  three_enclaves: {
    q: 'Três países ficam inteiramente dentro de outro país. Lesoto, Cidade do Vaticano e qual?',
    fact: 'San Marino é cercado por todos os lados pela Itália. A Cidade do Vaticano também.',
  },
  borneo_three: {
    q: 'Qual ilha é dividida entre três países?',
    a: ['Bornéu', 'Nova Guiné', 'Hispaniola', 'Irlanda'],
    fact: 'Bornéu é dividida entre Indonésia, Malásia e Brunei. É a terceira maior ilha do mundo.',
  },
  myanmar_capital: {
    q: 'Qual é a capital de Mianmar?',
    a: ['Naypyidaw', 'Yangon', 'Mandalay', 'Bago'],
    fact: 'Mianmar transferiu a capital de Yangon para a recém-construída Naypyidaw em 2005.',
  },
  nigeria_capital: {
    q: 'Qual é a capital da Nigéria?',
    a: ['Abuja', 'Lagos', 'Kano', 'Ibadan'],
    fact: 'Abuja substituiu Lagos como capital da Nigéria em 1991. Ela foi construída no centro do país.',
  },
  kazakhstan_capital: {
    q: 'Qual é a capital do Cazaquistão?',
    a: ['Astana', 'Almaty', 'Tashkent', 'Bishkek'],
    fact: 'Astana já mudou de nome várias vezes. Ela se chamou Nur-Sultan de 2019 a 2022.',
  },
  river_capitals: {
    q: 'Quais duas capitais ficam frente a frente, separadas por um rio?',
    a: ['Kinshasa e Brazzaville', 'Viena e Budapeste', 'Buenos Aires e Santiago', 'Helsinque e Estocolmo'],
    fact: 'Kinshasa e Brazzaville ficam em margens opostas do Rio Congo, a poucos quilômetros uma da outra.',
  },
  monrovia_president: {
    q: 'A capital de qual país leva o nome de um presidente dos Estados Unidos?',
    fact: 'Monróvia, a capital da Libéria, leva o nome de James Monroe, o quinto presidente dos Estados Unidos.',
  },
  spanish_in_africa: {
    q: 'Qual é o único país africano que tem o espanhol como língua oficial?',
    fact: 'A Guiné Equatorial foi colônia espanhola até 1968. O espanhol ainda é sua principal língua oficial.',
  },
  dutch_south_america: {
    q: 'Qual país da América do Sul tem o holandês como língua oficial?',
    fact: 'O Suriname foi colônia holandesa até 1975. É o menor país da América do Sul.',
  },
  english_central_america: {
    q: 'Qual é o único país da América Central que tem o inglês como língua oficial?',
    fact: 'Belize foi uma colônia britânica chamada Honduras Britânica até 1973. Tornou-se independente em 1981.',
  },
  zanzibar: {
    q: 'A ilha de Zanzibar faz parte de qual país?',
    fact: 'O nome Tanzânia une os dois lugares que formaram o país em 1964: Tanganica e Zanzibar.',
  },
  timbuktu: {
    q: 'A cidade de Tombuctu fica em qual país?',
    fact: 'Tombuctu, no Mali, foi um rico centro de comércio e de saber no século XIV. Suas bibliotecas ainda guardam milhares de manuscritos antigos.',
  },
  cappadocia: {
    q: 'A Capadócia, conhecida pelas torres de rocha e pelos balões de ar quente, fica em qual país?',
    fact: 'Na Capadócia, no centro da Turquia, as pessoas escavaram casas, igrejas e cidades subterrâneas inteiras na rocha macia.',
  },
  borobudur: {
    q: 'Borobudur, o maior templo budista do mundo, fica em qual país?',
    fact: 'Borobudur foi construído na ilha de Java, na Indonésia, há cerca de 1.200 anos. Ficou escondido sob cinzas vulcânicas e mata por séculos.',
  },
  iguazu: {
    q: 'As Cataratas do Iguaçu ficam na fronteira do Brasil com qual país?',
    fact: 'As Cataratas do Iguaçu são uma sequência de cerca de 275 quedas na fronteira entre o Brasil e a Argentina.',
  },
  long_white_cloud: {
    q: 'Qual país é conhecido como Terra da Longa Nuvem Branca?',
    fact: 'Aotearoa, o nome maori da Nova Zelândia, costuma ser traduzido como "terra da longa nuvem branca".',
  },
  plitvice: {
    q: 'Os Lagos de Plitvice, uma sequência de 16 lagos ligados por cachoeiras, ficam em qual país?',
    fact: 'Os Lagos de Plitvice, na Croácia, descem um vale em degraus, um após o outro. A cor da água muda com a luz.',
  },
  no_capital: {
    q: 'Qual país não tem capital oficial?',
    fact: 'Nauru é tão pequeno que nunca definiu uma capital. Os órgãos do governo ficam no distrito de Yaren.',
  },
  pacific_sunrise: {
    q: 'Em qual país dá para ver o sol nascer no Pacífico e se pôr no Atlântico?',
    fact: 'O Panamá faz uma curva em forma de S, por isso em alguns pontos o Pacífico fica a leste e o lado do Atlântico fica a oeste.',
  },
  nepal_time: {
    q: 'Qual país acerta os relógios 5 horas e 45 minutos à frente de Greenwich?',
    fact: 'O Nepal é um dos poucos lugares com um fuso de 45 minutos. Fica 15 minutos à frente da Índia.',
  },
  samoa_date_line: {
    q: 'Qual país pulou o dia 30 de dezembro de 2011 ao mudar de lado na Linha Internacional de Data?',
    fact: 'Samoa pulou de 29 para 31 de dezembro de 2011 para que sua semana de trabalho coincidisse com a da Austrália e da Nova Zelândia.',
  },
  sweden_switch: {
    q: 'Qual país trocou a mão de direção da esquerda para a direita da noite para o dia em 1967?',
    fact: 'A Suécia trocou de lado às 5 da manhã de 3 de setembro de 1967, um dia conhecido como Dagen H.',
  },
  pearl_of_africa: {
    q: 'Qual país é chamado de Pérola da África?',
    fact: 'Winston Churchill chamou Uganda de Pérola da África depois de uma visita em 1907.',
  },
  lalibela: {
    q: 'Onze igrejas escavadas para baixo na rocha maciça ficam na cidade de Lalibela. Qual país?',
    fact: 'As igrejas de Lalibela, na Etiópia, foram talhadas no chão há cerca de 800 anos. Elas ainda estão em uso.',
  },
  pink_lake: {
    q: 'O Lago Retba, um lago que fica cor-de-rosa, fica em qual país?',
    fact: 'O Lago Retba, no Senegal, fica cor-de-rosa na estação seca. A cor vem de algas que gostam de sal.',
  },

  // ─── history ───
  statue_of_liberty: {
    q: 'Qual país deu a Estátua da Liberdade aos Estados Unidos?',
    fact: 'A Estátua da Liberdade foi um presente da França. Ela cruzou o Atlântico em 350 peças e foi inaugurada em Nova York em 1886.',
  },
  constantinople: {
    q: 'Qual cidade já se chamou Constantinopla?',
    a: ['Istambul', 'Atenas', 'Cairo', 'Bagdá'],
    fact: 'Constantinopla foi a capital dos impérios Bizantino e Otomano. Desde 1930, seu nome oficial é Istambul.',
  },
  persia: {
    q: 'Qual país já se chamou Pérsia?',
    fact: 'Em 1935, a Pérsia pediu ao mundo que a chamasse de Irã. Era assim que o seu próprio povo sempre a chamou.',
  },
  pompeii: {
    q: 'Qual cidade romana foi soterrada pelo Vesúvio no ano 79?',
    a: ['Pompeia', 'Atenas', 'Cartago', 'Troia'],
    fact: 'As cinzas do Vesúvio soterraram Pompeia em um único dia. A cidade ficou escondida por quase 1.700 anos.',
  },
  machu_picchu_builders: {
    q: 'Qual povo construiu Machu Picchu?',
    a: ['Os incas', 'Os astecas', 'Os maias', 'Os romanos'],
    fact: 'Os incas construíram Machu Picchu por volta de 1450 e a abandonaram cerca de um século depois. Os espanhóis nunca a encontraram.',
  },
  named_after_columbus: {
    q: 'Qual país tem o nome de Cristóvão Colombo?',
    fact: 'A Colômbia tem o nome de Colombo, que nunca pisou lá.',
  },
  burma: {
    q: 'Qual país já se chamou Birmânia?',
    fact: 'A Birmânia passou a se chamar Mianmar em 1989. Os dois nomes vêm da mesma palavra do idioma birmanês.',
  },
  first_olympics: {
    q: 'Qual país sediou os primeiros Jogos Olímpicos modernos, em 1896?',
    fact: 'Os primeiros Jogos Olímpicos modernos foram em Atenas, em 1896, com 14 países participantes.',
  },
  rising_sun: {
    q: 'Qual país é chamado de Terra do Sol Nascente?',
    fact: 'O nome japonês do Japão, Nihon, significa "origem do sol".',
  },
  great_wall_purpose: {
    q: 'Por que a Grande Muralha da China foi construída?',
    a: ['Para barrar invasores do norte', 'Para conter enchentes', 'Para marcar uma rota comercial', 'Para segurar o deserto'],
    fact: 'A Grande Muralha foi construída ao longo de cerca de 2.000 anos para proteger contra ataques vindos do norte. Ela não pode ser vista da Lua.',
  },
  named_after_silver: {
    q: 'Qual país tem o nome inspirado na prata?',
    fact: 'Argentina vem de "argentum", a palavra latina para prata. Os primeiros exploradores achavam que a região era cheia dela.',
  },
  named_after_bolivar: {
    q: 'Qual país tem o nome do líder da independência Simón Bolívar?',
    fact: 'A Bolívia adotou o nome de Simón Bolívar em 1825. Ele ajudou a libertar seis países do domínio espanhol.',
  },
  ceylon: {
    q: 'Qual país já se chamou Ceilão?',
    fact: 'O Ceilão virou Sri Lanka em 1972. O nome antigo sobrevive no chá do Ceilão.',
  },
  siam: {
    q: 'Qual país já se chamou Sião?',
    fact: 'O Sião mudou o nome para Tailândia em 1939. O nome significa "terra dos livres".',
  },
  never_colonised_thailand: {
    q: 'Qual país do Sudeste Asiático nunca foi colonizado por uma potência europeia?',
    fact: 'A Tailândia continuou independente enquanto a Grã-Bretanha e a França tomavam as terras dos dois lados dela.',
  },
  alaska_sale: {
    q: 'Qual país vendeu o Alasca aos Estados Unidos?',
    fact: 'A Rússia vendeu o Alasca em 1867 por 7,2 milhões de dólares, cerca de dois centavos por acre.',
  },
  berlin_wall: {
    q: 'Em que ano o Muro de Berlim caiu?',
    a: ['1989', '1979', '1985', '1991'],
    fact: 'O Muro de Berlim dividiu a cidade por 28 anos. Ele foi aberto em 9 de novembro de 1989.',
  },
  czechoslovakia: {
    q: 'Em 1993, a Tchecoslováquia se dividiu na República Tcheca e em qual outro país?',
    fact: 'A Tchecoslováquia se dividiu pacificamente em República Tcheca e Eslováquia em 1º de janeiro de 1993.',
  },
  new_amsterdam: {
    q: 'Nova York já se chamou Nova Amsterdã. Qual país a fundou?',
    fact: 'Os holandeses fundaram Nova Amsterdã na década de 1620. Os ingleses a tomaram em 1664 e a rebatizaram de Nova York.',
  },
  saigon: {
    q: 'Qual cidade já se chamou Saigon?',
    a: ['Cidade de Ho Chi Minh', 'Hanói', 'Bangkok', 'Phnom Penh'],
    fact: 'Saigon foi rebatizada de Cidade de Ho Chi Minh em 1976. Muita gente lá ainda a chama de Saigon.',
  },
  vikings_america: {
    q: 'Quais europeus chegaram à América do Norte cerca de 500 anos antes de Colombo?',
    a: ['Os vikings', 'Os romanos', 'Os portugueses', 'Os gregos'],
    fact: 'Os vikings construíram um povoado na Terra Nova, no Canadá, por volta do ano 1000.',
  },
  paper_money: {
    q: 'Qual país foi o primeiro a usar papel-moeda?',
    fact: 'O papel-moeda foi usado pela primeira vez na China há mais de 1.000 anos. A Europa o adotou cerca de 600 anos depois.',
  },
  costa_rica_no_army: {
    q: 'Qual país aboliu seu exército em 1948?',
    fact: 'A Costa Rica não tem exército desde 1948. O dinheiro vai para escolas e saúde.',
  },
  australia_name: {
    q: 'O nome Austrália vem de uma palavra latina que significa o quê?',
    a: ['Do sul', 'Dourada', 'Ilha', 'Distante'],
    fact: 'Mapas antigos mostravam uma terra desconhecida do sul, a "Terra Australis", muito antes de qualquer europeu ver a Austrália.',
  },
  montenegro_meaning: {
    q: 'O nome de qual país se refere a uma montanha negra?',
    fact: 'Montenegro quer dizer monte negro. O nome vem das florestas escuras do Monte Lovćen.',
  },
  costa_rica_meaning: {
    q: 'O nome de qual país significa litoral rico?',
    fact: 'O nome Costa Rica, em espanhol, fala de uma costa rica. Os exploradores esperavam encontrar ouro ali e encontraram muito pouco.',
  },
  sierra_leone_meaning: {
    q: 'O nome de qual país se refere a montanhas de leões?',
    fact: 'Um explorador português chamou as montanhas de Serra Lyoa, montanhas dos leões, em 1462. O nome pode vir de trovões que pareciam rugidos.',
  },
  singapore_meaning: {
    q: 'O nome de qual país significa Cidade do Leão?',
    fact: 'Singapura significa Cidade do Leão em sânscrito. Nunca houve leões lá. O animal da lenda provavelmente era um tigre.',
  },
  bangladesh_split: {
    q: 'Bangladesh se tornou independente em 1971. De qual país fazia parte antes?',
    fact: 'Bangladesh era o Paquistão Oriental até 1971. Ficava separado do resto do Paquistão por 1.600 quilômetros de território indiano.',
  },
  zaire: {
    q: 'Qual país se chamou Zaire de 1971 a 1997?',
    fact: 'A RD do Congo se chamou Zaire por 26 anos. Zaire era um nome antigo do Rio Congo.',
  },
  rhodesia: {
    q: 'Qual país se chamou Rodésia até 1980?',
    fact: 'A Rodésia virou Zimbábue em 1980. O novo nome vem do Grande Zimbábue, uma cidade de pedra em ruínas.',
  },
  swaziland: {
    q: 'Qual país deixou de se chamar Suazilândia em 2018?',
    fact: 'O rei rebatizou a Suazilândia como Essuatíni em 2018, em parte porque as pessoas viviam confundindo o país com a Suíça.',
  },
  edo: {
    q: 'Qual cidade se chamava Edo até 1868?',
    a: ['Tóquio', 'Quioto', 'Osaka', 'Nara'],
    fact: 'Edo passou a se chamar Tóquio, que quer dizer "capital do leste", quando o imperador se mudou de Quioto para lá em 1868.',
  },
  not_yugoslavia: {
    q: 'Qual destes países nunca fez parte da Iugoslávia?',
    fact: 'A Iugoslávia se dividiu em sete países. A Albânia nunca foi um deles.',
  },
  soviet_republics: {
    q: 'Em quantos países a União Soviética se dividiu?',
    a: ['15', '9', '12', '21'],
    fact: 'A União Soviética acabou em 1991, e suas 15 repúblicas viraram países independentes. A Rússia é de longe o maior deles.',
  },
  panama_split: {
    q: 'O Panamá se separou de qual país em 1903?',
    fact: 'O Panamá se separou da Colômbia em 1903 com a ajuda dos Estados Unidos, que queriam construir o canal.',
  },
  eritrea_split: {
    q: 'A Eritreia se tornou independente de qual país em 1993?',
    fact: 'A Eritreia deixou a Etiópia em 1993, depois de uma guerra de 30 anos. Desde então, a Etiópia não tem litoral.',
  },
  singapore_expelled: {
    q: 'Qual país se tornou independente em 1965 ao ser expulso da Malásia?',
    fact: 'Singapura é o único país dos tempos modernos que se tornou independente contra a própria vontade.',
  },
  women_vote: {
    q: 'Qual país foi o primeiro a dar às mulheres o direito de votar, em 1893?',
    fact: 'A Nova Zelândia deu a todas as mulheres o direito de votar em 1893, o primeiro país autônomo a fazer isso.',
  },
  tenochtitlan: {
    q: 'A Cidade do México foi construída sobre qual cidade asteca?',
    a: ['Tenochtitlán', 'Cusco', 'Chichén Itzá', 'Tikal'],
    fact: 'Tenochtitlán ficava numa ilha em um lago. O lago foi drenado, e a Cidade do México ainda afunda aos poucos no seu leito macio.',
  },
  tulips: {
    q: 'As tulipas chegaram aos Países Baixos vindas de qual país?',
    fact: 'As tulipas chegaram aos Países Baixos no século XVI, vindas do Império Otomano, hoje Turquia. Em menos de um século, um único bulbo podia custar tanto quanto uma casa.',
  },
  oldest_monarchy: {
    q: 'Qual país tem a monarquia contínua mais antiga do mundo?',
    fact: 'A família imperial do Japão reina há mais de 1.500 anos e, segundo a tradição, desde 660 a.C.',
  },
  named_after_philip: {
    q: 'Qual país tem o nome de um príncipe espanhol que depois virou rei?',
    fact: 'Exploradores espanhóis deram nome às ilhas em 1543 em homenagem ao príncipe Filipe, que se tornou o rei Filipe II da Espanha em 1556.',
  },
  little_venice: {
    q: 'O nome de qual país significa Pequena Veneza?',
    fact: 'Exploradores viram casas sobre palafitas no Lago Maracaibo e chamaram a terra de Venezuela, a Pequena Veneza.',
  },
  canada_name: {
    q: 'O nome Canadá vem de uma palavra iroquesa que significa o quê?',
    a: ['Aldeia', 'Terra fria', 'Rio grande', 'Bordo'],
    fact: 'A palavra "kanata" significa aldeia. O explorador Jacques Cartier a usou como nome do país inteiro.',
  },
  great_wall_length: {
    q: 'Qual é o comprimento da Grande Muralha da China, somando todos os trechos?',
    a: ['Cerca de 21.000 km', 'Cerca de 2.000 km', 'Cerca de 6.000 km', 'Cerca de 50.000 km'],
    fact: 'Todos os trechos da Grande Muralha somam cerca de 21.000 quilômetros, mais da metade da volta da Terra.',
  },
  named_after_woman: {
    q: 'Qual país tem o nome de uma santa?',
    fact: 'Santa Lúcia tem o nome de Santa Luzia de Siracusa, que viveu há cerca de 1.700 anos.',
  },
  upper_volta: {
    q: 'Qual país se chamou Alto Volta até 1984?',
    fact: 'O Alto Volta virou Burkina Faso em 1984. O nome significa "terra das pessoas honestas".',
  },
  pakistan_acronym: {
    q: 'O nome de qual país foi criado em 1933 a partir dos nomes de suas regiões?',
    fact: 'O nome Pakistan junta letras de Punjab, Afghania, Kashmir, Sindh e Baluchistan. Ele também significa "terra dos puros".',
  },
  shortest_war: {
    q: 'A guerra mais curta da história durou cerca de 38 minutos. Qual país lutou contra Zanzibar?',
    fact: 'A guerra entre o Reino Unido e Zanzibar começou e terminou na manhã de 27 de agosto de 1896.',
  },
  named_after_prawns: {
    q: 'Qual país tem o nome inspirado em crustáceos?',
    fact: 'Marinheiros portugueses encontraram um rio cheio de camarões e o chamaram de Rio dos Camarões. Daí veio o nome do país.',
  },
  christiania: {
    q: 'Qual capital se chamava Christiania até 1925?',
    a: ['Oslo', 'Copenhague', 'Estocolmo', 'Helsinque'],
    fact: 'Oslo foi rebatizada de Christiania em 1624, em homenagem a um rei dinamarquês. Ela retomou o nome antigo em 1925.',
  },
  norway_independence: {
    q: 'Em 1905, a Noruega encerrou sua união com qual país?',
    fact: 'A Noruega ficou unida à Dinamarca por cerca de 400 anos e depois à Suécia, até 1905.',
  },

  // ─── culture ───
  brazil_language: {
    q: 'Qual é a principal língua do Brasil?',
    a: ['Português', 'Espanhol', 'Brasileiro', 'Francês'],
    fact: 'O Brasil é o único país das Américas que fala português e tem mais falantes de português do que qualquer outro país.',
  },
  lego: {
    q: 'O LEGO vem de qual país?',
    fact: 'A LEGO foi fundada na Dinamarca em 1932. O nome vem do dinamarquês "leg godt", brinque bem.',
  },
  reggae: {
    q: 'O reggae vem de qual país?',
    fact: 'O reggae surgiu na Jamaica no fim dos anos 1960. Bob Marley o levou para o mundo todo.',
  },
  haka: {
    q: 'O haka é uma dança tradicional de qual país?',
    fact: 'O haka é uma dança cerimonial do povo maori. A seleção de rúgbi da Nova Zelândia faz um antes de cada partida.',
  },
  yen: {
    q: 'Qual país usa o iene?',
    fact: 'O iene é a moeda do Japão desde 1871. A palavra significa "redondo".',
  },
  sushi: {
    q: 'O sushi vem de qual país?',
    fact: 'O sushi começou como uma forma de conservar peixe em arroz fermentado. O estilo fresco que conhecemos hoje surgiu em Tóquio na década de 1820.',
  },
  most_coffee: {
    q: 'Qual país produz mais café?',
    fact: 'O Brasil produz mais café do que qualquer outro país há mais de 150 anos, cerca de um terço da oferta mundial.',
  },
  most_native_speakers: {
    q: 'Qual idioma tem mais falantes nativos?',
    a: ['Mandarim', 'Inglês', 'Espanhol', 'Híndi'],
    fact: 'O mandarim tem mais de 900 milhões de falantes nativos. O inglês tem mais falantes quando se contam os que o falam como segunda língua.',
  },
  oktoberfest: {
    q: 'A Oktoberfest acontece em qual cidade?',
    a: ['Munique', 'Berlim', 'Viena', 'Hamburgo'],
    fact: 'A Oktoberfest acontece em Munique, na Alemanha. Apesar do nome, que lembra outubro, a maior parte da festa é em setembro.',
  },
  pizza: {
    q: 'A pizza moderna vem de qual cidade italiana?',
    a: ['Nápoles', 'Roma', 'Veneza', 'Milão'],
    fact: 'A pizza como a conhecemos hoje vem de Nápoles. A Margherita, nas cores da bandeira italiana, tem o nome de uma rainha.',
  },
  city_of_light: {
    q: 'Qual cidade é chamada de Cidade Luz?',
    a: ['Paris', 'Las Vegas', 'Tóquio', 'Viena'],
    fact: 'Paris foi uma das primeiras cidades da Europa a iluminar as ruas e um centro do saber na época do Iluminismo.',
  },
  hawaiian_pizza: {
    q: 'A pizza havaiana foi inventada em qual país?',
    fact: 'A pizza havaiana foi inventada em 1962 em Ontário, no Canadá, por Sam Panopoulos, que nasceu na Grécia.',
  },
  sauna_word: {
    q: 'A palavra sauna vem de qual idioma?',
    a: ['Finlandês', 'Sueco', 'Russo', 'Alemão'],
    fact: 'A Finlândia tem cerca de 3 milhões de saunas para 5,6 milhões de habitantes.',
  },
  most_official_language: {
    q: 'Qual idioma é língua oficial no maior número de países?',
    a: ['Inglês', 'Francês', 'Espanhol', 'Árabe'],
    fact: 'O inglês é língua oficial em mais de 55 países. O francês vem em segundo.',
  },
  switzerland_languages: {
    q: 'Quantas línguas nacionais tem a Suíça?',
    a: ['Quatro', 'Uma', 'Duas', 'Três'],
    fact: 'A Suíça tem quatro línguas nacionais: alemão, francês, italiano e romanche.',
  },
  most_spanish_speakers: {
    q: 'Qual país tem mais falantes de espanhol?',
    fact: 'O México tem cerca de 130 milhões de falantes de espanhol, mais que o dobro da Espanha.',
  },
  no_euro: {
    q: 'Qual destes países não usa o euro?',
    fact: 'A Suécia faz parte da União Europeia, mas manteve sua própria moeda, a coroa.',
  },
  land_of_smiles: {
    q: 'Qual país é chamado de Terra dos Sorrisos?',
    fact: 'A Tailândia se apresenta aos visitantes como a Terra dos Sorrisos há décadas.',
  },
  buenos_aires_meaning: {
    q: 'O nome de qual capital se refere a bons ares?',
    a: ['Buenos Aires', 'Bogotá', 'Lima', 'Santiago'],
    fact: 'Em espanhol, Buenos Aires quer dizer "bons ares" ou "ventos favoráveis". Os marinheiros deram o nome em homenagem à sua padroeira.',
  },
  windmills: {
    q: 'Qual país é famoso pelos moinhos de vento, tulipas e tamancos de madeira?',
    fact: 'Os Países Baixos já tiveram cerca de 10.000 moinhos de vento. Muitos foram construídos para bombear água de terras abaixo do nível do mar.',
  },
  aztec_chocolate: {
    q: 'Os astecas tomavam chocolate como uma bebida amarga. Eles viviam onde hoje fica qual país?',
    fact: 'Os astecas tomavam chocolate frio, amargo e temperado com pimenta. O açúcar foi acrescentado depois, na Europa.',
  },
  panama_hat: {
    q: 'Os chapéus-panamá são feitos em qual país?',
    fact: 'Os chapéus-panamá sempre foram tecidos no Equador. Eles ganharam esse nome porque eram despachados pelo Panamá.',
  },
  dollar_ecuador: {
    q: 'Qual país da América do Sul usa o dólar americano como moeda?',
    fact: 'O Equador abandonou sua própria moeda, o sucre, e adotou o dólar em 2000.',
  },
  spain_anthem: {
    q: 'O hino nacional de qual país não tem letra?',
    fact: 'O hino da Espanha, a Marcha Real, não tem letra oficial. Nos jogos, a torcida acompanha cantarolando.',
  },
  village_named_hell: {
    q: 'Um vilarejo chamado Hell, "inferno" em inglês, congela todo inverno. Em qual país ele fica?',
    fact: 'Hell é um vilarejo da Noruega com estação de trem. No inverno, a temperatura pode cair a menos 20 graus Celsius.',
  },
  ethiopian_calendar: {
    q: 'Qual país usa um calendário com 13 meses?',
    fact: 'O calendário da Etiópia tem 12 meses de 30 dias e um 13º mês curto. Ele está de sete a oito anos atrás do calendário ocidental.',
  },
  most_bicycles: {
    q: 'Qual país tem mais bicicletas do que pessoas?',
    fact: 'Os Países Baixos têm cerca de 23 milhões de bicicletas para 18 milhões de habitantes.',
  },
  greek_anthem: {
    q: 'O hino nacional de qual país tem 158 estrofes?',
    fact: 'O hino da Grécia, o Hino à Liberdade, é um poema de 158 estrofes. Normalmente, só as duas primeiras são cantadas.',
  },
  bhutan_tv: {
    q: 'Qual país não permitia televisão até 1999?',
    fact: 'O Butão foi o último país do mundo a adotar a televisão, em 1999. A internet chegou no mesmo ano.',
  },
  city_named_batman: {
    q: 'Uma cidade chamada Batman fica em qual país?',
    fact: 'Batman é uma cidade de cerca de 450.000 habitantes no sudeste da Turquia. O nome vem do Rio Batman.',
  },
  addis_ababa_meaning: {
    q: 'O nome de qual capital significa Flor Nova?',
    a: ['Adis Abeba', 'Nairóbi', 'Kampala', 'Acra'],
    fact: 'Adis Abeba, a capital da Etiópia, significa "flor nova" em amárico. A cidade foi fundada em 1886.',
  },
  kuala_lumpur_meaning: {
    q: 'O nome de qual capital significa Confluência Lamacenta?',
    a: ['Kuala Lumpur', 'Jacarta', 'Manila', 'Hanói'],
    fact: 'Kuala Lumpur, a capital da Malásia, começou como um acampamento de mineração de estanho onde dois rios lamacentos se encontram.',
  },

  // ─── second batch ───

  // ─── flags ───
  wales_dragon: {
    q: 'Qual parte do Reino Unido tem um dragão vermelho na bandeira?',
    a: ['País de Gales', 'Escócia', 'Inglaterra', 'Irlanda do Norte'],
    fact: 'O dragão vermelho representa o País de Gales há mais de 1.000 anos. Gales é a única parte do Reino Unido que não aparece na Union Jack.',
  },
  union_jack_crosses: {
    q: 'A Union Jack combina as cruzes de quantos santos padroeiros?',
    a: ['Três', 'Dois', 'Quatro', 'Cinco'],
    fact: 'A Union Jack sobrepõe as cruzes de São Jorge, da Inglaterra, de Santo André, da Escócia, e de São Patrício, da Irlanda.',
  },
  sweden_cross: {
    q: 'Qual bandeira é uma cruz amarela sobre azul?',
    fact: 'A bandeira da Suécia é uma cruz nórdica amarela sobre azul. A Ucrânia usa as mesmas duas cores em duas faixas.',
  },
  ukraine_stripes: {
    q: 'Azul em cima, amarelo embaixo. Qual bandeira?',
    fact: 'A bandeira da Ucrânia costuma ser descrita como um céu azul sobre campos dourados de trigo.',
  },
  turkey_crescent: {
    q: 'Qual bandeira é um crescente e uma estrela brancos sobre vermelho liso?',
    fact: 'A bandeira da Turquia é um crescente e uma estrela brancos sobre vermelho. A da Tunísia é parecida, mas os coloca dentro de um círculo branco.',
  },
  argentina_sun: {
    q: 'Azul-claro, branco e azul-claro, com um sol no meio. Qual bandeira?',
    fact: 'A bandeira da Argentina tem um sol dourado com rosto, o Sol de Maio, no meio da faixa branca.',
  },
  finland_cross: {
    q: 'Qual bandeira é uma cruz azul sobre branco?',
    fact: 'A bandeira da Finlândia é uma cruz azul sobre branco. Costuma-se dizer que o azul representa os lagos e o branco, a neve.',
  },
  india_wheel_colours: {
    q: 'Qual bandeira é açafrão, branca e verde, com uma roda azul no meio?',
    fact: 'A bandeira da Índia é açafrão, branca e verde. A do Níger usa cores parecidas, com um círculo laranja no lugar da roda.',
  },
  stars_and_stripes: {
    q: 'Qual apelido costuma ser dado à bandeira dos Estados Unidos?',
    a: ['Estrelas e Listras', 'Union Jack', 'Tricolor', 'Bandeira Vermelha'],
    fact: 'A bandeira dos Estados Unidos é conhecida como Stars and Stripes, ou Estrelas e Listras. Outro apelido é Old Glory.',
  },
  vietnam_star: {
    q: 'Qual bandeira é uma única estrela amarela sobre vermelho?',
    fact: 'A bandeira do Vietnã é uma estrela amarela sobre vermelho. A do Marrocos tem uma estrela verde sobre vermelho.',
  },
  most_stars: {
    q: 'Qual bandeira nacional tem mais estrelas?',
    fact: 'A bandeira dos Estados Unidos tem 50 estrelas. O Brasil vem em seguida, com 27.',
  },
  belgium_stripes: {
    q: 'Preto, amarelo e vermelho em faixas verticais. Qual bandeira?',
    fact: 'A bandeira da Bélgica é preta, amarela e vermelha, em faixas verticais. A da Alemanha é preta, vermelha e dourada, em faixas horizontais.',
  },
  poland_white_red: {
    q: 'Qual bandeira é branca em cima e vermelha embaixo?',
    fact: 'A bandeira da Polônia é branco sobre vermelho. Indonésia e Mônaco têm as mesmas duas cores, invertidas.',
  },
  nepal_moon_sun: {
    q: 'Quais são as duas figuras dentro da bandeira do Nepal?',
    a: ['Uma lua e um sol', 'Duas estrelas', 'Uma espada e um escudo', 'Uma árvore e um rio'],
    fact: 'A bandeira do Nepal mostra uma lua e um sol, um desejo de que o país dure tanto quanto os dois.',
  },
  canada_leaf_points: {
    q: 'Quantas pontas tem a folha de bordo da bandeira do Canadá?',
    a: ['11', '7', '9', '13'],
    fact: 'A folha da bandeira do Canadá é um desenho simplificado com 11 pontas. As folhas de bordo de verdade têm mais.',
  },
  australia_stars: {
    q: 'Quantas estrelas há na bandeira da Austrália?',
    a: ['Seis', 'Quatro', 'Cinco', 'Sete'],
    fact: 'A bandeira da Austrália tem seis estrelas: cinco no Cruzeiro do Sul e uma grande estrela de sete pontas abaixo da Union Jack.',
  },
  cuba_triangle: {
    q: 'Qual bandeira tem listras azuis e brancas e uma estrela branca sobre um triângulo vermelho?',
    fact: 'A bandeira de Cuba foi criada em 1849. A bandeira de Porto Rico usa o mesmo desenho com as cores trocadas.',
  },
  czech_triangle: {
    q: 'Qual bandeira tem um triângulo azul apontando para faixas branca e vermelha?',
    fact: 'A República Tcheca manteve a antiga bandeira da Tchecoslováquia depois que os dois países se separaram, em 1993.',
  },
  austria_stripes: {
    q: 'Vermelho, branco e vermelho em três faixas horizontais iguais. Qual bandeira?',
    fact: 'A bandeira da Áustria é uma das mais antigas do mundo. Diz a lenda que ela vem da túnica branca de um duque, encharcada de sangue, menos onde ficava o cinto.',
  },
  thailand_stripes: {
    q: 'Qual bandeira tem listras vermelhas, brancas e azuis, com uma faixa azul larga no meio?',
    fact: 'A bandeira da Tailândia é usada desde 1917. A da Costa Rica tem o mesmo padrão, com o azul e o vermelho trocados.',
  },
  guatemala_quetzal: {
    q: 'Qual bandeira mostra uma ave chamada quetzal?',
    fact: 'O quetzal é a ave nacional da Guatemala. A moeda do país também se chama quetzal.',
  },
  colombia_yellow: {
    q: 'Faixas amarela, azul e vermelha, a amarela com o dobro da largura, e nenhum emblema. Qual bandeira?',
    fact: 'A bandeira da Colômbia tem uma faixa amarela larga. O Equador usa as mesmas faixas e acrescenta seu brasão.',
  },
  ghana_star: {
    q: 'Qual bandeira tem uma estrela preta no meio de uma faixa dourada?',
    fact: 'A estrela preta da bandeira de Gana representa a liberdade africana. A seleção de futebol de Gana tem o apelido de Black Stars, as Estrelas Negras.',
  },
  malaysia_stripes: {
    q: 'Qual bandeira tem 14 listras vermelhas e brancas?',
    fact: 'A bandeira da Malásia tem 14 listras, para os 13 estados e o governo federal. A dos Estados Unidos tem 13.',
  },
  kosovo_map: {
    q: 'Qual bandeira mostra um mapa dourado do país sob seis estrelas brancas?',
    fact: 'A bandeira do Kosovo mostra o próprio contorno do país. As seis estrelas representam seus principais grupos étnicos.',
  },
  bosnia_triangle: {
    q: 'Qual bandeira tem um triângulo amarelo e uma fileira de estrelas brancas sobre azul?',
    fact: 'O triângulo na bandeira da Bósnia e Herzegovina segue mais ou menos o formato do país.',
  },
  dominican_bible: {
    q: 'Qual bandeira mostra uma Bíblia aberta?',
    fact: 'A bandeira da República Dominicana é a única bandeira nacional com uma Bíblia no desenho.',
  },
  honduras_stars: {
    q: 'Qual bandeira tem cinco estrelas azuis no meio de uma faixa branca?',
    fact: 'As cinco estrelas da bandeira de Honduras representam as cinco nações da antiga República Federal da América Central.',
  },
  chile_lone_star: {
    q: 'Qual bandeira tem uma faixa branca, uma faixa vermelha e uma estrela branca sobre um quadrado azul?',
    fact: 'A bandeira do Chile é chamada de La Estrella Solitaria, a Estrela Solitária.',
  },
  somalia_star: {
    q: 'Qual bandeira é uma única estrela branca sobre azul-claro?',
    fact: 'As cinco pontas da estrela na bandeira da Somália representam as cinco regiões onde vive o povo somali.',
  },
  palau_moon: {
    q: 'Qual bandeira é um círculo amarelo sobre azul-claro?',
    fact: 'O círculo amarelo da bandeira de Palau é uma lua cheia. Ele fica um pouco fora do centro, como o círculo vermelho de Bangladesh.',
  },
  armenia_stripes: {
    q: 'Faixas horizontais vermelha, azul e laranja. Qual bandeira?',
    fact: 'A bandeira da Armênia é vermelha, azul e laranja. Costuma-se dizer que o laranja representa o trabalho duro do país.',
  },
  moldova_romania: {
    q: 'A bandeira de qual país parece a da Romênia com um brasão no meio?',
    fact: 'A bandeira da Moldávia é azul, amarela e vermelha, com uma águia no meio. A de Andorra também é parecida.',
  },
  seychelles_rays: {
    q: 'Qual bandeira tem cinco faixas coloridas que se abrem em leque a partir do canto inferior esquerdo?',
    fact: 'As Seicheles adotaram a bandeira em leque em 1996. As faixas se abrem para mostrar um país que avança rumo ao futuro.',
  },
  laos_circle: {
    q: 'Qual bandeira tem um círculo branco sobre uma faixa azul entre duas listras vermelhas?',
    fact: 'O círculo branco da bandeira do Laos costuma ser visto como a lua cheia sobre o Rio Mekong.',
  },
  lithuania_stripes: {
    q: 'Faixas horizontais amarela, verde e vermelha, de cima para baixo. Qual bandeira?',
    fact: 'A bandeira da Lituânia é amarela, verde e vermelha. A Bolívia usa as mesmas cores na ordem vermelho, amarelo e verde.',
  },
  mauritius_stripes: {
    q: 'Qual bandeira tem quatro faixas horizontais iguais: vermelha, azul, amarela e verde?',
    fact: 'As quatro faixas de Maurício representam a luta pela liberdade, o Oceano Índico, a luz da independência e as terras cultivadas da ilha.',
  },
  mongolia_soyombo: {
    q: 'Qual bandeira mostra o Soyombo, um símbolo de fogo, sol e lua?',
    fact: 'O Soyombo da bandeira da Mongólia foi criado em 1686 por um monge budista. Ele também é uma letra da escrita soyombo.',
  },

  // ─── records ───
  largest_south_america: {
    q: 'Qual é o maior país da América do Sul?',
    fact: 'O Brasil ocupa quase metade da América do Sul e faz fronteira com todos os outros países do continente, menos o Chile e o Equador.',
  },
  most_people_africa: {
    q: 'Qual país da África tem mais habitantes?',
    fact: 'A Nigéria tem mais de 220 milhões de habitantes, cerca de uma em cada sete pessoas da África.',
  },
  driest_continent: {
    q: 'Qual é o continente mais seco?',
    a: ['Antártida', 'África', 'Austrália', 'Ásia'],
    fact: 'A Antártida é o continente mais seco. A Austrália é o mais seco entre os habitados.',
  },
  tallest_statue: {
    q: 'Qual país tem a estátua mais alta do mundo?',
    fact: 'A Estátua da Unidade, na Índia, tem 182 metros de altura, cerca do dobro da Estátua da Liberdade com a base.',
  },
  largest_in_asia: {
    q: 'Qual é o maior país que fica inteiramente na Ásia?',
    fact: 'A China tem cerca de 9,6 milhões de quilômetros quadrados. A Rússia é maior, mas parte dela fica na Europa.',
  },
  longest_river_europe: {
    q: 'Qual é o rio mais longo da Europa?',
    a: ['Volga', 'Danúbio', 'Reno', 'Tâmisa'],
    fact: 'O Volga tem cerca de 3.500 quilômetros, corre todo dentro da Rússia e deságua no Mar Cáspio.',
  },
  longest_river_asia: {
    q: 'Qual é o rio mais longo da Ásia?',
    a: ['Yangtzé', 'Mekong', 'Ganges', 'Indo'],
    fact: 'O Yangtzé, na China, tem cerca de 6.300 quilômetros. É o terceiro rio mais longo do mundo.',
  },
  highest_north_america: {
    q: 'Qual é a montanha mais alta da América do Norte?',
    a: ['Denali', 'Monte Whitney', 'Monte Logan', 'Pico de Orizaba'],
    fact: 'O Denali, no Alasca, tem 6.190 metros. Seu nome significa "o alto" na língua koyukon.',
  },
  largest_middle_east: {
    q: 'Qual é o maior país do Oriente Médio?',
    fact: 'A Arábia Saudita tem cerca de 2,15 milhões de quilômetros quadrados, a maior parte da Península Arábica.',
  },
  longest_river_us: {
    q: 'Qual é o rio mais longo dos Estados Unidos?',
    a: ['Missouri', 'Mississippi', 'Colorado', 'Ohio'],
    fact: 'O Missouri é um pouco mais longo que o Mississippi. Ele deságua no Mississippi logo ao norte de St. Louis.',
  },
  smallest_asia: {
    q: 'Qual é o menor país da Ásia?',
    fact: 'As Maldivas têm cerca de 300 quilômetros quadrados de terra, espalhados por mais de 1.000 ilhas de coral.',
  },
  smallest_americas: {
    q: 'Qual é o menor país das Américas?',
    fact: 'São Cristóvão e Névis tem 261 quilômetros quadrados, em duas ilhas do Caribe.',
  },
  smallest_oceania: {
    q: 'Qual é o menor país da Oceania?',
    fact: 'Nauru tem 21 quilômetros quadrados. É o terceiro menor país do mundo, depois da Cidade do Vaticano e de Mônaco.',
  },
  longest_rail_tunnel: {
    q: 'Qual país tem o túnel ferroviário mais longo do mundo?',
    fact: 'O Túnel de Base de São Gotardo, na Suíça, tem 57 quilômetros sob os Alpes. Foi inaugurado em 2016.',
  },
  largest_central_america: {
    q: 'Qual é o maior país da América Central?',
    fact: 'A Nicarágua tem cerca de 130.000 quilômetros quadrados e os dois maiores lagos da América Central.',
  },
  largest_lake_europe: {
    q: 'Qual é o maior lago da Europa?',
    a: ['Lago Ladoga', 'Lago de Genebra', 'Lago Vänern', 'Lago Balaton'],
    fact: 'O Lago Ladoga, perto de São Petersburgo, na Rússia, cobre cerca de 17.700 quilômetros quadrados.',
  },
  largest_pyramid: {
    q: 'A maior pirâmide do mundo em volume fica em qual país?',
    fact: 'A Grande Pirâmide de Cholula, no México, tem mais volume que qualquer pirâmide do Egito. Ela parece um morro com uma igreja no topo.',
  },
  highest_town: {
    q: 'A cidade mais alta do mundo, a cerca de 5.100 metros, fica em qual país?',
    fact: 'La Rinconada, no Peru, é uma cidade de mineração de ouro no alto dos Andes. Dezenas de milhares de pessoas vivem lá.',
  },

  // ─── nature ───
  bald_eagle: {
    q: 'A águia-careca é a ave nacional de qual país?',
    fact: 'A águia-careca é símbolo dos Estados Unidos desde 1782. Ela não é careca: sua cabeça é coberta de penas brancas.',
  },
  koala: {
    q: 'Os coalas só vivem na natureza em um país. Qual?',
    fact: 'Os coalas vivem no leste da Austrália e comem quase só folhas de eucalipto. Eles dormem até 20 horas por dia.',
  },
  platypus: {
    q: 'O ornitorrinco, um mamífero que põe ovos, vive em qual país?',
    fact: 'O ornitorrinco só vive no leste da Austrália. Quando o primeiro chegou à Grã-Bretanha, os cientistas acharam que era falso.',
  },
  maple_syrup: {
    q: 'Qual país produz a maior parte do xarope de bordo do mundo?',
    fact: 'O Canadá produz cerca de três quartos do xarope de bordo do mundo, a maior parte em Quebec.',
  },
  hanami: {
    q: 'O hanami, piquenique sob as cerejeiras em flor, é um costume de primavera de qual país?',
    fact: 'No Japão, a previsão da florada das cerejeiras é acompanhada de perto toda primavera, enquanto as flores avançam para o norte pelas ilhas.',
  },
  northern_lights: {
    q: 'Em qual destes países dá para ver a aurora boreal?',
    fact: 'A aurora boreal brilha quando partículas vindas do sol atingem a alta atmosfera. Ela é mais vista perto do Círculo Polar Ártico.',
  },
  mount_fuji: {
    q: 'O Monte Fuji fica em qual país?',
    fact: 'O Monte Fuji é um vulcão ativo de 3.776 metros de altura. Sua última erupção foi em 1707.',
  },
  uluru: {
    q: 'Uluru, uma rocha vermelha gigante no deserto, fica em qual país?',
    fact: 'Uluru se ergue 348 metros acima da planície, no centro da Austrália. Ele é sagrado para o povo anangu.',
  },
  grand_canyon: {
    q: 'O Grand Canyon fica em qual país?',
    fact: 'O Grand Canyon, no Arizona, foi escavado pelo Rio Colorado. Em alguns pontos, ele tem 1,8 quilômetro de profundidade.',
  },
  great_lakes: {
    q: 'Quantos Grandes Lagos existem na América do Norte?',
    a: ['Cinco', 'Três', 'Quatro', 'Sete'],
    fact: 'Os cinco Grandes Lagos são o Superior, o Michigan, o Huron, o Erie e o Ontário. Juntos, eles guardam cerca de um quinto da água doce de superfície do mundo.',
  },
  thames: {
    q: 'O Rio Tâmisa passa por qual cidade?',
    a: ['Londres', 'Paris', 'Dublin', 'Amsterdã'],
    fact: 'O Tâmisa corre cerca de 350 quilômetros pelo sul da Inglaterra e atravessa o centro de Londres.',
  },
  seine: {
    q: 'Qual rio passa por Paris?',
    a: ['Sena', 'Reno', 'Loire', 'Tâmisa'],
    fact: 'O Sena atravessa Paris a caminho do Canal da Mancha. Trinta e sete pontes o cruzam na cidade.',
  },
  rafflesia: {
    q: 'A maior flor individual do mundo, a rafflesia, cresce em qual destes países?',
    fact: 'A rafflesia pode ter um metro de diâmetro e cheira a carne podre, o que atrai as moscas que espalham seu pólen.',
  },
  baobab: {
    q: 'Madagascar é famosa pelas avenidas de qual árvore?',
    a: ['Baobá', 'Sequoia', 'Carvalho', 'Cedro'],
    fact: 'Seis das nove espécies de baobá crescem em Madagascar. Seus troncos grossos armazenam água para a estação seca.',
  },
  redwoods: {
    q: 'As árvores mais altas do mundo, as sequoias-costeiras, crescem em qual país?',
    fact: 'A árvore mais alta conhecida é uma sequoia-costeira na Califórnia, com cerca de 116 metros. Sua localização exata é mantida em segredo.',
  },
  dodo: {
    q: 'O dodô vivia em uma única ilha. De qual país ela faz parte hoje?',
    fact: 'O dodô vivia em Maurício. Ele desapareceu no fim do século XVII, menos de um século depois da chegada dos marinheiros.',
  },
  tornadoes: {
    q: 'Qual país tem mais tornados?',
    fact: 'Os Estados Unidos têm cerca de 1.200 tornados por ano, mais do que qualquer outro país.',
  },
  typhoons: {
    q: 'Furacões e tufões são o mesmo tipo de tempestade. Onde eles se chamam tufões?',
    a: ['No noroeste do Pacífico', 'No Atlântico', 'No Oceano Índico', 'No Mediterrâneo'],
    fact: 'A mesma tempestade é um furacão no Atlântico, um tufão no noroeste do Pacífico e um ciclone no Oceano Índico.',
  },
  etna: {
    q: 'O Monte Etna, um dos vulcões mais ativos do mundo, fica em qual país?',
    fact: 'O Monte Etna, na ilha da Sicília, entra em erupção com frequência. Agricultores cultivam uvas no seu solo vulcânico fértil.',
  },
  table_mountain: {
    q: 'A Montanha da Mesa, com seu topo plano, fica acima de qual cidade?',
    a: ['Cidade do Cabo', 'Rio de Janeiro', 'Sydney', 'Lisboa'],
    fact: 'A Montanha da Mesa se ergue acima da Cidade do Cabo, na África do Sul. Quando as nuvens escorrem pelo topo, os moradores dizem que é a toalha de mesa.',
  },
  ganges: {
    q: 'O Ganges, um rio sagrado do hinduísmo, corre principalmente por qual país?',
    fact: 'O Ganges corre cerca de 2.500 quilômetros pelo norte da Índia e entra em Bangladesh, onde encontra o mar.',
  },
  yellowstone: {
    q: 'O primeiro parque nacional do mundo, Yellowstone, fica em qual país?',
    fact: 'Yellowstone virou parque nacional em 1872. Ele tem cerca de metade de todos os gêiseres da Terra.',
  },
  ireland_snakes: {
    q: 'Qual destes países não tem cobras nativas?',
    fact: 'A lenda diz que São Patrício expulsou as cobras da Irlanda. Na verdade, nenhuma chegou lá depois da última Era Glacial.',
  },
  lake_michigan: {
    q: 'Qual dos Grandes Lagos fica inteiramente nos Estados Unidos?',
    a: ['Lago Michigan', 'Lago Superior', 'Lago Erie', 'Lago Ontário'],
    fact: 'O Lago Michigan é o único dos Grandes Lagos totalmente dentro dos Estados Unidos. Os outros quatro são divididos com o Canadá.',
  },
  botswana_elephants: {
    q: 'Qual país tem mais elefantes selvagens?',
    fact: 'Botsuana tem cerca de 130.000 elefantes, aproximadamente um terço de todos os elefantes da África.',
  },
  three_deserts: {
    q: 'O Atacama, o Gobi e o Kalahari são exemplos de quê?',
    a: ['Um deserto', 'Uma floresta tropical', 'Um pântano', 'Uma tundra'],
    fact: 'Os três são desertos: o Atacama no Chile, o Gobi na Mongólia e na China, e o Kalahari no sul da África.',
  },

  // ─── geography ───
  hawaii: {
    q: 'O Havaí faz parte de qual país?',
    fact: 'O Havaí se tornou o 50º estado dos Estados Unidos em 1959. É o único estado formado só por ilhas.',
  },
  tasmania: {
    q: 'A Tasmânia é um estado insular de qual país?',
    fact: 'A Tasmânia fica cerca de 240 quilômetros ao sul da parte continental da Austrália. Lá vive o diabo-da-tasmânia.',
  },
  sicily: {
    q: 'A ilha da Sicília pertence a qual país?',
    fact: 'A Sicília é a maior ilha do Mediterrâneo. Ela fica logo depois da ponta da bota italiana.',
  },
  nz_main_islands: {
    q: 'Como se chamam as duas ilhas principais da Nova Zelândia?',
    a: ['Ilha Norte e Ilha Sul', 'Ilha Leste e Ilha Oeste', 'Ilha de Cima e Ilha de Baixo', 'Ilha Grande e Ilha Pequena'],
    fact: 'As duas ilhas principais da Nova Zelândia se chamam simplesmente Ilha Norte e Ilha Sul.',
  },
  seven_continents: {
    q: 'Quantos continentes existem na contagem mais comum?',
    a: ['Sete', 'Cinco', 'Seis', 'Oito'],
    fact: 'A contagem mais comum é de sete continentes. Alguns países ensinam seis ou cinco, juntando alguns deles.',
  },
  five_oceans: {
    q: 'Quantos oceanos existem?',
    a: ['Cinco', 'Três', 'Quatro', 'Sete'],
    fact: 'Existem cinco oceanos: Pacífico, Atlântico, Índico, Austral e Ártico.',
  },
  equator_crosses: {
    q: 'Qual destes continentes o equador atravessa?',
    a: ['África', 'Europa', 'América do Norte', 'Austrália'],
    fact: 'O equador atravessa a América do Sul, a África e as ilhas da Ásia. Ele não toca a Europa, a América do Norte nem a Austrália.',
  },
  big_apple: {
    q: 'Qual cidade tem o apelido de Big Apple, a Grande Maçã?',
    a: ['Nova York', 'Chicago', 'Los Angeles', 'Boston'],
    fact: 'Nova York é chamada de Big Apple desde os anos 1920. O nome se espalhou a partir de jornalistas de corridas de cavalos.',
  },
  big_ben: {
    q: 'O Big Ben fica em qual cidade?',
    a: ['Londres', 'Paris', 'Berlim', 'Dublin'],
    fact: 'Big Ben é o nome do grande sino. A torre que o abriga é a Torre Elizabeth, em Londres.',
  },
  colosseum: {
    q: 'O Coliseu fica em qual cidade?',
    a: ['Roma', 'Atenas', 'Istambul', 'Nápoles'],
    fact: 'O Coliseu de Roma foi inaugurado no ano 80 e cabia cerca de 50.000 pessoas.',
  },
  acropolis: {
    q: 'A Acrópole fica em qual país?',
    fact: 'A Acrópole fica num morro rochoso acima de Atenas. O Partenon, no alto, foi concluído em 432 a.C.',
  },
  stonehenge: {
    q: 'Stonehenge fica em qual país?',
    fact: 'Stonehenge, na Inglaterra, foi construído há cerca de 5.000 anos. Algumas de suas pedras vieram do País de Gales, a cerca de 250 quilômetros.',
  },
  sydney_opera: {
    q: 'A Ópera de Sydney fica em qual país?',
    fact: 'A Ópera de Sydney foi inaugurada em 1973. Ela foi projetada por um arquiteto dinamarquês, Jørn Utzon.',
  },
  golden_gate: {
    q: 'A ponte Golden Gate fica em qual cidade?',
    a: ['São Francisco', 'Nova York', 'Los Angeles', 'Seattle'],
    fact: 'A ponte Golden Gate foi inaugurada em 1937. Sua cor se chama International Orange, laranja internacional.',
  },
  kremlin: {
    q: 'O Kremlin fica em qual cidade?',
    a: ['Moscou', 'São Petersburgo', 'Kiev', 'Minsk'],
    fact: 'Kremlin quer dizer fortaleza. O Kremlin de Moscou é o mais conhecido dos muitos kremlins das cidades russas.',
  },
  forbidden_city: {
    q: 'A Cidade Proibida fica em qual cidade?',
    a: ['Pequim', 'Xangai', 'Tóquio', 'Seul'],
    fact: 'A Cidade Proibida, em Pequim, foi a casa dos imperadores chineses por cerca de 500 anos. Ela tem mais de 8.000 cômodos.',
  },
  scotland_capital: {
    q: 'Qual é a capital da Escócia?',
    a: ['Edimburgo', 'Glasgow', 'Aberdeen', 'Inverness'],
    fact: 'Edimburgo é a capital da Escócia. Glasgow é sua maior cidade.',
  },
  japan_main_islands: {
    q: 'O Japão é formado principalmente por quantas ilhas principais?',
    a: ['Quatro', 'Duas', 'Três', 'Seis'],
    fact: 'As quatro ilhas principais do Japão são Honshu, Hokkaido, Kyushu e Shikoku. Há também cerca de 14.000 ilhas menores.',
  },
  corsica: {
    q: 'A ilha da Córsega pertence a qual país?',
    fact: 'A Córsega pertence à França. Napoleão Bonaparte nasceu lá em 1769.',
  },
  crete: {
    q: 'A ilha de Creta pertence a qual país?',
    fact: 'Creta é a maior ilha grega. Os minoicos construíram palácios lá há cerca de 4.000 anos.',
  },
  the_hague: {
    q: 'Amsterdã é a capital dos Países Baixos, mas onde fica o governo?',
    a: ['Haia', 'Roterdã', 'Utrecht', 'Bruxelas'],
    fact: 'O parlamento e o governo holandeses ficam em Haia. Lá também fica a Corte Internacional de Justiça, o principal tribunal das Nações Unidas.',
  },
  windy_city: {
    q: 'Qual cidade tem o apelido de Cidade dos Ventos?',
    a: ['Chicago', 'Seattle', 'Boston', 'Denver'],
    fact: 'O apelido de Chicago pode vir dos ventos do lago ou dos seus políticos que falavam demais. Ninguém sabe ao certo.',
  },
  eiffel_year: {
    q: 'A Torre Eiffel foi construída para uma exposição mundial em qual ano?',
    a: ['1889', '1789', '1900', '1925'],
    fact: 'A Torre Eiffel foi construída para a Exposição Universal de 1889, em Paris. Ela deveria ficar de pé só por 20 anos.',
  },
  sagrada_familia: {
    q: 'A Sagrada Família, uma igreja ainda em obras depois de mais de 140 anos, fica em qual cidade?',
    a: ['Barcelona', 'Madri', 'Lisboa', 'Sevilha'],
    fact: 'As obras da Sagrada Família, em Barcelona, começaram em 1882. Seu arquiteto, Antoni Gaudí, dedicou mais de 40 anos a ela.',
  },
  angkor_wat: {
    q: 'Angkor Wat fica em qual país?',
    fact: 'Angkor Wat, no Camboja, foi construído no século XII. É o maior monumento religioso do mundo.',
  },
  sphinx: {
    q: 'A Grande Esfinge fica ao lado das pirâmides de qual cidade?',
    a: ['Gizé', 'Luxor', 'Alexandria', 'Assuã'],
    fact: 'A Grande Esfinge de Gizé tem cerca de 4.500 anos. Ela tem corpo de leão e cabeça de homem.',
  },
  neuschwanstein: {
    q: 'Neuschwanstein, o castelo que inspirou a Disney, fica em qual país?',
    fact: 'Neuschwanstein foi construído no século XIX para o rei Luís II da Baviera, no sul da Alemanha.',
  },
  petronas: {
    q: 'As Torres Gêmeas Petronas ficam em qual cidade?',
    a: ['Kuala Lumpur', 'Singapura', 'Bangkok', 'Jacarta'],
    fact: 'As Torres Petronas, em Kuala Lumpur, foram os prédios mais altos do mundo de 1998 a 2004.',
  },
  hagia_sophia: {
    q: 'A Santa Sofia fica em qual cidade?',
    a: ['Istambul', 'Atenas', 'Roma', 'Cairo'],
    fact: 'A Santa Sofia, em Istambul, foi concluída em 537. Ela já foi catedral, mesquita e museu.',
  },
  bolivia_two_capitals: {
    q: 'Sucre é a capital oficial da Bolívia. Qual cidade é a sede do governo?',
    a: ['La Paz', 'Santa Cruz', 'Cochabamba', 'Potosí'],
    fact: 'A Bolívia divide a capital: Sucre abriga o tribunal mais alto, e La Paz, o presidente e o parlamento.',
  },
  alhambra: {
    q: 'O palácio de Alhambra fica em qual país?',
    fact: 'A Alhambra, em Granada, na Espanha, foi construída por governantes muçulmanos nos séculos XIII e XIV.',
  },

  // ─── history ───
  first_in_space: {
    q: 'Qual país mandou a primeira pessoa ao espaço?',
    a: ['A União Soviética', 'Os Estados Unidos', 'A China', 'A França'],
    fact: 'Yuri Gagarin, da União Soviética, deu a volta na Terra em 12 de abril de 1961. O voo durou 108 minutos.',
  },
  moon_landing: {
    q: 'Em que ano as pessoas pisaram na Lua pela primeira vez?',
    a: ['1969', '1959', '1972', '1965'],
    fact: 'Neil Armstrong e Buzz Aldrin pousaram na Lua em 20 de julho de 1969.',
  },
  columbus_year: {
    q: 'Em que ano Colombo chegou pela primeira vez às Américas?',
    a: ['1492', '1592', '1392', '1500'],
    fact: 'Colombo desembarcou nas Bahamas em outubro de 1492. Ele achava que tinha chegado à Ásia.',
  },
  us_independence: {
    q: 'Em que ano os Estados Unidos declararam independência?',
    a: ['1776', '1789', '1812', '1676'],
    fact: 'A Declaração de Independência foi adotada em 4 de julho de 1776, data hoje comemorada como o Dia da Independência.',
  },
  vikings_home: {
    q: 'Os vikings vieram de qual parte da Europa?',
    a: ['A Escandinávia', 'Os Bálcãs', 'A Península Ibérica', 'Os Alpes'],
    fact: 'Os vikings vieram do que hoje são a Dinamarca, a Noruega e a Suécia. Eles navegaram até o Canadá e Bagdá.',
  },
  un_headquarters: {
    q: 'A sede das Nações Unidas fica em qual cidade?',
    a: ['Nova York', 'Genebra', 'Paris', 'Bruxelas'],
    fact: 'A sede das Nações Unidas, em Nova York, foi inaugurada em 1952. O terreno tem um status especial: a polícia local não pode entrar sem permissão.',
  },
  gold_coast: {
    q: 'Qual país já se chamou Costa do Ouro?',
    fact: 'A Costa do Ouro virou Gana em 1957, uma das primeiras colônias africanas a conquistar a independência.',
  },
  german_reunification: {
    q: 'Em que ano a Alemanha Oriental e a Ocidental voltaram a se unir?',
    a: ['1990', '1989', '1991', '1985'],
    fact: 'A Alemanha se reunificou em 3 de outubro de 1990, menos de um ano depois da abertura do Muro de Berlim.',
  },
  titanic_built: {
    q: 'O Titanic foi construído em qual cidade?',
    a: ['Belfast', 'Liverpool', 'Southampton', 'Glasgow'],
    fact: 'O Titanic foi construído em Belfast e partiu de Southampton em abril de 1912.',
  },
  great_pyramid_age: {
    q: 'Quantos anos tem a Grande Pirâmide de Gizé?',
    a: ['Cerca de 4.500 anos', 'Cerca de 2.000 anos', 'Cerca de 1.000 anos', 'Cerca de 10.000 anos'],
    fact: 'A Grande Pirâmide foi construída há cerca de 4.500 anos. Ela foi a construção mais alta do mundo por quase 4.000 anos.',
  },
  ancient_wonder: {
    q: 'Qual das Sete Maravilhas do Mundo Antigo ainda está de pé?',
    a: ['A Grande Pirâmide de Gizé', 'O Colosso de Rodes', 'O Farol de Alexandria', 'Os Jardins Suspensos da Babilônia'],
    fact: 'A Grande Pirâmide de Gizé é a mais antiga das Sete Maravilhas e a única ainda de pé.',
  },
  euro_cash: {
    q: 'Em que ano as moedas e cédulas de euro entraram em circulação?',
    a: ['2002', '1999', '1995', '2008'],
    fact: 'As moedas e cédulas de euro chegaram em 1º de janeiro de 2002. O euro já existia para os bancos desde 1999.',
  },
  marco_polo: {
    q: 'O viajante Marco Polo era de qual cidade?',
    a: ['Veneza', 'Roma', 'Gênova', 'Florença'],
    fact: 'Marco Polo saiu de Veneza em 1271 e passou cerca de 17 anos na China.',
  },
  india_independence: {
    q: 'Em que ano a Índia se tornou independente?',
    a: ['1947', '1857', '1950', '1919'],
    fact: 'A Índia se tornou independente da Grã-Bretanha em 15 de agosto de 1947.',
  },
  holland_name: {
    q: 'Qual país costuma ser chamado de Holanda, embora a Holanda seja só uma parte dele?',
    fact: 'A Holanda corresponde a duas das doze províncias dos Países Baixos. O governo pede que se use o nome completo.',
  },
  formosa: {
    q: 'Qual ilha já se chamou Formosa?',
    a: ['Taiwan', 'Sri Lanka', 'Madagascar', 'Bornéu'],
    fact: 'O nome vem do português Ilha Formosa, ilha bonita. Ele foi usado na Europa durante séculos.',
  },
  abyssinia: {
    q: 'Qual país já foi conhecido na Europa como Abissínia?',
    fact: 'A Etiópia foi chamada de Abissínia na Europa durante séculos. É um dos países mais antigos do mundo.',
  },
  first_woman_pm: {
    q: 'Qual país teve a primeira mulher primeira-ministra do mundo?',
    fact: 'Sirimavo Bandaranaike se tornou primeira-ministra do Sri Lanka, então Ceilão, em 1960.',
  },
  magellan: {
    q: 'A primeira viagem de volta ao mundo, liderada por Magalhães, navegava a serviço de qual país?',
    fact: 'Fernão de Magalhães era português, mas navegava a serviço da Espanha. Ele morreu no caminho, e só um dos cinco navios voltou para casa, em 1522.',
  },
  dahomey: {
    q: 'Qual país já se chamou Daomé?',
    fact: 'Daomé foi um reino da África Ocidental conhecido por seu exército de mulheres guerreiras. O país adotou o nome Benim em 1975.',
  },
  rio_capital: {
    q: 'Qual país europeu foi governado a partir do Rio de Janeiro por 13 anos?',
    fact: 'A família real portuguesa fugiu para o Brasil em 1808. O Rio de Janeiro foi a capital do império português até 1821.',
  },

  // ─── culture ───
  kimchi: {
    q: 'O kimchi, repolho fermentado e apimentado, vem de qual país?',
    fact: 'Na Coreia, o kimchi acompanha quase todas as refeições. Muitas famílias têm uma geladeira só para ele.',
  },
  paella: {
    q: 'A paella vem de qual país?',
    fact: 'A paella vem de Valência, na Espanha. O nome vem da panela larga e rasa em que ela é feita.',
  },
  world_cup_most: {
    q: 'Qual país ganhou a Copa do Mundo de futebol masculino cinco vezes entre 1958 e 2002?',
    fact: 'O Brasil ganhou a Copa do Mundo em 1958, 1962, 1970, 1994 e 2002.',
  },
  sumo: {
    q: 'O sumô é o esporte nacional de qual país?',
    fact: 'O sumô faz parte da vida japonesa há mais de 1.000 anos. Muitos campeões recentes vieram da Mongólia.',
  },
  yoga: {
    q: 'A ioga surgiu em qual país?',
    fact: 'A ioga surgiu na Índia há mais de 2.000 anos. A palavra vem do sânscrito para "unir".',
  },
  flamenco: {
    q: 'O flamenco, música e dança, vem de qual país?',
    fact: 'O flamenco vem da Andaluzia, no sul da Espanha. Ele mistura tradições ciganas, mouras e espanholas.',
  },
  samba: {
    q: 'O samba é a música do carnaval de qual país?',
    fact: 'As escolas de samba passam o ano inteiro se preparando para o desfile de carnaval do Rio de Janeiro.',
  },
  kpop: {
    q: 'O K-pop vem de qual país?',
    fact: 'K-pop é a abreviação de pop coreano. Os grupos treinam por anos antes de lançar a primeira música.',
  },
  pound_sterling: {
    q: 'Qual moeda o Reino Unido usa?',
    a: ['A libra', 'O euro', 'O dólar', 'O franco'],
    fact: 'A libra esterlina é a moeda mais antiga ainda em uso, com mais de 1.200 anos.',
  },
  rupee: {
    q: 'Qual moeda a Índia usa?',
    a: ['A rupia', 'O yuan', 'O baht', 'O ringgit'],
    fact: 'As cédulas indianas mostram o valor em 17 idiomas.',
  },
  yuan: {
    q: 'Qual moeda a China usa?',
    a: ['O yuan', 'O iene', 'O won', 'A rupia'],
    fact: 'A moeda da China é o renminbi, que quer dizer dinheiro do povo. Sua unidade principal é o yuan.',
  },
  peso_mexico: {
    q: 'Qual moeda o México usa?',
    a: ['O peso', 'O real', 'O dólar', 'O sol'],
    fact: 'O México usa o peso. O símbolo $ era usado para o peso antes do dólar americano.',
  },
  konnichiwa: {
    q: '"Konnichiwa" quer dizer olá em qual idioma?',
    a: ['Japonês', 'Chinês', 'Coreano', 'Tailandês'],
    fact: 'Konnichiwa é um cumprimento usado durante o dia em japonês. De manhã, as pessoas dizem ohayō.',
  },
  namaste: {
    q: '"Namaste" é um cumprimento em qual destes idiomas?',
    a: ['Híndi', 'Tailandês', 'Persa', 'Turco'],
    fact: 'Namaste é dito com as palmas das mãos unidas. Significa "eu me curvo a você".',
  },
  ciao: {
    q: '"Ciao" quer dizer olá e tchau em qual idioma?',
    a: ['Italiano', 'Espanhol', 'Português', 'Francês'],
    fact: 'Ciao vem de uma antiga expressão veneziana que significa "seu servo".',
  },
  poutine: {
    q: 'A poutine, batata frita com pedaços de queijo fresco e molho, vem de qual país?',
    fact: 'A poutine foi servida pela primeira vez em Quebec, no Canadá, na década de 1950.',
  },
  haggis: {
    q: 'O haggis é o prato nacional de qual nação?',
    a: ['Escócia', 'Irlanda', 'País de Gales', 'Inglaterra'],
    fact: 'Na Escócia, o haggis é comido todo 25 de janeiro, na Noite de Burns, depois que um poema é lido para ele.',
  },
  pho: {
    q: 'O pho, uma sopa de macarrão, vem de qual país?',
    fact: 'O pho surgiu no norte do Vietnã no começo do século XX. Ele é muito comido no café da manhã.',
  },
  tea_per_person: {
    q: 'As pessoas de qual país bebem mais chá por pessoa?',
    fact: 'Na Turquia, cada pessoa bebe cerca de 3 quilos de chá por ano, servido em copinhos em forma de tulipa.',
  },
  coffee_per_person: {
    q: 'As pessoas de qual país bebem mais café por pessoa?',
    fact: 'Cada finlandês consome cerca de 12 quilos de café por ano. A maioria dos locais de trabalho inclui duas pausas para o café no expediente.',
  },
  bollywood: {
    q: 'Os filmes de Bollywood são feitos principalmente em qual cidade?',
    a: ['Mumbai', 'Délhi', 'Calcutá', 'Chennai'],
    fact: 'O nome Bollywood mistura Bombaim, o antigo nome de Mumbai, com Hollywood.',
  },
  nollywood: {
    q: 'Nollywood é a indústria de cinema de qual país?',
    fact: 'Nollywood, na Nigéria, faz mais filmes por ano do que Hollywood, muitas vezes com orçamentos bem pequenos.',
  },
  rouble: {
    q: 'Qual moeda a Rússia usa?',
    a: ['O rublo', 'O złoty', 'A coroa', 'O lev'],
    fact: 'O rublo é uma das moedas mais antigas da Europa, usada desde o século XIV.',
  },
  swiss_franc: {
    q: 'Qual moeda a Suíça usa?',
    a: ['O franco', 'O euro', 'A coroa', 'O marco'],
    fact: 'A Suíça usa o franco suíço. O país não faz parte da União Europeia e nunca adotou o euro.',
  },
  rand: {
    q: 'Qual moeda a África do Sul usa?',
    a: ['O rand', 'O xelim', 'O naira', 'O dinar'],
    fact: 'O rand tem o nome de Witwatersrand, a serra perto de Joanesburgo onde se achou ouro em 1886.',
  },
  real_brazil: {
    q: 'Qual moeda o Brasil usa?',
    a: ['O real', 'O peso', 'O escudo', 'O sol'],
    fact: 'O Brasil usa o real desde 1994. As cédulas mostram animais como a onça-pintada e o mico-leão-dourado.',
  },
  won: {
    q: 'Qual moeda a Coreia do Sul usa?',
    a: ['O won', 'O iene', 'O yuan', 'O baht'],
    fact: 'Won, iene e yuan vêm da mesma palavra chinesa, que quer dizer redondo.',
  },
  baht: {
    q: 'Qual moeda a Tailândia usa?',
    a: ['O baht', 'A rupia', 'O dong', 'O peso'],
    fact: 'O baht era originalmente uma unidade de peso para a prata. Toda cédula tailandesa mostra o rei.',
  },
  lira: {
    q: 'Qual moeda a Turquia usa?',
    a: ['A lira', 'O dinar', 'O rial', 'O euro'],
    fact: 'Em 2005, a Turquia cortou seis zeros da sua moeda. Uma lira nova substituiu 1.000.000 de liras antigas.',
  },
  shekel: {
    q: 'Qual moeda Israel usa?',
    a: ['O shekel', 'O dinar', 'A libra', 'A lira'],
    fact: 'O shekel era uma unidade de peso na Antiguidade, citada na Bíblia.',
  },
  jambo: {
    q: '"Jambo" quer dizer olá em qual idioma?',
    a: ['Suaíli', 'Zulu', 'Amárico', 'Iorubá'],
    fact: 'O suaíli é falado por dezenas de milhões de pessoas na África Oriental, do Quênia e da Tanzânia até Uganda.',
  },
  aloha: {
    q: '"Aloha" quer dizer olá e tchau em qual idioma?',
    a: ['Havaiano', 'Maori', 'Samoano', 'Taitiano'],
    fact: 'Aloha também quer dizer amor e bondade. O havaiano tem só 13 letras.',
  },
  kia_ora: {
    q: '"Kia ora" é um cumprimento em qual idioma?',
    a: ['Maori', 'Havaiano', 'Fijiano', 'Tonganês'],
    fact: 'Kia ora quer dizer "fique bem" em maori. É usado em toda a Nova Zelândia, tanto em inglês quanto em maori.',
  },
  sawasdee: {
    q: '"Sawasdee" quer dizer olá em qual idioma?',
    a: ['Tailandês', 'Vietnamita', 'Khmer', 'Malaio'],
    fact: 'Em tailandês, por educação, os homens acrescentam "khrap" e as mulheres, "kha" no fim de sawasdee.',
  },
  portuguese_africa: {
    q: 'Em qual destes países africanos o português é a língua oficial?',
    fact: 'O português é oficial em Angola, Moçambique, Guiné-Bissau, Cabo Verde e São Tomé e Príncipe, e desde 2010 também na Guiné Equatorial.',
  },
  french_americas: {
    q: 'Em qual destes países o francês é língua oficial?',
    fact: 'O Haiti tem duas línguas oficiais, o francês e o crioulo haitiano. A maioria das pessoas fala crioulo em casa.',
  },
  zloty: {
    q: 'Qual moeda a Polônia usa?',
    a: ['O złoty', 'O florim', 'A coroa', 'O euro'],
    fact: 'Złoty quer dizer dourado em polonês. A Polônia faz parte da União Europeia, mas manteve sua própria moeda.',
  },
  dong: {
    q: 'Qual moeda o Vietnã usa?',
    a: ['O dong', 'O kip', 'O riel', 'O baht'],
    fact: 'O Vietnã usa o dong. Os preços muitas vezes chegam às centenas de milhares, então um café pode custar 50.000 dong.',
  },
  india_languages: {
    q: 'Quantos idiomas estão listados oficialmente na Constituição da Índia?',
    a: ['22', '2', '10', '40'],
    fact: 'A Constituição da Índia lista 22 idiomas. O governo nacional usa o híndi e o inglês.',
  },
  // ─── fun (third batch) ───
  nepal_flag_geometry: {
    q: 'A Constituição de qual país explica, passo a passo, a geometria para desenhar sua bandeira?',
    fact: 'A Constituição do Nepal explica, passo a passo e com medidas exatas, como desenhar sua bandeira de duas flâmulas.',
  },
  brazil_flag_sky: {
    q: 'As estrelas da bandeira do Brasil mostram o céu de qual cidade no dia em que o país virou república?',
    a: ['Rio de Janeiro', 'São Paulo', 'Brasília', 'Salvador'],
    fact: 'As estrelas da bandeira do Brasil mostram o céu do Rio de Janeiro na manhã de 15 de novembro de 1889, dia em que o Brasil virou república.',
  },
  philippines_sun_rays: {
    q: 'O que representam os oito raios do sol na bandeira das Filipinas?',
    a: ['Oito províncias que se rebelaram contra a Espanha', 'Oito ilhas principais', 'Oito líderes fundadores', 'Oito idiomas oficiais'],
    fact: 'Cada raio do sol representa uma das oito províncias que primeiro se rebelaram contra o domínio espanhol, em 1896.',
  },
  us_flag_versions: {
    q: 'Quantas versões oficiais a bandeira dos Estados Unidos já teve?',
    a: ['27', '13', '50', '5'],
    fact: 'A bandeira dos Estados Unidos já teve 27 versões oficiais, ganhando estrelas à medida que novos estados entravam. A bandeira de 50 estrelas é usada desde 1960.',
  },
  saudi_half_mast: {
    q: 'Qual destas bandeiras nunca é hasteada a meio mastro?',
    fact: 'A bandeira da Arábia Saudita traz a declaração de fé islâmica, por isso nunca é baixada a meio mastro, nem em sinal de luto.',
  },
  union_jack_upside_down: {
    q: 'Qual destas bandeiras pode ser hasteada de cabeça para baixo por engano?',
    fact: 'As listras diagonais vermelhas da Union Jack ficam fora do centro, então ela tem um lado certo para cima. Muitas vezes é hasteada de cabeça para baixo sem ninguém perceber.',
  },
  mauritania_red_stripes: {
    q: 'Qual país acrescentou duas listras vermelhas à sua bandeira verde com crescente e estrela em 2017?',
    fact: 'Em 2017, a Mauritânia acrescentou uma listra vermelha em cima e outra embaixo na bandeira, pelo sangue dos que lutaram pela independência.',
  },
  bolivia_wiphala: {
    q: 'Qual país tem uma segunda bandeira oficial, um mosaico de quadrados em sete cores?',
    fact: 'Desde 2009, a Constituição da Bolívia reconhece a Wiphala, um quadriculado de sete cores dos Andes, como símbolo do Estado ao lado da bandeira vermelha, amarela e verde.',
  },
  swiss_ships_flag: {
    q: 'Os navios suíços no mar usam a bandeira da Suíça em qual formato?',
    a: ['Um retângulo', 'Um quadrado', 'Um triângulo', 'Um círculo'],
    fact: 'A bandeira da Suíça é quadrada em terra, mas os navios suíços usam uma versão retangular, para combinar com as outras bandeiras no mar.',
  },
  bahrain_points: {
    q: 'O que representam as cinco pontas brancas na bandeira do Bahrein?',
    a: ['Os cinco pilares do islã', 'Cinco ilhas', 'Cinco famílias governantes', 'Cinco tribos antigas'],
    fact: 'Desde 2002, a bandeira do Bahrein tem cinco pontas brancas ao longo da borda vermelha, uma para cada um dos cinco pilares do islã.',
  },
  malta_george_cross: {
    q: 'Qual bandeira mostra uma medalha dada ao país inteiro por bravura na Segunda Guerra Mundial?',
    fact: 'O rei Jorge VI deu a Cruz de Jorge à ilha de Malta inteira em 1942, por resistir a um cerco. Ela fica no canto da bandeira de Malta.',
  },
  mongolia_horses: {
    q: 'Qual destes países tem mais cavalos do que pessoas?',
    fact: 'A Mongólia tem cerca de 3,5 milhões de habitantes e mais de 4 milhões de cavalos. As crianças muitas vezes aprendem a montar antes de conseguir andar longe.',
  },
  japan_vending: {
    q: 'Qual país tem cerca de uma máquina de venda automática para cada 30 pessoas?',
    fact: 'O Japão tem cerca de 4 milhões de máquinas de venda automática, que vendem sopa quente, guarda-chuvas, ovos e muito mais.',
  },
  finland_saunas: {
    q: 'Qual país tem cerca de 3 milhões de saunas, mais de uma para cada duas pessoas?',
    fact: 'A Finlândia tem cerca de 3 milhões de saunas para 5,6 milhões de pessoas. Há até uma dentro do prédio do Parlamento.',
  },
  swiss_shelters: {
    q: 'Qual país tem um lugar em abrigo nuclear para cada pessoa que mora lá?',
    fact: 'Por lei, a Suíça garante um lugar em abrigo antinuclear para todos no país. Muitas casas têm um no porão.',
  },
  iceland_no_army: {
    q: 'Qual membro da OTAN não tem exército próprio?',
    fact: 'A Islândia não tem exército permanente há séculos. Tem guarda costeira e polícia, e foi membro fundador da OTAN em 1949.',
  },
  oldest_company: {
    q: 'A empresa mais antiga de que se tem registro, uma construtora de templos fundada no ano 578, fica em qual país?',
    fact: 'A Kongō Gumi constrói templos budistas no Japão desde 578. Foi comandada pela mesma família por mais de 1.400 anos.',
  },
  longest_bridge: {
    q: 'A ponte mais longa do mundo, com cerca de 164 km, fica em qual país?',
    fact: 'A Grande Ponte Danyang-Kunshan, na China, leva uma ferrovia de alta velocidade por cerca de 164 km, quase toda sobre arrozais e lagos.',
  },
  deepest_hole: {
    q: 'O buraco mais fundo já cavado pelo ser humano, com mais de 12 km, fica em qual país?',
    fact: 'O Poço Superprofundo de Kola, na Rússia, chegou a 12.262 metros em 1989. Ele tem só cerca de 23 cm de largura.',
  },
  longest_place_name_nz: {
    q: 'Uma colina com um nome de 85 letras fica em qual país?',
    fact: 'Uma colina na Nova Zelândia tem um nome maori de 85 letras, que começa com Taumata. Os moradores a chamam simplesmente de Colina Taumata.',
  },
  coldest_capital: {
    q: 'Qual é a capital mais fria do mundo, na média do ano?',
    a: ['Ulan Bator', 'Moscou', 'Reykjavík', 'Ottawa'],
    fact: 'Ulan Bator, a capital da Mongólia, tem média anual abaixo de zero. No inverno, as noites muitas vezes ficam abaixo de menos 30 graus Celsius.',
  },
  shortest_flight: {
    q: 'O voo regular mais curto do mundo, com cerca de um minuto e meio, fica em qual país?',
    fact: 'O voo entre as ilhas escocesas de Westray e Papa Westray leva cerca de 90 segundos. O recorde é de 53 segundos.',
  },
  longest_railway: {
    q: 'A linha ferroviária mais longa do mundo vai de Moscou até qual cidade?',
    a: ['Vladivostok', 'Pequim', 'São Petersburgo', 'Novosibirsk'],
    fact: 'A Ferrovia Transiberiana percorre cerca de 9.300 km de Moscou a Vladivostok. A viagem leva cerca de uma semana.',
  },
  wombat_cubes: {
    q: 'Qual animal australiano faz cocô em forma de cubo?',
    a: ['O vombate', 'O coala', 'O canguru', 'O ornitorrinco'],
    fact: 'Os vombates fazem cocô em forma de cubo e o empilham em pedras e troncos para marcar território. Os cubos não saem rolando.',
  },
  banana_exports: {
    q: 'Qual país vende mais bananas para o exterior?',
    fact: 'O Equador exporta mais bananas do que qualquer outro país. A Índia produz mais, mas consome quase tudo internamente.',
  },
  pink_dolphins: {
    q: 'Os botos-cor-de-rosa vivem em qual rio?',
    a: ['O Amazonas', 'O Nilo', 'O Danúbio', 'O Mississippi'],
    fact: 'Os botos-cor-de-rosa ficam mais rosados com a idade. Eles conseguem dobrar o pescoço para nadar entre as árvores alagadas.',
  },
  christmas_island_crabs: {
    q: 'Todo ano, dezenas de milhões de caranguejos vermelhos marcham até o mar na Ilha Christmas. A qual país ela pertence?',
    fact: 'A Ilha Christmas pertence à Austrália. Durante a migração dos caranguejos, estradas são fechadas e pontes são construídas só para eles.',
  },
  snow_monkeys: {
    q: 'Macacos que tomam banho em fontes termais no inverno vivem em qual país?',
    fact: 'Os macacos-das-neves do Japão se aquecem em fontes termais nas montanhas. Eles vivem mais ao norte do que qualquer outro macaco.',
  },
  baikal_water: {
    q: 'Quanto da água doce de superfície não congelada do mundo está no Lago Baikal?',
    a: ['Cerca de um quinto', 'Cerca de metade', 'Cerca de um décimo', 'Cerca de um centésimo'],
    fact: 'O Lago Baikal, na Rússia, guarda cerca de um quinto da água doce de superfície não congelada do mundo, mais do que todos os Grandes Lagos juntos.',
  },
  cano_cristales: {
    q: 'O Caño Cristales, um rio que fica vermelho, amarelo, verde e azul, fica em qual país?',
    fact: 'O Caño Cristales, na Colômbia, é chamado de rio das cinco cores. Uma planta no seu leito fica vermelho vivo por alguns meses a cada ano.',
  },
  pamukkale: {
    q: 'Pamukkale, com terraços brancos de piscinas minerais mornas, fica em qual país?',
    fact: 'Pamukkale quer dizer castelo de algodão em turco. Seus terraços brancos são feitos de minerais deixados pela água de fontes termais.',
  },
  glowworm_caves: {
    q: 'As cavernas de Waitomo, iluminadas por milhares de larvas luminosas, ficam em qual país?',
    fact: 'As cavernas de Waitomo, na Nova Zelândia, brilham em azul por causa de milhares de pequenas larvas luminosas no teto. Os visitantes as veem de barco, no escuro.',
  },
  green_sahara: {
    q: 'Há cerca de 6.000 anos, grande parte do Saara era o quê?',
    a: ['Campos com lagos', 'Coberta de gelo', 'Fundo do mar', 'Floresta densa de pinheiros'],
    fact: 'O Saara era verde até cerca de 5.000 anos atrás, com lagos, hipopótamos e girafas. Pinturas nas rochas de lá ainda mostram esses animais.',
  },
  sahara_dust: {
    q: 'A poeira soprada de qual deserto ajuda a alimentar a Floresta Amazônica?',
    a: ['O Saara', 'O Gobi', 'O Atacama', 'O Kalahari'],
    fact: 'O vento leva poeira do Saara através do Atlântico. Ela deixa minerais que ajudam as plantas a crescer na Amazônia.',
  },
  lake_natron: {
    q: 'O Lago Natron, tão salgado e quente que poucos animais vivem nele, fica em qual país?',
    fact: 'O Lago Natron, na Tanzânia, pode ficar vermelho e passar dos 40 graus Celsius. Poucos animais aguentam, mas milhões de flamingos se reproduzem ali.',
  },
  longest_cave: {
    q: 'O sistema de cavernas mais extenso conhecido no mundo fica em qual país?',
    fact: 'A Mammoth Cave, nos Estados Unidos, tem mais de 680 km de galerias mapeadas. Son Doong, no Vietnã, é a maior caverna em tamanho.',
  },
  lake_nyos: {
    q: 'Em 1986, um lago de qual país liberou de repente uma nuvem de gás mortal?',
    fact: 'O Lago Nyos, em Camarões, liberou uma enorme nuvem de dióxido de carbono em 1986. Hoje, tubos deixam o gás sair aos poucos.',
  },
  antarctic_ice_depth: {
    q: 'No ponto mais espesso, qual é a espessura aproximada do gelo da Antártida?',
    a: ['Cerca de 4,8 km', 'Cerca de 500 m', 'Cerca de 50 m', 'Cerca de 20 km'],
    fact: 'O gelo da Antártida tem quase 4,8 km de espessura em alguns pontos. Se todo ele derretesse, o mar subiria cerca de 58 metros.',
  },
  snake_island: {
    q: 'A Ilha das Cobras, onde visitantes são proibidos por causa das cobras venenosas, fica na costa de qual país?',
    fact: 'A Ilha da Queimada Grande, no Brasil, é o lar da jararaca-ilhoa, uma cobra venenosa que não existe em nenhum outro lugar. Só cientistas e a Marinha podem desembarcar.',
  },
  coco_de_mer: {
    q: 'A maior semente do mundo, o coco-do-mar, cresce na natureza em qual país?',
    fact: 'A palmeira coco-do-mar só cresce na natureza nas Seicheles. Sua semente pode pesar mais de 20 kg.',
  },
  russia_pluto: {
    q: 'Qual país tem uma área maior do que a superfície do planeta anão Plutão?',
    fact: 'A Rússia tem cerca de 17,1 milhões de quilômetros quadrados. Plutão tem cerca de 16,7 milhões de quilômetros quadrados de superfície.',
  },
  africa_size: {
    q: 'Qual continente é maior do que China, Índia e Estados Unidos juntos?',
    a: ['A África', 'A América do Sul', 'A Europa', 'A Antártida'],
    fact: 'A África cobre mais de 30 milhões de quilômetros quadrados. A maioria dos mapas-múndi a faz parecer bem menor do que é.',
  },
  rome_north: {
    q: 'Qual destas cidades fica mais ao norte do que Nova York?',
    a: ['Roma', 'Cairo', 'Cidade do México', 'Tóquio'],
    fact: 'Roma fica um pouco mais ao norte do que Nova York. Correntes marítimas quentes deixam boa parte da Europa mais amena do que lugares na mesma latitude.',
  },
  point_nemo: {
    q: 'O Ponto Nemo, o lugar do oceano mais distante de qualquer terra, fica em qual oceano?',
    a: ['O Pacífico', 'O Atlântico', 'O Índico', 'O Oceano Antártico'],
    fact: 'O Ponto Nemo, no Pacífico Sul, fica a cerca de 2.700 km da terra mais próxima. Naves espaciais velhas são afundadas ali de propósito.',
  },
  pheasant_island: {
    q: 'A Ilha dos Faisões muda de dono a cada seis meses entre a França e qual outro país?',
    fact: 'A Ilha dos Faisões, num rio na fronteira, pertence à Espanha metade do ano e à França na outra metade.',
  },
  baarle: {
    q: 'Na cidade de Baarle, a fronteira passa por cafés e casas. Quais dois países a dividem?',
    a: ['Bélgica e Países Baixos', 'França e Espanha', 'Alemanha e Áustria', 'Suécia e Noruega'],
    fact: 'Baarle é uma colcha de retalhos de terras belgas e holandesas. Uma casa pertence ao país onde fica sua porta da frente.',
  },
  gambia_senegal: {
    q: 'Qual país é cercado pelo Senegal por todos os lados, menos no seu curto litoral?',
    fact: 'A Gâmbia acompanha o rio Gâmbia terra adentro e nunca tem mais de cerca de 50 km de largura.',
  },
  tristan_da_cunha: {
    q: 'Tristão da Cunha, muitas vezes chamada de ilha habitada mais remota do mundo, pertence a qual país?',
    fact: 'Tristão da Cunha é uma ilha britânica no Atlântico Sul, a cerca de 2.400 km da cidade mais próxima. Menos de 300 pessoas vivem lá.',
  },
  france_brazil_border: {
    q: 'A fronteira terrestre mais longa da França é com qual país?',
    fact: 'A Guiana Francesa, parte da França na América do Sul, tem cerca de 730 km de fronteira com o Brasil. É mais longa do que a fronteira com a Espanha.',
  },
  turkey_in_asia: {
    q: 'Mais ou menos quanto da Turquia fica na Ásia?',
    a: ['Cerca de 97%', 'Cerca de metade', 'Cerca de 75%', 'Cerca de 10%'],
    fact: 'Cerca de 97% da Turquia fica na Ásia. Só a pequena parte em volta de Istambul e Edirne fica na Europa.',
  },
  sri_lanka_capital: {
    q: 'Colombo é a maior cidade do Sri Lanka. Qual cidade é a capital oficial?',
    a: ['Sri Jayawardenepura Kotte', 'Kandy', 'Galle', 'Jaffna'],
    fact: 'O Parlamento do Sri Lanka fica em Sri Jayawardenepura Kotte, colada a Colombo.',
  },
  mexico_city_sinking: {
    q: 'Qual capital está afundando até 50 cm por ano, porque a água é bombeada do subsolo embaixo dela?',
    a: ['Cidade do México', 'Lima', 'Madri', 'Cairo'],
    fact: 'A Cidade do México foi construída sobre o leito de um antigo lago. Com a água bombeada do subsolo, partes dela afundam até 50 cm por ano.',
  },
  spain_time_zone: {
    q: 'Qual país usa o horário da Europa Central, embora a maior parte dele fique a oeste de Greenwich?',
    fact: 'A Espanha ajustou seus relógios ao horário da Alemanha em 1940 e desde então os mantém assim.',
  },
  detroit_canada: {
    q: 'Se você atravessar o rio ao sul de Detroit, em qual país vai estar?',
    fact: 'Windsor, no Canadá, fica logo ao sul de Detroit, do outro lado do rio Detroit.',
  },
  lake_chad_shrinking: {
    q: 'Mais ou menos quanto o Lago Chade encolheu desde os anos 1960?',
    a: ['Cerca de 90%', 'Cerca de 10%', 'Cerca de 25%', 'Cerca de metade'],
    fact: 'O Lago Chade perdeu cerca de 90% da sua área desde os anos 1960, por causa da seca e da água tirada para as lavouras.',
  },
  mongolia_two_neighbours: {
    q: 'Qual país faz fronteira só com a Rússia e a China?',
    fact: 'A Mongólia fica entre a Rússia e a China e não toca nenhum outro país. O Cazaquistão chega a cerca de 40 km dela.',
  },
  cape_agulhas: {
    q: 'Qual é o ponto mais ao sul da África?',
    a: ['O Cabo das Agulhas', 'O Cabo da Boa Esperança', 'O Cabo Horn', 'O Cabo Verde'],
    fact: 'O ponto mais ao sul da África é o Cabo das Agulhas, na África do Sul, e não o Cabo da Boa Esperança. Os oceanos Atlântico e Índico se encontram ali.',
  },
  cleopatra_pyramid: {
    q: 'Cleópatra viveu mais perto, no tempo, da chegada à Lua do que da construção de quê?',
    a: ['A Grande Pirâmide de Gizé', 'O Partenon', 'O Coliseu', 'Os primeiros Jogos Olímpicos'],
    fact: 'A Grande Pirâmide foi construída cerca de 2.500 anos antes do nascimento de Cleópatra. A chegada à Lua veio cerca de 2.000 anos depois dela.',
  },
  oxford_aztecs: {
    q: 'As aulas na Universidade de Oxford começaram antes da fundação de qual cidade?',
    a: ['Tenochtitlán', 'Roma', 'Atenas', 'Londres'],
    fact: 'Já havia aulas em Oxford em 1096. Os astecas fundaram Tenochtitlán, sua capital, em 1325.',
  },
  mammoths_pyramids: {
    q: 'Mamutes-lanosos ainda viviam numa ilha do Ártico enquanto as pirâmides eram construídas. Em qual país essa ilha fica hoje?',
    fact: 'Os mamutes-lanosos sobreviveram na Ilha Wrangel, na Rússia, até cerca de 4.000 anos atrás, séculos depois de a Grande Pirâmide ficar pronta.',
  },
  emu_war: {
    q: 'Em 1932, soldados de qual país foram enviados para lutar a Grande Guerra dos Emus?',
    fact: 'Em 1932, soldados australianos com metralhadoras foram enviados para impedir que emus comessem as plantações. Os emus eram rápidos demais, e os soldados desistiram.',
  },
  guillotine_1977: {
    q: 'Qual país ainda usava a guilhotina em 1977, o ano em que Star Wars foi lançado?',
    fact: 'A última execução na guilhotina na França aconteceu em setembro de 1977. A França aboliu a pena de morte em 1981.',
  },
  tomato_origin: {
    q: 'O tomate, hoje essencial na comida italiana, veio originalmente de qual parte do mundo?',
    a: ['As Américas', 'A Ásia', 'A África', 'A Austrália'],
    fact: 'O tomate chegou à Europa vindo das Américas nos anos 1500. No começo, muitos europeus o plantavam só como enfeite.',
  },
  mongol_empire: {
    q: 'Qual império governou a maior extensão contínua de terra da história?',
    a: ['O Império Mongol', 'O Império Romano', 'O Império Britânico', 'O Império Inca'],
    fact: 'No auge, o Império Mongol ia da Coreia à Hungria. O Império Britânico era maior, mas espalhado pelo mundo.',
  },
  inca_quipu: {
    q: 'Os incas faziam registros usando o quê?',
    a: ['Cordões com nós', 'Tábuas de argila', 'Rolos de papel', 'Ossos entalhados'],
    fact: 'Os incas usavam o quipu, cordões com nós em posições e cores diferentes, para registrar números, impostos e mais.',
  },
  canberra_design: {
    q: 'Canberra, a capital da Austrália, foi projetada por arquitetos de qual país?',
    fact: 'Walter Burley Griffin e Marion Mahony Griffin, dos Estados Unidos, venceram um concurso mundial para projetar Canberra em 1912.',
  },
  brasilia_year: {
    q: 'Brasília foi construída do zero em cerca de quatro anos. Em que ano ela virou a capital?',
    a: ['1960', '1900', '1922', '1985'],
    fact: 'Brasília se tornou a capital do Brasil em 1960. Vista de cima, sua planta parece um avião ou um pássaro.',
  },
  secret_ballot: {
    q: 'O voto secreto, em que as pessoas votam em particular numa cédula impressa, foi usado pela primeira vez em qual país?',
    fact: 'Duas colônias australianas usaram o voto secreto pela primeira vez em 1856. Em outros lugares, ele foi conhecido por muito tempo como voto australiano.',
  },
  turkey_alphabet: {
    q: 'Em 1928, qual país trocou a escrita árabe pelo alfabeto latino?',
    fact: 'A Turquia passou a usar o alfabeto latino em 1928. Em poucos meses, jornais e placas tiveram que adotá-lo.',
  },
  swiss_guard: {
    q: 'Desde 1506, o papa é protegido por soldados de qual país?',
    fact: 'Os guardas do papa no Vaticano precisam ser homens suíços e católicos. Seus uniformes listrados são azuis, vermelhos e amarelos.',
  },
  train_early_apology: {
    q: 'Uma empresa ferroviária de qual país pediu desculpas porque um trem saiu 20 segundos adiantado?',
    fact: 'Em 2017, uma empresa de trens perto de Tóquio pediu desculpas pelo transtorno causado quando um trem saiu 20 segundos antes da hora.',
  },
  wife_carrying: {
    q: 'O Campeonato Mundial de Carregar a Esposa acontece todo ano em qual país?',
    fact: 'A corrida acontece em Sonkajärvi, na Finlândia. O casal vencedor ganha o peso da esposa em cerveja.',
  },
  la_tomatina: {
    q: 'La Tomatina, em que milhares de pessoas jogam tomates umas nas outras, acontece em qual país?',
    fact: 'La Tomatina acontece em Buñol, perto de Valência, na Espanha, todo mês de agosto. Mais de 100 toneladas de tomates são jogadas em uma hora.',
  },
  monkey_buffet: {
    q: 'Qual país faz todo ano um banquete só para macacos?',
    fact: 'Lopburi, na Tailândia, monta um bufê de frutas e doces para seus milhares de macacos todo mês de novembro, para agradecer por atraírem visitantes.',
  },
  gross_national_happiness: {
    q: 'Qual país mede seu progresso pela Felicidade Interna Bruta?',
    fact: 'O governo do Butão leva em conta felicidade, saúde e natureza, não só dinheiro, ao avaliar como o país está indo.',
  },
  icelandic_names: {
    q: 'Em qual país a maioria dos sobrenomes vem do primeiro nome de um dos pais, como Jónsdóttir?',
    fact: 'A maioria dos islandeses leva o nome de um dos pais: um filho de Jón é Jónsson, uma filha, Jónsdóttir. Até a lista telefônica organiza as pessoas pelo primeiro nome.',
  },
  trafalgar_tree: {
    q: 'Todo ano desde 1947, qual país dá a Londres a árvore de Natal da Trafalgar Square?',
    fact: 'Oslo manda uma árvore para Londres todo ano para agradecer a ajuda britânica durante a Segunda Guerra Mundial.',
  },
  ice_hotel: {
    q: 'Um hotel feito de gelo e neve, reconstruído todo inverno desde 1989, fica em qual país?',
    fact: 'O Icehotel, em Jukkasjärvi, na Suécia, é esculpido em gelo do rio a cada inverno e derrete de volta no rio na primavera.',
  },
  saint_nicholas: {
    q: 'São Nicolau, que inspirou o Papai Noel, viveu onde hoje fica qual país?',
    fact: 'São Nicolau foi bispo de Mira, na costa sul do que hoje é a Turquia, nos anos 300. Ele era conhecido por dar presentes em segredo.',
  },
  badminton_name: {
    q: 'O badminton tem o nome de uma casa de campo em qual país?',
    fact: 'O badminton leva o nome da Badminton House, na Inglaterra, onde o jogo era praticado nos anos 1800.',
  },
  vatican_latin_atm: {
    q: 'Os caixas eletrônicos de qual país oferecem instruções em latim?',
    fact: 'Os caixas eletrônicos da Cidade do Vaticano permitem escolher o latim, a língua oficial da Santa Sé.',
  },
  santa_postcode: {
    q: 'Qual país deu ao Papai Noel seu próprio código postal, H0H 0H0?',
    fact: 'O correio do Canadá deu ao Papai Noel o código postal H0H 0H0. Voluntários respondem às cartas que as crianças mandam, em vários idiomas.',
  },
  nintendo_cards: {
    q: 'A Nintendo foi fundada no Japão em 1889 para fabricar o quê?',
    a: ['Cartas de baralho', 'Trens de brinquedo', 'Rádios', 'Bicicletas'],
    fact: 'A Nintendo começou fazendo hanafuda, cartas de baralho japonesas com flores. Ela ainda as fabrica hoje.',
  },
  kit_kat_flavours: {
    q: 'Qual país já teve mais de 300 sabores de Kit Kat?',
    fact: 'O Japão já vendeu Kit Kat com sabores como chá verde, saquê e wasabi. O nome soa como kitto katsu, você com certeza vai vencer.',
  },
  christmas_book_flood: {
    q: 'Em qual país é tradição dar livros na véspera de Natal e passar a noite lendo?',
    fact: 'Os islandeses chamam isso de Jólabókaflóð, a enxurrada de livros de Natal. A maioria dos livros novos sai nas semanas antes do Natal.',
  },
  south_africa_flag_1994: {
    q: 'Em que ano a bandeira atual da África do Sul foi hasteada pela primeira vez, com o fim do apartheid?',
    a: ['1994', '1961', '1910', '2004'],
    fact: 'A bandeira da África do Sul foi hasteada pela primeira vez em 27 de abril de 1994, dia da primeira eleição do país aberta a pessoas de todas as raças.',
  },
  japan_flag_law: {
    q: 'Em que ano o Japão aprovou uma lei tornando o Hinomaru sua bandeira oficial?',
    a: ['1999', '1868', '1945', '1964'],
    fact: 'O disco vermelho representava o Japão havia séculos, mas só virou a bandeira nacional oficial por lei em 1999.',
  },
  union_flag_1801: {
    q: 'A Union Jack ganhou sua forma atual em 1801, quando uma cruz diagonal vermelha foi acrescentada para representar qual país?',
    fact: 'Em 1801, a cruz vermelha de São Patrício foi acrescentada pela Irlanda, dando à Union Jack o desenho que ela tem até hoje.',
  },
  canada_flag_1965: {
    q: 'Em que ano a bandeira do Canadá com a folha de bordo foi hasteada pela primeira vez?',
    a: ['1965', '1867', '1931', '1982'],
    fact: 'A bandeira do Canadá com a folha de bordo foi hasteada pela primeira vez em 15 de fevereiro de 1965, data hoje celebrada como o Dia da Bandeira Nacional do Canadá.',
  },
  nz_flag_vote: {
    q: 'Qual país fez uma votação popular em 2016 e decidiu manter sua bandeira em vez de trocar por um novo desenho?',
    fact: 'A Nova Zelândia fez duas votações, em 2015 e 2016, sobre mudar a bandeira. No fim, 57% escolheram manter a antiga.',
  },
  nile_longest_africa: {
    q: 'Qual é o rio mais longo da África?',
    a: ['O Nilo', 'O Congo', 'O Níger', 'O Zambeze'],
    fact: 'O Nilo corre para o norte por cerca de 6.650 km e chega ao Mediterrâneo no Egito.',
  },
  amazon_longest_south_america: {
    q: 'Qual é o rio mais longo da América do Sul?',
    a: ['O Amazonas', 'O Paraná', 'O Orinoco', 'O Magdalena'],
    fact: 'O Amazonas atravessa o continente, dos Andes, no Peru, até o Atlântico, no Brasil.',
  },
  largest_hot_desert: {
    q: 'Qual é o maior deserto quente do mundo?',
    a: ['O Saara', 'O Deserto da Arábia', 'O Gobi', 'O Kalahari'],
    fact: 'O Saara cobre cerca de 9 milhões de quilômetros quadrados no norte da África. Só os desertos frios da Antártida e do Ártico são maiores.',
  },
  russia_land_share: {
    q: 'Mais ou menos quanto das terras do mundo a Rússia ocupa?',
    a: ['Cerca de um oitavo', 'Cerca de um terço', 'Cerca de um vigésimo', 'Cerca de metade'],
    fact: 'A Rússia tem cerca de 17,1 milhões de quilômetros quadrados, cerca de um oitavo das terras do mundo.',
  },
  vatican_population: {
    q: 'Mais ou menos quantas pessoas vivem na Cidade do Vaticano?',
    a: ['Cerca de 800', 'Cerca de 8.000', 'Cerca de 80', 'Cerca de 80.000'],
    fact: 'Menos de 1.000 pessoas vivem na Cidade do Vaticano, o menor país do mundo tanto em área quanto em população.',
  },
  world_eight_billion: {
    q: 'Em que ano a população mundial chegou a 8 bilhões, segundo as Nações Unidas?',
    a: ['2022', '2000', '2011', '2030'],
    fact: 'As Nações Unidas marcaram 15 de novembro de 2022 como o dia em que o mundo chegou a 8 bilhões de pessoas. A marca de 7 bilhões tinha sido atingida em 2011.',
  },
  pacific_share: {
    q: 'Mais ou menos quanto da superfície da Terra o Oceano Pacífico cobre?',
    a: ['Cerca de um terço', 'Cerca de um décimo', 'Cerca de metade', 'Cerca de dois terços'],
    fact: 'O Pacífico cobre cerca de um terço da superfície da Terra, mais do que todas as terras do planeta juntas.',
  },
  everest_height: {
    q: 'Qual é a altura do Monte Everest, segundo a medição feita em conjunto por Nepal e China em 2020?',
    a: ['Cerca de 8.850 m', 'Cerca de 6.950 m', 'Cerca de 9.900 m', 'Cerca de 7.500 m'],
    fact: 'Em 2020, o Nepal e a China anunciaram juntos uma altura de 8.848,86 metros acima do nível do mar para o Everest.',
  },
  amazon_countries: {
    q: 'A Floresta Amazônica se estende por quantos países e territórios?',
    a: ['9', '3', '5', '12'],
    fact: 'A Floresta Amazônica cobre partes do Brasil, Peru, Colômbia, Venezuela, Equador, Bolívia, Guiana, Suriname e Guiana Francesa. Cerca de 60% dela fica no Brasil.',
  },
  galapagos_name: {
    q: 'As Ilhas Galápagos têm o nome de quais animais?',
    a: ['Tartarugas-gigantes', 'Vulcões', 'Leões-marinhos', 'Pinguins'],
    fact: 'Galápago é uma palavra antiga do espanhol para tartaruga. As ilhas são o lar de tartarugas-gigantes que podem viver mais de 100 anos.',
  },
  great_pyramid_tallest: {
    q: 'Por quanto tempo, mais ou menos, a Grande Pirâmide de Gizé foi a construção mais alta da Terra?',
    a: ['Cerca de 3.800 anos', 'Cerca de 100 anos', 'Cerca de 500 anos', 'Cerca de 10.000 anos'],
    fact: 'A Grande Pirâmide foi a construção mais alta da Terra por cerca de 3.800 anos, até a Catedral de Lincoln, na Inglaterra, ficar pronta em 1311.',
  },
  magna_carta: {
    q: 'Em que ano a Magna Carta foi aceita pelo rei João da Inglaterra?',
    a: ['1215', '1066', '1492', '1776'],
    fact: 'A Magna Carta, aceita em 1215, dizia que até o rei tinha que obedecer à lei.',
  },
  un_founded: {
    q: 'Em que ano a Organização das Nações Unidas foi fundada?',
    a: ['1945', '1919', '1955', '1960'],
    fact: 'A ONU foi fundada em 1945, depois da Segunda Guerra Mundial, com 51 países-membros. Hoje tem 193.',
  },
  channel_tunnel: {
    q: 'Em que ano foi inaugurado o Túnel do Canal da Mancha, entre a Inglaterra e a França?',
    a: ['1994', '1964', '1984', '2004'],
    fact: 'O Túnel do Canal da Mancha foi inaugurado em 1994. Seu trecho submarino tem cerca de 38 km, o túnel ferroviário submarino mais longo do mundo.',
  },
  panama_canal_year: {
    q: 'Em que ano o Canal do Panamá foi inaugurado?',
    a: ['1914', '1869', '1945', '1880'],
    fact: 'O Canal do Panamá foi inaugurado em 1914. Os navios não precisavam mais dar a volta inteira na América do Sul.',
  },
  everest_first_ascent: {
    q: 'Em que ano Edmund Hillary e Tenzing Norgay chegaram pela primeira vez ao topo do Monte Everest?',
    a: ['1953', '1923', '1969', '1975'],
    fact: 'Edmund Hillary, da Nova Zelândia, e Tenzing Norgay, um sherpa do Nepal, chegaram ao cume em 29 de maio de 1953.',
  },
  south_pole_first: {
    q: 'A primeira expedição a chegar ao Polo Sul, em 1911, foi liderada por um explorador de qual país?',
    fact: 'O norueguês Roald Amundsen chegou ao Polo Sul em 14 de dezembro de 1911, cerca de cinco semanas antes do britânico Robert Falcon Scott.',
  },
  treaty_of_rome: {
    q: 'Quantos países assinaram o Tratado de Roma em 1957, o início do que hoje é a União Europeia?',
    a: ['6', '12', '3', '27'],
    fact: 'Bélgica, França, Alemanha Ocidental, Itália, Luxemburgo e Países Baixos assinaram o Tratado de Roma em 1957.',
  },
  olympics_2024: {
    q: 'Qual cidade sediou os Jogos Olímpicos de Verão de 2024?',
    a: ['Paris', 'Los Angeles', 'Tóquio', 'Londres'],
    fact: 'Paris sediou os Jogos Olímpicos de Verão de 2024, exatamente 100 anos depois da última vez, em 1924.',
  },
  rio_olympics: {
    q: 'Qual foi a primeira cidade da América do Sul a sediar os Jogos Olímpicos de Verão, em 2016?',
    a: ['Rio de Janeiro', 'Buenos Aires', 'São Paulo', 'Santiago'],
    fact: 'O Rio de Janeiro sediou os Jogos Olímpicos de Verão de 2016, os primeiros realizados na América do Sul.',
  },
  qatar_world_cup: {
    q: 'Qual país sediou a Copa do Mundo de futebol masculino de 2022, a primeira no Oriente Médio?',
    fact: 'O Catar sediou a Copa do Mundo de 2022. Foi a primeira Copa masculina disputada em novembro e dezembro.',
  },
  world_cup_2026_hosts: {
    q: 'Qual destes países não foi um dos três anfitriões da Copa do Mundo masculina de 2026?',
    fact: 'Estados Unidos, Canadá e México dividiram a Copa do Mundo de 2026, a primeira com 48 seleções.',
  },
  first_world_cup: {
    q: 'Qual país sediou e venceu a primeira Copa do Mundo de futebol masculino, em 1930?',
    fact: 'O Uruguai sediou a primeira Copa do Mundo em 1930 e venceu a Argentina por 4 a 2 na final, em Montevidéu.',
  },
  mona_lisa: {
    q: 'A Mona Lisa fica exposta em um museu de qual cidade?',
    a: ['Paris', 'Florença', 'Roma', 'Madri'],
    fact: 'O artista italiano Leonardo da Vinci pintou a Mona Lisa. Ela está no Louvre, em Paris, há mais de 200 anos.',
  },
  nobel_peace_oslo: {
    q: 'O Prêmio Nobel da Paz é entregue em qual cidade, enquanto os outros Prêmios Nobel são entregues em Estocolmo?',
    a: ['Oslo', 'Copenhague', 'Helsinque', 'Genebra'],
    fact: 'Alfred Nobel pediu que o Prêmio da Paz fosse concedido por um comitê norueguês. Ele é entregue em Oslo todo mês de dezembro.',
  },
};
