import type { Bi } from '../../localize';

export const earlycwMore: Bi[] = [
  {
    en: {
      id: 'earlycw-borders-west', type: 'story', era: 'earlycw', y: 1945.6,
      kicker: 'Breslau → Wrocław',
      headline: 'Poland moves 200 kilometres west, and millions of people move with it',
      lines: [
        'The Allies shifted Poland’s borders west: it lost its eastern lands to the USSR and gained German territory up to the Oder and Neisse rivers.',
        'Germans were expelled from the new Polish lands. Poles from Lwów, Wilno and the east were resettled into their empty houses.',
      ],
      date: '1945–1947',
      where: { name: 'Wrocław', at: [17.03, 51.11] },
      source: 'Wikipedia: Territorial changes of Poland immediately after World War II; Flight and expulsion of Germans (1944–1950); Wrocław',
      more: [{
        label: 'A city that changed people',
        paras: [
          'German Breslau became Polish Wrocław almost completely. Many newcomers came from Lwów, and the city’s great Polish library, the Ossolineum, moved with them.',
          'Across Central and Eastern Europe, around 12 million Germans fled or were expelled after the war, one of the largest forced migrations in history.',
        ],
      }],
    },
    pl: {
      kicker: 'Breslau → Wrocław',
      headline: 'Polska przesuwa się 200 kilometrów na zachód, a z nią miliony ludzi',
      lines: [
        'Alianci przesunęli granice Polski na zachód: kresy wschodnie przypadły ZSRR, a w zamian Polska dostała ziemie niemieckie aż po Odrę i Nysę.',
        'Niemców wysiedlono z nowych polskich ziem. Do ich pustych domów trafili Polacy ze Lwowa, Wilna i całych Kresów.',
      ],
      date: '1945–1947',
      where: { name: 'Wrocław' },
      more: [{
        label: 'Miasto, w którym wymieniono ludzi',
        paras: [
          'Niemiecki Breslau niemal w całości stał się polskim Wrocławiem. Wielu nowych mieszkańców przyjechało ze Lwowa, a razem z nimi przeniesiono Ossolineum.',
          'W całej Europie Środkowo-Wschodniej po wojnie uciekło albo zostało wysiedlonych około 12 milionów Niemców. To jedna z największych przymusowych migracji w historii.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'earlycw-nuremberg', type: 'story', era: 'earlycw', y: 1945.88,
      kicker: 'Nuremberg',
      headline: 'Nazi leaders go on trial at Nuremberg',
      lines: [
        'For the first time, the leaders of a defeated state were tried before an international court for crimes against peace, war crimes and crimes against humanity.',
        'Twelve were sentenced to death. Hermann Göring killed himself the night before his execution.',
      ],
      date: 'November 1945 – October 1946',
      where: { name: 'Nuremberg', at: [11.08, 49.45] },
      source: 'Wikipedia: Nuremberg trials',
      more: [{
        label: 'What it changed',
        paras: [
          '“I was following orders” was rejected as a defence. The idea that individuals answer for state crimes now underpins international law.',
          'The trials were also criticised: one of the four judging powers, the USSR, had itself invaded Poland in 1939 and committed the Katyń massacre.',
        ],
        facts: [{ k: 'Defendants', v: '22' }, { k: 'Death sentences', v: '12' }, { k: 'Verdicts', v: '1 Oct 1946' }],
      }],
    },
    pl: {
      kicker: 'Norymberga',
      headline: 'Przywódcy nazistowscy stają przed sądem w Norymberdze',
      lines: [
        'Pierwszy raz przywódców pokonanego państwa sądził międzynarodowy trybunał: za zbrodnie przeciwko pokojowi, zbrodnie wojenne i zbrodnie przeciwko ludzkości.',
        'Dwunastu skazano na śmierć. Hermann Göring popełnił samobójstwo w noc przed egzekucją.',
      ],
      date: 'listopad 1945 – październik 1946',
      where: { name: 'Norymberga' },
      more: [{
        label: 'Co to zmieniło',
        paras: [
          '„Wykonywałem rozkazy” nie zostało uznane za usprawiedliwienie. Zasada, że za zbrodnie państwa odpowiadają konkretni ludzie, jest dziś podstawą prawa międzynarodowego.',
          'Procesy też krytykowano: jedno z czterech mocarstw sędziowskich, ZSRR, samo napadło na Polskę w 1939 roku i dokonało zbrodni katyńskiej.',
        ],
        facts: [{ k: 'Oskarżeni', v: '22' }, { k: 'Wyroki śmierci', v: '12' }, { k: 'Wyroki', v: '1 paź 1946' }],
      }],
    },
  },
  {
    en: {
      id: 'earlycw-iron-curtain', type: 'story', era: 'earlycw', y: 1946.18,
      kicker: 'Fulton · Missouri',
      headline: 'Churchill names the Iron Curtain',
      lines: [
        'Out of office and speaking at a small college in Missouri, Winston Churchill said that “from Stettin in the Baltic to Trieste in the Adriatic, an iron curtain has descended across the Continent”.',
        'The phrase stuck for over forty years.',
      ],
      date: '5 March 1946',
      where: { name: 'Fulton, Missouri', at: [-91.95, 38.85] },
      source: 'Wikipedia: Iron Curtain; Sinews of Peace',
      more: [{
        label: 'Stettin is Szczecin',
        paras: [
          'The Baltic end of Churchill’s line was Stettin, which had just become the Polish city of Szczecin.',
          'Stalin called the speech a call to war. A year later the US announced the Truman Doctrine, its policy of containing communism.',
        ],
      }],
    },
    pl: {
      kicker: 'Fulton · Missouri',
      headline: 'Churchill nazywa żelazną kurtynę',
      lines: [
        'Już jako były premier, w małym college’u w Missouri, Winston Churchill powiedział, że „od Szczecina nad Bałtykiem do Triestu nad Adriatykiem na kontynent opadła żelazna kurtyna”.',
        'To określenie przetrwało ponad czterdzieści lat.',
      ],
      date: '5 marca 1946',
      where: { name: 'Fulton, Missouri' },
      more: [{
        label: 'Stettin to Szczecin',
        paras: [
          'Bałtyckim końcem linii Churchilla był Stettin, który właśnie stał się polskim Szczecinem.',
          'Stalin nazwał to przemówienie wezwaniem do wojny. Rok później USA ogłosiły doktrynę Trumana, czyli politykę powstrzymywania komunizmu.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'earlycw-kielce', type: 'story', era: 'earlycw', y: 1946.5, sober: true,
      kicker: 'Kielce · Poland',
      headline: 'The Kielce pogrom',
      lines: [
        'A year after the war, a false rumour spread in Kielce that Jews had kidnapped a Polish boy. A mob, joined by police and soldiers, attacked a building housing Holocaust survivors.',
        'Forty-two Jews were murdered.',
      ],
      date: '4 July 1946',
      where: { name: 'Kielce', at: [20.63, 50.87] },
      source: 'Wikipedia: Kielce pogrom',
      more: [{
        label: 'What followed',
        paras: [
          'For many surviving Polish Jews it was the sign that there was no future for them in Poland. Tens of thousands left in the months after.',
          'In 1996, on the 50th anniversary, the Polish government apologised.',
        ],
      }],
    },
    pl: {
      kicker: 'Kielce · Polska',
      headline: 'Pogrom kielecki',
      lines: [
        'Rok po wojnie w Kielcach rozeszła się fałszywa plotka, że Żydzi porwali polskiego chłopca. Tłum, do którego dołączyli milicjanci i żołnierze, napadł na budynek, w którym mieszkali ocaleni z Zagłady.',
        'Zamordowano 42 Żydów.',
      ],
      date: '4 lipca 1946',
      where: { name: 'Kielce' },
      more: [{
        label: 'Co potem',
        paras: [
          'Dla wielu ocalałych polskich Żydów był to znak, że w Polsce nie ma dla nich przyszłości. W kolejnych miesiącach wyjechały dziesiątki tysięcy.',
          'W 1996 roku, w 50. rocznicę, polski rząd przeprosił.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'earlycw-operation-vistula', type: 'story', era: 'earlycw', y: 1947.3, sober: true,
      kicker: 'South-eastern Poland',
      headline: 'Operation Vistula uproots Poland’s Ukrainians',
      lines: [
        'Fighting the Ukrainian Insurgent Army in the Bieszczady mountains, the communist government decided to remove its civilian base.',
        'About 140,000 Ukrainians and Lemkos were deported from their villages and scattered across the former German lands in the north and west.',
      ],
      date: 'April–July 1947',
      where: { name: 'Bieszczady', at: [22.5, 49.25] },
      source: 'Wikipedia: Operation Vistula',
      more: [{
        label: 'The legacy',
        paras: [
          'Families were split up on purpose so they couldn’t form communities. Many villages in the Bieszczady were never rebuilt and returned to forest.',
          'In 2007 the presidents of Poland and Ukraine jointly expressed regret for it.',
        ],
      }],
    },
    pl: {
      kicker: 'Południowo-wschodnia Polska',
      headline: 'Akcja „Wisła” wyrywa z korzeni polskich Ukraińców',
      lines: [
        'Walcząc z Ukraińską Powstańczą Armią w Bieszczadach, komunistyczne władze postanowiły odciąć ją od ludności cywilnej.',
        'Około 140 tysięcy Ukraińców i Łemków wysiedlono z ich wsi i rozproszono po dawnych ziemiach niemieckich na północy i zachodzie.',
      ],
      date: 'kwiecień–lipiec 1947',
      where: { name: 'Bieszczady' },
      more: [{
        label: 'Co zostało',
        paras: [
          'Rodziny celowo rozdzielano, żeby nie mogły odtworzyć społeczności. Wiele bieszczadzkich wsi nigdy nie odbudowano i zarosły lasem.',
          'W 2007 roku prezydenci Polski i Ukrainy wspólnie wyrazili ubolewanie z tego powodu.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'earlycw-marshall', type: 'story', era: 'earlycw', y: 1947.45,
      kicker: 'Washington · Europe',
      headline: 'America offers to rebuild Europe. Stalin says no for half of it',
      lines: [
        'The Marshall Plan put about $13 billion into rebuilding Western Europe from 1948.',
        'Poland and Czechoslovakia wanted to join. Moscow told them they couldn’t.',
      ],
      date: '1947–1951',
      where: { name: 'Paris', at: [2.35, 48.86] },
      source: 'Wikipedia: Marshall Plan',
      more: [{
        label: 'A dividing line',
        paras: [
          'The money helped Western Europe recover fast and tied it to the US. The East got the Soviet-run Comecon instead.',
          'In July 1947 Czechoslovakia had already accepted the invitation, then withdrew after Stalin summoned its leaders to Moscow.',
        ],
        facts: [{ k: 'Aid', v: '≈$13 bn' }, { k: 'Years', v: '1948–1951' }, { k: 'Countries', v: '16' }],
      }],
    },
    pl: {
      kicker: 'Waszyngton · Europa',
      headline: 'Ameryka oferuje odbudowę Europy. Stalin odmawia w imieniu jej połowy',
      lines: [
        'Od 1948 roku w ramach planu Marshalla w odbudowę Europy Zachodniej popłynęło około 13 miliardów dolarów.',
        'Polska i Czechosłowacja chciały się przyłączyć. Moskwa im nie pozwoliła.',
      ],
      date: '1947–1951',
      where: { name: 'Paryż' },
      more: [{
        label: 'Linia podziału',
        paras: [
          'Pieniądze pomogły Zachodowi szybko stanąć na nogi i związały go z USA. Wschód dostał w zamian sowiecką RWPG.',
          'W lipcu 1947 roku Czechosłowacja przyjęła już zaproszenie, ale wycofała się, gdy Stalin wezwał jej przywódców do Moskwy.',
        ],
        facts: [{ k: 'Pomoc', v: '≈13 mld $' }, { k: 'Lata', v: '1948–1951' }, { k: 'Kraje', v: '16' }],
      }],
    },
  },
  {
    en: {
      id: 'earlycw-tito-quiz', type: 'quiz', era: 'earlycw', y: 1948.45,
      kicker: 'Quick quiz · The bloc',
      question: 'Which communist country broke with Stalin in 1948 and survived?',
      options: ['Poland', 'Yugoslavia', 'Romania', 'Bulgaria'],
      answer: 1,
      explain: 'Yugoslavia. Its leader Josip Broz Tito had liberated his country largely without Soviet troops and refused to take orders. Stalin expelled Yugoslavia from the Cominform in June 1948 but never invaded.',
      where: { name: 'Belgrade', at: [20.46, 44.82] },
      source: 'Wikipedia: Tito–Stalin split',
    },
    pl: {
      kicker: 'Szybki quiz · Blok',
      question: 'Który kraj komunistyczny zerwał ze Stalinem w 1948 roku i przetrwał?',
      options: ['Polska', 'Jugosławia', 'Rumunia', 'Bułgaria'],
      explain: 'Jugosławia. Jej przywódca Josip Broz Tito wyzwolił kraj w dużej mierze bez Armii Czerwonej i nie chciał słuchać rozkazów. W czerwcu 1948 roku Stalin wyrzucił Jugosławię z Kominformu, ale nigdy jej nie zaatakował.',
      where: { name: 'Belgrad' },
    },
  },
  {
    en: {
      id: 'earlycw-nato-quiz', type: 'quiz', era: 'earlycw', y: 1949.26,
      kicker: 'Quick quiz · NATO',
      question: 'How many countries signed the North Atlantic Treaty in 1949?',
      options: ['5', '12', '20', '30'],
      answer: 1,
      explain: '12: the US, Canada, Britain, France, Belgium, the Netherlands, Luxembourg, Denmark, Norway, Iceland, Italy and Portugal. Article 5 says an attack on one is an attack on all. Poland joined 50 years later, in 1999.',
      where: { name: 'Washington, D.C.', at: [-77.04, 38.9] },
      source: 'Wikipedia: North Atlantic Treaty; NATO',
    },
    pl: {
      kicker: 'Szybki quiz · NATO',
      question: 'Ile państw podpisało Traktat Północnoatlantycki w 1949 roku?',
      options: ['5', '12', '20', '30'],
      explain: '12: USA, Kanada, Wielka Brytania, Francja, Belgia, Holandia, Luksemburg, Dania, Norwegia, Islandia, Włochy i Portugalia. Artykuł 5 mówi, że atak na jednego to atak na wszystkich. Polska weszła do NATO 50 lat później, w 1999 roku.',
      where: { name: 'Waszyngton' },
    },
  },
  {
    en: {
      id: 'earlycw-korea', type: 'story', era: 'earlycw', y: 1950.48,
      kicker: 'Korean peninsula',
      headline: 'The Korean War ends in a truce that is still in force',
      lines: [
        'North Korea, backed by Stalin, invaded the South in June 1950. A US-led UN force pushed it back almost to China, then China sent hundreds of thousands of troops.',
        'After three years the front settled near where it started. An armistice was signed in July 1953. No peace treaty ever followed.',
      ],
      date: '25 June 1950 – 27 July 1953',
      where: { name: 'Panmunjom', at: [126.68, 37.96] },
      source: 'Wikipedia: Korean War; Korean Armistice Agreement; Korean Demilitarized Zone',
      more: [{
        label: 'The line',
        paras: [
          'The Demilitarised Zone, about 4 km wide, still divides the peninsula. It is one of the most heavily armed borders on Earth.',
          'Millions died in the war, most of them Korean civilians.',
        ],
        facts: [{ k: 'Began', v: '25 Jun 1950' }, { k: 'Armistice', v: '27 Jul 1953' }, { k: 'DMZ width', v: '≈4 km' }],
      }],
    },
    pl: {
      kicker: 'Półwysep Koreański',
      headline: 'Wojna koreańska kończy się rozejmem, który obowiązuje do dziś',
      lines: [
        'W czerwcu 1950 roku Korea Północna, ze wsparciem Stalina, napadła na Południe. Siły ONZ pod wodzą USA zepchnęły ją prawie do granicy z Chinami, ale wtedy Chiny wysłały setki tysięcy żołnierzy.',
        'Po trzech latach front ustalił się mniej więcej tam, gdzie się zaczęło. W lipcu 1953 roku podpisano rozejm. Traktatu pokojowego nigdy nie zawarto.',
      ],
      date: '25 czerwca 1950 – 27 lipca 1953',
      where: { name: 'Panmundżom' },
      more: [{
        label: 'Linia',
        paras: [
          'Strefa zdemilitaryzowana, szeroka na około 4 km, do dziś dzieli półwysep. To jedna z najmocniej uzbrojonych granic na świecie.',
          'W wojnie zginęły miliony ludzi, w większości koreańskich cywilów.',
        ],
        facts: [{ k: 'Początek', v: '25 cze 1950' }, { k: 'Rozejm', v: '27 lip 1953' }, { k: 'Szerokość DMZ', v: '≈4 km' }],
      }],
    },
  },
  {
    en: {
      id: 'earlycw-gdr-1953', type: 'story', era: 'earlycw', y: 1953.46,
      kicker: 'East Germany',
      headline: 'Soviet tanks crush the East German uprising',
      lines: [
        'It began with Berlin builders striking against higher work quotas. Within a day protests had spread to hundreds of towns across East Germany.',
        'On 17 June 1953 Soviet tanks rolled in. Dozens of people were killed and thousands arrested.',
      ],
      date: '16–17 June 1953',
      where: { name: 'East Berlin', at: [13.41, 52.52] },
      source: 'Wikipedia: East German uprising of 1953; 1953 Plzeň uprising',
      more: [{
        label: 'The first crack',
        paras: [
          'It came three months after Stalin died and weeks after workers had revolted in Plzeň, Czechoslovakia.',
          'West Germany made 17 June a national holiday until reunification. The East German regime learned to fear its own workers.',
        ],
      }],
    },
    pl: {
      kicker: 'NRD',
      headline: 'Sowieckie czołgi tłumią powstanie w NRD',
      lines: [
        'Zaczęło się od strajku berlińskich budowlańców przeciw podniesieniu norm pracy. W ciągu doby protesty objęły setki miejscowości w całej NRD.',
        '17 czerwca 1953 roku wjechały sowieckie czołgi. Zginęło kilkadziesiąt osób, tysiące aresztowano.',
      ],
      date: '16–17 czerwca 1953',
      where: { name: 'Berlin Wschodni' },
      more: [{
        label: 'Pierwsze pęknięcie',
        paras: [
          'Do buntu doszło trzy miesiące po śmierci Stalina i kilka tygodni po wystąpieniu robotników w czechosłowackim Pilźnie.',
          'RFN aż do zjednoczenia obchodziła 17 czerwca jako święto państwowe. Władze NRD nauczyły się bać własnych robotników.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'earlycw-palace-of-culture', type: 'numbers', era: 'earlycw', y: 1955.55,
      kicker: 'Warsaw',
      value: 237, unit: 'metres',
      headline: 'Height of Warsaw’s Palace of Culture and Science, “a gift from the Soviet people”',
      lines: [
        'Stalin “gave” it to Warsaw. Soviet workers built it in three years, in the same style as Moscow’s seven “Stalin sisters”.',
        'It opened in 1955 and was for decades the tallest building in Poland. Varsovians have been arguing about whether to love it or hate it ever since.',
      ],
      date: '1952–1955',
      where: { name: 'Warsaw', at: [21.0, 52.23] },
      source: 'Wikipedia: Palace of Culture and Science',
      more: [{
        label: 'The old joke',
        paras: [
          'The best view of Warsaw, the joke goes, is from the top of the Palace, because it’s the only place you can’t see the Palace.',
        ],
        facts: [{ k: 'Height', v: '237 m' }, { k: 'Built', v: '1952–1955' }, { k: 'Opened', v: 'Jul 1955' }],
      }],
    },
    pl: {
      kicker: 'Warszawa',
      unit: 'metrów',
      headline: 'Tyle mierzy Pałac Kultury i Nauki, „dar narodu radzieckiego”',
      lines: [
        'Stalin „podarował” go Warszawie. Sowieccy robotnicy zbudowali go w trzy lata, w stylu siedmiu moskiewskich „sióstr Stalina”.',
        'Otwarto go w 1955 roku i przez dziesięciolecia był najwyższym budynkiem w Polsce. Warszawiacy do dziś nie mogą się zdecydować, czy go kochać, czy nienawidzić.',
      ],
      date: '1952–1955',
      where: { name: 'Warszawa' },
      more: [{
        label: 'Stary dowcip',
        paras: [
          'Najładniejszy widok na Warszawę jest z dachu Pałacu Kultury, bo to jedyne miejsce, z którego Pałacu nie widać.',
        ],
        facts: [{ k: 'Wysokość', v: '237 m' }, { k: 'Budowa', v: '1952–1955' }, { k: 'Otwarcie', v: 'lip 1955' }],
      }],
    },
  },
  {
    en: {
      id: 'earlycw-secret-speech', type: 'really', era: 'earlycw', y: 1956.15,
      kicker: 'Moscow · Warsaw',
      claim: 'The West learned about Khrushchev’s secret speech against Stalin through a leak in Warsaw.',
      verdict: 'True',
      date: 'February–April 1956',
      where: { name: 'Warsaw', at: [21.01, 52.23] },
      explain: [
        'In February 1956 Khrushchev denounced Stalin’s crimes at a closed session of the Soviet party congress. Copies went to fraternal parties, including Poland’s.',
        'A Polish journalist, Wiktor Grajewski, saw one at a party office, borrowed it and took it to the Israeli embassy. From there it reached the CIA, and in June 1956 the New York Times.',
      ],
      source: 'Wikipedia: On the Cult of Personality and Its Consequences',
    },
    pl: {
      kicker: 'Moskwa · Warszawa',
      claim: 'Zachód poznał tajny referat Chruszczowa przeciw Stalinowi dzięki przeciekowi z Warszawy.',
      verdict: 'Prawda',
      date: 'luty–kwiecień 1956',
      where: { name: 'Warszawa' },
      explain: [
        'W lutym 1956 roku Chruszczow na zamkniętym posiedzeniu zjazdu partii potępił zbrodnie Stalina. Kopie trafiły do bratnich partii, także do PZPR.',
        'Polski dziennikarz Wiktor Grajewski zobaczył jedną z nich w partyjnym biurze, pożyczył ją i zaniósł do ambasady Izraela. Stamtąd tekst trafił do CIA, a w czerwcu 1956 roku do „New York Timesa”.',
      ],
    },
  },
  {
    en: {
      id: 'earlycw-poznan-1956', type: 'story', era: 'earlycw', y: 1956.49,
      kicker: 'Poznań · Poland',
      headline: '“We want bread!”: Poznań’s workers take to the streets',
      lines: [
        'Workers from the city’s biggest factory marched to demand lower quotas and fair pay. Tens of thousands joined them, then attacked the security police headquarters.',
        'The army was sent in with tanks. At least 57 people were killed, including a 13-year-old boy, Romek Strzałkowski.',
      ],
      date: '28 June 1956',
      where: { name: 'Poznań', at: [16.93, 52.41] },
      source: 'Wikipedia: 1956 Poznań protests',
      more: [{
        label: 'Not for nothing',
        paras: [
          'The communist party first blamed “imperialist agents”. Within months it had to admit the workers had real grievances.',
          'Poznań opened the way to the “Polish October” that autumn.',
        ],
      }],
    },
    pl: {
      kicker: 'Poznań · Polska',
      headline: '„Chcemy chleba!”: robotnicy Poznania wychodzą na ulice',
      lines: [
        'Robotnicy z największego zakładu w mieście ruszyli w pochodzie, żądając niższych norm i uczciwej płacy. Dołączyły do nich dziesiątki tysięcy ludzi, a potem tłum zaatakował siedzibę bezpieki.',
        'Wysłano wojsko z czołgami. Zginęło co najmniej 57 osób, w tym 13-letni Romek Strzałkowski.',
      ],
      date: '28 czerwca 1956',
      where: { name: 'Poznań' },
      more: [{
        label: 'Nie na darmo',
        paras: [
          'Partia najpierw obwiniała „agentów imperializmu”. Po kilku miesiącach musiała przyznać, że robotnicy mieli powody do protestu.',
          'Poznański Czerwiec otworzył drogę do Października ’56.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'earlycw-polish-october', type: 'story', era: 'earlycw', y: 1956.8,
      kicker: 'Warsaw',
      headline: 'The Polish October: Gomułka faces down Khrushchev',
      lines: [
        'Władysław Gomułka, once jailed as a “nationalist”, was brought back to lead the party. Khrushchev flew to Warsaw unannounced, and Soviet troops moved toward the capital.',
        'Gomułka promised Poland would stay communist and in the Warsaw Pact. Khrushchev backed down.',
      ],
      date: '19–21 October 1956',
      where: { name: 'Warsaw', at: [21.01, 52.23] },
      source: 'Wikipedia: Polish October; Władysław Gomułka',
      more: [{
        label: 'What Poland got',
        paras: [
          'Forced collectivisation of farms was dropped, Cardinal Wyszyński was released and censorship eased for a while.',
          'Days later, Hungary tried to go further and was crushed. Poland’s “thaw” survived because it stopped short.',
        ],
      }],
    },
    pl: {
      kicker: 'Warszawa',
      headline: 'Październik ’56: Gomułka stawia czoła Chruszczowowi',
      lines: [
        'Władysław Gomułka, wcześniej więziony jako „odchylenie nacjonalistyczne”, wrócił na czele partii. Chruszczow bez zapowiedzi przyleciał do Warszawy, a sowieckie wojska ruszyły w stronę stolicy.',
        'Gomułka obiecał, że Polska zostanie komunistyczna i w Układzie Warszawskim. Chruszczow ustąpił.',
      ],
      date: '19–21 października 1956',
      where: { name: 'Warszawa' },
      more: [{
        label: 'Co Polska zyskała',
        paras: [
          'Odstąpiono od przymusowej kolektywizacji, z internowania wypuszczono prymasa Wyszyńskiego, a cenzura na jakiś czas zelżała.',
          'Kilka dni później Węgry spróbowały pójść dalej i zostały zmiażdżone. Polska „odwilż” przetrwała, bo zatrzymała się w porę.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'earlycw-hungary-1956', type: 'story', era: 'earlycw', y: 1956.82,
      kicker: 'Budapest',
      headline: 'Hungary rises up, and Soviet tanks come back',
      lines: [
        'A student march in solidarity with Poland turned into a national revolution. Prime Minister Imre Nagy announced Hungary would leave the Warsaw Pact.',
        'On 4 November the Red Army returned in force. About 2,500 Hungarians were killed and some 200,000 fled abroad.',
      ],
      date: '23 October – 10 November 1956',
      where: { name: 'Budapest', at: [19.04, 47.5] },
      source: 'Wikipedia: Hungarian Revolution of 1956; Imre Nagy',
      more: [{
        label: 'The aftermath',
        paras: [
          'Nagy was secretly tried and executed in 1958. The West, busy with the Suez crisis, did nothing.',
          'Poles donated blood for the wounded in Budapest in huge numbers, a gesture Hungarians still remember.',
        ],
        facts: [{ k: 'Killed', v: '≈2,500' }, { k: 'Fled', v: '≈200,000' }, { k: 'Nagy executed', v: '1958' }],
      }],
    },
    pl: {
      kicker: 'Budapeszt',
      headline: 'Węgry powstają, a sowieckie czołgi wracają',
      lines: [
        'Studencki marsz solidarności z Polską zamienił się w rewolucję narodową. Premier Imre Nagy ogłosił, że Węgry wychodzą z Układu Warszawskiego.',
        '4 listopada Armia Czerwona wróciła wielkimi siłami. Zginęło około 2500 Węgrów, a około 200 tysięcy uciekło za granicę.',
      ],
      date: '23 października – 10 listopada 1956',
      where: { name: 'Budapeszt' },
      more: [{
        label: 'Co potem',
        paras: [
          'Nagya potajemnie osądzono i stracono w 1958 roku. Zachód, zajęty kryzysem sueskim, nic nie zrobił.',
          'Polacy masowo oddawali krew dla rannych w Budapeszcie. Węgrzy pamiętają to do dziś.',
        ],
        facts: [{ k: 'Zabici', v: '≈2500' }, { k: 'Uciekło', v: '≈200 tys.' }, { k: 'Egzekucja Nagya', v: '1958' }],
      }],
    },
  },
  {
    en: {
      id: 'earlycw-which-first', type: 'swipe', era: 'earlycw', mode: 'first', y: 1957,
      kicker: 'Which came first?',
      headline: 'The early Cold War: which came first?',
      where: { name: 'Berlin', at: [13.4, 52.52] },
      source: 'Wikipedia: NATO; RDS-1; Korean Armistice Agreement; Warsaw Pact; Hungarian Revolution of 1956; Suez Crisis',
      items: [
        { text: 'Soviet atomic bomb | NATO founded', answer: false, note: 'NATO was founded on 4 April 1949. The first Soviet atomic test came on 29 August 1949.' },
        { text: 'Stalin dies | Korean War armistice', answer: true, note: 'Stalin died on 5 March 1953. The armistice was signed on 27 July 1953.' },
        { text: 'Warsaw Pact | West Germany joins NATO', answer: false, note: 'West Germany joined NATO in early May 1955. The Warsaw Pact was signed days later, on 14 May, partly in response.' },
        { text: 'Hungarian Revolution | Israel invades Sinai', answer: true, note: 'The uprising began on 23 October 1956. Israel invaded Sinai on 29 October. The Suez dispute had begun in July when Egypt nationalised the canal.' },
      ],
    },
    pl: {
      kicker: 'Co było wcześniej?',
      headline: 'Wczesna zimna wojna: co było wcześniej?',
      where: { name: 'Berlin' },
      items: [
        { text: 'Sowiecka bomba atomowa | Powstanie NATO', note: 'NATO powstało 4 kwietnia 1949 roku. Pierwszy sowiecki test atomowy odbył się 29 sierpnia 1949 roku.' },
        { text: 'Śmierć Stalina | Rozejm w Korei', note: 'Stalin zmarł 5 marca 1953 roku. Rozejm podpisano 27 lipca 1953 roku.' },
        { text: 'Układ Warszawski | RFN wchodzi do NATO', note: 'RFN weszła do NATO na początku maja 1955 roku. Układ Warszawski podpisano kilka dni później, 14 maja, po części w odpowiedzi.' },
        { text: 'Rewolucja węgierska | Izrael wkracza na Synaj', note: 'Powstanie na Węgrzech wybuchło 23 października 1956 roku. Izrael wkroczył na Synaj 29 października. Spór o kanał trwał od lipca, gdy Egipt go znacjonalizował.' },
      ],
    },
  },
  {
    en: {
      id: 'earlycw-timeline', type: 'timeline', era: 'earlycw', y: 1958,
      kicker: 'Drag through the early Cold War',
      headline: 'Sixteen years that split the world in two',
      start: 1946.9, end: 1961.9,
      where: { name: 'Berlin', at: [13.4, 52.52] },
      source: 'Wikipedia: Timeline of the Cold War',
      events: [
        { date: '12 Mar 1947', t: 1947.19, title: 'The Truman Doctrine', text: 'America promises to help countries resist communist takeover.' },
        { date: '24 Jun 1948', t: 1948.48, title: 'The Berlin Blockade', text: 'Stalin cuts West Berlin off. The airlift begins.' },
        { date: '4 Apr 1949', t: 1949.26, title: 'NATO is founded', text: 'Twelve Western countries promise to defend each other.' },
        { date: '29 Aug 1949', t: 1949.66, title: 'The Soviet bomb', text: 'The US monopoly on nuclear weapons is over, years earlier than Washington expected.' },
        { date: '25 Jun 1950', t: 1950.48, title: 'War in Korea', text: 'The Cold War turns hot in Asia.' },
        { date: '14 May 1955', t: 1955.37, title: 'The Warsaw Pact', text: 'The Soviet bloc gets its own military alliance, signed in Warsaw.' },
        { date: '4 Oct 1957', t: 1957.76, title: 'Sputnik', text: 'The space race begins, and America panics.' },
        { date: '13 Aug 1961', t: 1961.62, title: 'The Berlin Wall', text: 'The border through Berlin is sealed overnight.' },
      ],
    },
    pl: {
      kicker: 'Wczesna zimna wojna na osi czasu',
      headline: 'Szesnaście lat, które podzieliły świat na pół',
      where: { name: 'Berlin' },
      events: [
        { date: '12 mar 1947', title: 'Doktryna Trumana', text: 'Ameryka obiecuje pomoc krajom, które bronią się przed przejęciem przez komunistów.' },
        { date: '24 cze 1948', title: 'Blokada Berlina', text: 'Stalin odcina Berlin Zachodni. Rusza most powietrzny.' },
        { date: '4 kwi 1949', title: 'Powstaje NATO', text: 'Dwanaście państw Zachodu obiecuje sobie wzajemną obronę.' },
        { date: '29 sie 1949', title: 'Sowiecka bomba', text: 'Amerykański monopol atomowy się kończy, lata wcześniej, niż zakładał Waszyngton.' },
        { date: '25 cze 1950', title: 'Wojna w Korei', text: 'Zimna wojna robi się gorąca w Azji.' },
        { date: '14 maja 1955', title: 'Układ Warszawski', text: 'Blok sowiecki dostaje własny sojusz wojskowy, podpisany w Warszawie.' },
        { date: '4 paź 1957', title: 'Sputnik', text: 'Zaczyna się wyścig kosmiczny, a Ameryka wpada w panikę.' },
        { date: '13 sie 1961', title: 'Mur berliński', text: 'Granica przez Berlin zostaje zamknięta w jedną noc.' },
      ],
    },
  },
  {
    en: {
      id: 'earlycw-tsar-bomba', type: 'numbers', era: 'earlycw', y: 1961.83,
      kicker: 'Novaya Zemlya · Arctic',
      value: 50, unit: 'megatons',
      headline: 'The Tsar Bomba, the largest explosion humans have ever set off',
      lines: [
        'The Soviet hydrogen bomb was over 3,000 times as powerful as the bomb that destroyed Hiroshima.',
        'Its mushroom cloud rose about 60 km into the sky. Windows broke hundreds of kilometres away.',
      ],
      date: '30 October 1961',
      where: { name: 'Novaya Zemlya', at: [54.5, 73.8] },
      source: 'Wikipedia: Tsar Bomba',
      more: [{
        label: 'Half power',
        paras: [
          'It was designed for about 100 megatons. The scientists halved it to reduce fallout and give the plane that dropped it a chance to escape.',
          'It was a show of force, not a usable weapon: too big to deliver against a real target.',
        ],
      }],
    },
    pl: {
      kicker: 'Nowa Ziemia · Arktyka',
      unit: 'megaton',
      headline: 'Car-bomba, największy wybuch, jaki kiedykolwiek wywołali ludzie',
      lines: [
        'Sowiecka bomba wodorowa była ponad 3000 razy silniejsza od bomby, która zniszczyła Hiroszimę.',
        'Grzyb wzniósł się na około 60 km. Szyby pękały setki kilometrów dalej.',
      ],
      date: '30 października 1961',
      where: { name: 'Nowa Ziemia' },
      more: [{
        label: 'Połowa mocy',
        paras: [
          'Zaprojektowano ją na około 100 megaton. Naukowcy zmniejszyli moc o połowę, żeby ograniczyć skażenie i dać szansę ucieczki samolotowi, który ją zrzucił.',
          'To był pokaz siły, a nie broń do użytku: za wielka, żeby ją dostarczyć nad prawdziwy cel.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'earlycw-prc', type: 'story', era: 'earlycw', y: 1949.75,
      kicker: 'Beijing',
      headline: 'Mao proclaims the People’s Republic of China',
      lines: [
        'After years of civil war, the Communists had beaten Chiang Kai-shek’s Nationalists. On 1 October 1949 Mao Zedong proclaimed the new state from the Gate of Heavenly Peace in Beijing.',
        'Chiang’s government withdrew to Taiwan in December. It still calls itself the Republic of China.',
      ],
      date: '1 October 1949',
      where: { name: 'Tiananmen, Beijing', at: [116.39, 39.9] },
      source: 'Wikipedia: Proclamation of the People’s Republic of China; Chinese Civil War; Retreat of the government of the Republic of China to Taiwan',
      more: [{
        label: 'Two Chinas',
        paras: [
          'For over twenty years the government in Taipei held China’s seat at the United Nations. In 1971 the UN gave it to Beijing.',
          'Today only about a dozen countries formally recognise Taiwan.',
        ],
      }],
    },
    pl: {
      kicker: 'Pekin',
      headline: 'Mao proklamuje Chińską Republikę Ludową',
      lines: [
        'Po latach wojny domowej komuniści pokonali nacjonalistów Czang Kaj-szeka. 1 października 1949 roku Mao Zedong ogłosił powstanie nowego państwa z Bramy Niebiańskiego Spokoju w Pekinie.',
        'W grudniu rząd Czanga wycofał się na Tajwan. Do dziś nazywa się Republiką Chińską.',
      ],
      date: '1 października 1949',
      where: { name: 'Tiananmen, Pekin' },
      more: [{
        label: 'Dwa państwa chińskie',
        paras: [
          'Przez ponad dwadzieścia lat chińskie miejsce w ONZ zajmował rząd w Tajpej. W 1971 roku ONZ przekazała je Pekinowi.',
          'Dziś Tajwan formalnie uznaje zaledwie kilkanaście państw.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'earlycw-cuba-chain', type: 'chain', era: 'earlycw', y: 1959,
      kicker: 'Cuba, 1953–1961',
      headline: 'From a failed raid to Fidel Castro’s Havana',
      where: { name: 'Havana', at: [-82.37, 23.11] },
      source: 'Wikipedia: Cuban Revolution; Granma (yacht); United States embargo against Cuba; Bay of Pigs Invasion',
      links: [
        { date: '26 Jul 1953', text: 'Fidel Castro leads an attack on the Moncada barracks against the dictator Fulgencio Batista. It fails, and Castro goes to prison.' },
        { date: 'Dec 1956', text: '82 rebels land from the yacht Granma. Most are killed or captured. The survivors, Castro and Che Guevara among them, escape into the Sierra Maestra.' },
        { date: '1 Jan 1959', text: 'Batista flees the country. A week later Castro rides into Havana.' },
        { date: '1960', text: 'The new government nationalises American-owned businesses. The US cuts its purchases of Cuban sugar and starts an embargo.' },
        { date: 'Apr 1961', text: 'CIA-trained Cuban exiles land at the Bay of Pigs. They are beaten within three days.' },
      ],
    },
    pl: {
      kicker: 'Kuba, 1953–1961',
      headline: 'Od nieudanego ataku do Hawany Fidela Castro',
      where: { name: 'Hawana' },
      links: [
        { date: '26 lip 1953', text: 'Fidel Castro prowadzi atak na koszary Moncada, wymierzony w dyktatora Fulgencia Batistę. Atak się nie udaje, a Castro trafia do więzienia.' },
        { date: 'gru 1956', text: 'Z jachtu Granma ląduje 82 rebeliantów. Większość ginie lub trafia do niewoli. Ocaleni, w tym Castro i Che Guevara, uciekają w góry Sierra Maestra.' },
        { date: '1 sty 1959', text: 'Batista ucieka z kraju. Tydzień później Castro wjeżdża do Hawany.' },
        { date: '1960', text: 'Nowa władza nacjonalizuje amerykańskie firmy. USA ograniczają zakupy kubańskiego cukru i wprowadzają embargo.' },
        { date: 'kwi 1961', text: 'Szkoleni przez CIA kubańscy emigranci lądują w Zatoce Świń. W trzy dni zostają rozbici.' },
      ],
    },
  },
  {
    en: {
      id: 'earlycw-great-leap', type: 'story', era: 'earlycw', y: 1959.5, sober: true,
      kicker: 'China',
      headline: 'The Great Leap Forward and the famine it caused',
      lines: [
        'In 1958 Mao set out to overtake Britain’s steel output within fifteen years. Peasants were herded into giant communes and made to smelt metal in backyard furnaces.',
        'Officials reported invented harvests, and the state took grain that farmers needed to live. Estimates of the famine deaths in 1959–1961 range from about 15 to 55 million.',
      ],
      date: '1958–1962',
      where: { name: 'China', at: [104, 35] },
      source: 'Wikipedia: Great Leap Forward; Great Chinese Famine',
      more: [{
        label: 'Afterwards',
        paras: [
          'Mao handed the post of head of state to Liu Shaoqi in 1959, and others began repairing the damage. For decades the famine was barely discussed in public in China.',
          'A few years later Mao struck back at his critics with the Cultural Revolution.',
        ],
      }],
    },
    pl: {
      kicker: 'Chiny',
      headline: 'Wielki Skok Naprzód i głód, który wywołał',
      lines: [
        'W 1958 roku Mao postanowił w piętnaście lat prześcignąć Wielką Brytanię w produkcji stali. Chłopów spędzono do olbrzymich komun i kazano im wytapiać metal w przydomowych piecach.',
        'Urzędnicy raportowali zmyślone plony, a państwo zabierało zboże potrzebne chłopom do przeżycia. Szacunki ofiar głodu z lat 1959–1961 wahają się od około 15 do 55 milionów.',
      ],
      date: '1958–1962',
      where: { name: 'Chiny' },
      more: [{
        label: 'Potem',
        paras: [
          'W 1959 roku Mao oddał funkcję przewodniczącego ChRL Liu Shaoqiemu, a inni zaczęli naprawiać szkody. Przez dziesięciolecia o głodzie w Chinach publicznie prawie się nie mówiło.',
          'Kilka lat później Mao uderzył w swoich krytyków rewolucją kulturalną.',
        ],
      }],
    },
  },
];
