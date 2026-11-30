import type { Translations } from '../localize';

/**
 * Polish text for every card, keyed by card id. Only words live here: dates as numbers,
 * coordinates, map lines and answers come from the English card, so they can't drift apart.
 * Arrays merge by index (same order as the English card).
 * Number words: EN "trillion" = PL "bilion" (10^12); EN "billion" = PL "miliard".
 */
export const pl: Translations = {
  /* ───────────── I wojna światowa ───────────── */
  'wwi-sarajevo': {
    kicker: 'Sarajewo · Bośnia',
    headline: 'Zamach w Sarajewie: ginie arcyksiążę Franciszek Ferdynand',
    lines: [
      'Następca tronu Austro-Węgier przeżył tego ranka zamach bombowy.',
      'Potem jego kierowca źle skręcił, stanął, żeby zawrócić, a obok akurat stał 19-letni Gawriło Princip.',
    ],
    date: '28 czerwca 1914',
    where: { name: 'Sarajewo' },
    more: [
      {
        label: 'Co się stało',
        paras: [
          'Austro-Węgry zaanektowały Bośnię w 1908 roku. Młodzi bośniaccy nacjonaliści chcieli wyrwać ją spod władzy Wiednia i połączyć z Serbią. Sześciu z nich stanęło na trasie przejazdu arcyksięcia, uzbrojonych z pomocą serbskiej tajnej organizacji Czarna Ręka.',
          'Pierwsza bomba odbiła się od jego samochodu i raniła ludzi w aucie jadącym za nim. Po przyjęciu w ratuszu arcyksiążę postanowił odwiedzić rannych w szpitalu. Nikt nie powiedział kierowcy o zmianie trasy.',
          'Samochód skręcił w złą ulicę i stanął. Princip strzelił dwa razy, zabijając Franciszka Ferdynanda i jego żonę Zofię.',
        ],
      },
      {
        label: 'Fatalna data',
        paras: [
          '28 czerwca to Vidovdan, serbskie święto upamiętniające bitwę na Kosowym Polu z 1389 roku. Habsburski następca tronu paradujący tego dnia po Sarajewie wyglądał na prowokację.',
          'Według habsburskich reguł Zofia nie była mu równa urodzeniem, więc dzieci pary nie miały prawa do tronu. Oficjalne podróże były jedną z niewielu okazji, by pokazać się u jego boku.',
        ],
      },
      {
        label: 'Dlaczego to ważne',
        paras: [
          'Austro-Węgry obwiniły Serbię i wypowiedziały jej wojnę 28 lipca, dokładnie miesiąc później.',
          'Resztę załatwiły sojusze. W ciągu tygodnia w wojnie były też Rosja, Niemcy, Francja i Wielka Brytania.',
        ],
        facts: [
          { k: 'Wiek Principa', v: '19' },
          { k: 'Wyrok', v: '20 lat' },
          { k: 'Zmarł w więzieniu', v: '1918' },
        ],
      },
    ],
  },
  'wwi-truefalse': {
    kicker: 'Prawda czy fałsz',
    headline: 'Wielka Wojna: prawda czy fałsz?',
    where: { name: 'Front zachodni' },
    items: [
      { text: 'W Boże Narodzenie 1914 roku brytyjscy i niemieccy żołnierze spotkali się na ziemi niczyjej i wymieniali się prezentami.', note: 'Prawda. Na niektórych odcinkach frontu wybuchły nieoficjalne rozejmy. Dowódcy dopilnowali, żeby to się nie powtórzyło.' },
      { text: 'Stany Zjednoczone walczyły w tej wojnie od samego początku.', note: 'Fałsz. USA wypowiedziały wojnę Niemcom w kwietniu 1917 roku, prawie trzy lata później.' },
      { text: 'Czołgi po raz pierwszy poszły do boju podczas I wojny światowej.', note: 'Prawda. Brytyjskie czołgi weszły do akcji nad Sommą 15 września 1916 roku.' },
      { text: 'Polska walczyła w I wojnie światowej jako niepodległe państwo.', note: 'Fałsz. Polski nie było na mapie. Polaków wcielano do armii rosyjskiej, niemieckiej i austro-węgierskiej, a czasem walczyli przeciwko sobie.' },
      { text: 'Walki ustały o 11:00, 11 listopada 1918 roku.', note: 'Prawda. Rozejm podpisano około piątej rano, a ludzie ginęli aż do jedenastej.' },
    ],
  },
  'wwi-western-front': {
    kicker: 'Francja · Belgia',
    headline: 'Cztery lata na froncie zachodnim',
    where: { name: 'Verdun' },
    frames: [
      { label: 'Koniec 1914', caption: 'Niemiecki marsz na Paryż zostaje zatrzymany nad Marną. Obie strony okopują się od kanału La Manche po Szwajcarię.' },
      { label: 'Wiosna 1917', caption: 'Niemcy cofają się na krótszą, umocnioną Linię Hindenburga. Po prawie trzech latach front niemal stoi w miejscu.' },
      { label: 'Lipiec 1918', caption: 'Ostatnia desperacka próba Niemiec, ofensywa wiosenna, wbija się głęboko w stronę Amiens i z powrotem nad Marnę.' },
      { label: '11 lis 1918', caption: 'Aliancka ofensywa stu dni spycha Niemców w stronę ich granicy. Działa milkną o 11:00.' },
    ],
    more: [
      {
        label: 'Dlaczego front stał',
        paras: [
          'Karabiny maszynowe, drut kolczasty i artyleria sprawiały, że bronić się było dużo łatwiej niż atakować. Szarża przez ziemię niczyją zwykle oznaczała wejście pod krzyżowy ogień.',
          'Bitwy pod Verdun i nad Sommą trwały miesiącami i kosztowały setki tysięcy zabitych i rannych w zamian za kilka kilometrów błota.',
        ],
        facts: [
          { k: 'Długość frontu', v: '≈700 km' },
          { k: 'Verdun', v: '10 miesięcy' },
          { k: 'Somma', v: '4,5 miesiąca' },
        ],
      },
      {
        label: 'Co przełamało pat',
        paras: [
          'Do 1918 roku alianci nauczyli się łączyć artylerię, piechotę, czołgi i lotnictwo w jeden plan, a z Ameryki przypływały setki tysięcy świeżych żołnierzy.',
          'Niemcom, po nieudanej ofensywie wiosennej, brakowało żywności i ludzi, żeby uzupełnić straty. Generałowie powiedzieli cesarzowi, że wojna jest przegrana.',
        ],
      },
    ],
  },

  /* ───────────── Dwudziestolecie i Wielki Kryzys ───────────── */
  'interwar-vistula': {
    kicker: 'Warszawa · Polska',
    headline: 'Polska zatrzymuje Armię Czerwoną pod Warszawą',
    lines: [
      'Dwa lata po powrocie Polski na mapę Armia Czerwona stała u bram stolicy. Lenin liczył, że poniesie rewolucję dalej na zachód, do Niemiec.',
      'Józef Piłsudski uderzył na sowiecką flankę od południa. W ciągu kilku dni Armia Czerwona była w odwrocie.',
    ],
    date: '12–25 sierpnia 1920',
    where: { name: 'Warszawa' },
    more: [
      {
        label: 'Co się stało',
        paras: [
          'Polacy nazywają to Cudem nad Wisłą. 16 sierpnia polskie oddziały zgrupowane na południe od miasta uderzyły na północ, w lukę za plecami sowieckich armii.',
          'Polscy kryptolodzy złamali szyfry radiowe Armii Czerwonej, więc dowódcy czytali sowieckie rozkazy.',
        ],
      },
      {
        label: 'Dlaczego to ważne',
        paras: [
          'Pokój ryski z marca 1921 roku ustalił wschodnią granicę Polski aż do 1939 roku.',
          'Zatrzymał też sowiecki marsz w głąb Europy Środkowej na całe pokolenie.',
        ],
        facts: [
          { k: 'Bitwa', v: 'sie 1920' },
          { k: 'Pokój ryski', v: 'mar 1921' },
          { k: 'Granica przetrwała', v: 'do 1939' },
        ],
      },
    ],
  },
  'interwar-hyperinflation': {
    kicker: 'Republika Weimarska',
    unit: 'biliona marek',
    headline: 'Tyle kosztował w Niemczech jeden dolar',
    lines: [
      'W 1914 roku dolar kosztował 4,2 marki. Te same cyfry. Dwanaście zer więcej.',
      'Ceny rosły tak szybko, że ludzie wydawali wypłatę w chwili, w której ją dostali.',
    ],
    date: 'listopad 1923',
    where: { name: 'Berlin' },
    more: [
      {
        label: 'Jak do tego doszło',
        paras: [
          'Niemcy sfinansowały I wojnę światową głównie z pożyczek, a po niej musiały płacić ogromne reparacje.',
          'W styczniu 1923 roku, po zaległych spłatach, Francja i Belgia zajęły Zagłębie Ruhry, przemysłowe serce Niemiec. Rząd płacił strajkującym robotnikom, drukując pieniądze.',
        ],
      },
      {
        label: 'Jak to się skończyło',
        paras: [
          'W listopadzie 1923 roku weszła nowa waluta, rentenmarka. Jedna rentenmarka była warta bilion starych marek.',
          'Ceny uspokoiły się niemal z dnia na dzień. Ale ludzie, którzy oszczędzali całe życie, stracili wszystko, i wielu z nich już nigdy nie zaufało Republice.',
        ],
        facts: [
          { k: '1914', v: '4,2 marki/$' },
          { k: 'Lis 1923', v: '4,2 biliona' },
          { k: 'Rentenmarka', v: '= 1 bilion' },
        ],
      },
    ],
  },
  'interwar-no-majority': {
    kicker: 'Republika Weimarska',
    claim: 'Hitler nigdy nie zdobył większości w wolnych wyborach.',
    verdict: 'Prawda',
    date: '30 stycznia 1933',
    where: { name: 'Berlin' },
    explain: [
      'Najlepszy wynik nazistów w wolnych wyborach to 37,3%, w lipcu 1932 roku.',
      'Kanclerzem został, bo mianował go prezydent Hindenburg. Konserwatywni politycy byli pewni, że zdołają go kontrolować.',
      'Niecałe dwa miesiące później ustawa o pełnomocnictwach pozwoliła mu stanowić prawo bez parlamentu.',
    ],
    more: [
      {
        label: 'Siedem tygodni',
        paras: [
          '27 lutego 1933 roku spłonął gmach Reichstagu. Następnego dnia dekret zawiesił podstawowe prawa obywatelskie, a przywódców komunistów zaczęto aresztować.',
          'W marcowych wyborach, przeprowadzonych w atmosferze zastraszania, naziści i tak zdobyli tylko 43,9%.',
          '23 marca ustawa o pełnomocnictwach przeszła stosunkiem 444 do 94 głosów. Przeciw głosowali tylko socjaldemokraci; komunistyczni posłowie byli już aresztowani albo uciekli.',
        ],
        facts: [
          { k: 'Lipiec 1932', v: '37,3%' },
          { k: 'Marzec 1933', v: '43,9%' },
          { k: 'Jedna partia', v: 'lip 1933' },
        ],
      },
    ],
  },

  /* ───────────── II wojna światowa ───────────── */
  'wwii-westerplatte': {
    kicker: 'Westerplatte · Gdańsk',
    headline: 'Niemcy napadają na Polskę. Wybucha II wojna światowa',
    lines: [
      'O 4:45 niemiecki pancernik Schleswig-Holstein otworzył ogień do Westerplatte, polskiej składnicy wojskowej na skrawku lądu w gdańskim porcie.',
      'Tego samego ranka niemieckie wojska przekroczyły granice Polski.',
    ],
    date: '1 września 1939',
    where: { name: 'Westerplatte, Gdańsk' },
    more: [
      {
        label: 'Co się stało',
        paras: [
          'Po I wojnie światowej Gdańsk stał się Wolnym Miastem pod opieką Ligi Narodów. Polska mogła utrzymywać tam niewielką składnicę wojskową, na Westerplatte.',
          'Schleswig-Holstein wpłynął do portu tydzień wcześniej z oficjalną „kurtuazyjną wizytą”. Potem otworzył ogień niemal z przyłożenia.',
          'Około 200 polskich żołnierzy pod dowództwem majora Henryka Sucharskiego miało wytrzymać 12 godzin. Bronili się siedem dni.',
        ],
      },
      {
        label: 'Dlaczego to ważne',
        paras: [
          'Wielka Brytania i Francja wypowiedziały Niemcom wojnę 3 września.',
          '17 września Związek Sowiecki napadł na Polskę od wschodu, zgodnie z tajnym porozumieniem zawartym z Hitlerem miesiąc wcześniej. Na początku października Polska była okupowana i podzielona między oba państwa.',
        ],
        facts: [
          { k: 'Obrońcy', v: '≈200' },
          { k: 'Obrona', v: '7 dni' },
          { k: 'Atak ZSRR', v: '17 wrz 1939' },
        ],
      },
    ],
  },
  'wwii-timeline': {
    kicker: 'Przeciągnij przez wojnę',
    headline: 'Sześć lat na jednym suwaku',
    events: [
      { date: '1 wrz 1939', title: 'Niemcy napadają na Polskę', text: 'Dwa dni później Wielka Brytania i Francja wypowiadają wojnę.' },
      { date: '17 wrz 1939', title: 'ZSRR atakuje od wschodu', text: 'Polska zostaje rozebrana na mocy paktu Ribbentrop–Mołotow.' },
      { date: '22 cze 1940', title: 'Francja kapituluje', text: 'Sześć tygodni walk. Wielka Brytania zostaje na zachodzie sama.' },
      { date: '22 cze 1941', title: 'Niemcy atakują ZSRR', text: 'Operacja Barbarossa: największa inwazja w historii.' },
      { date: '7 gru 1941', title: 'Japonia atakuje Pearl Harbor', text: 'Stany Zjednoczone przystępują do wojny.' },
      { date: '2 lut 1943', title: 'Niemcy kapitulują pod Stalingradem', text: 'Punkt zwrotny na wschodzie.' },
      { date: '6 cze 1944', title: 'D-Day', text: 'Alianci lądują w Normandii.' },
      { date: '1 sie 1944', title: 'Wybucha Powstanie Warszawskie', text: 'Armia Krajowa walczy 63 dni, sama.' },
      { date: '8 maja 1945', title: 'Niemcy kapitulują', text: 'Koniec wojny w Europie.' },
      { date: '6 i 9 sie 1945', title: 'Hiroszima i Nagasaki', text: 'Jedyne użycie broni jądrowej w wojnie.' },
      { date: '2 wrz 1945', title: 'Japonia podpisuje kapitulację', text: 'Wojna się kończy.' },
    ],
    more: [
      {
        label: 'Dwie wojny w jednej',
        paras: [
          'W Europie Niemcy i ich sojusznicy walczyli z Wielką Brytanią, Związkiem Sowieckim, Stanami Zjednoczonymi i wieloma innymi. W Azji i na Pacyfiku Japonia walczyła z Chinami od 1937 roku, a od 1941 także z USA i Wielką Brytanią.',
          'Obie wojny w pełni połączyły się dopiero po Pearl Harbor, gdy 11 grudnia 1941 roku Niemcy wypowiedziały wojnę Stanom Zjednoczonym.',
        ],
        facts: [
          { k: 'W Europie', v: '5 lat 8 mies.' },
          { k: 'USA w wojnie', v: '3 lata 9 mies.' },
          { k: 'Koniec', v: '2 wrz 1945' },
        ],
      },
    ],
  },
  'wwii-atom-quiz': {
    kicker: 'Szybki quiz',
    question: 'Na które miasto zrzucono pierwszą bombę atomową użytą w wojnie?',
    options: ['Nagasaki', 'Hiroszima', 'Tokio', 'Kokura'],
    explain: 'Na Hiroszimę, 6 sierpnia 1945 roku. Trzy dni później druga bomba miała spaść na Kokurę, ale miasto zasłaniały dym i chmury, więc samolot poleciał do Nagasaki.',
    where: { name: 'Hiroszima' },
    more: [
      {
        label: 'Co było dalej',
        paras: [
          'Związek Sowiecki wypowiedział Japonii wojnę 8 sierpnia, a następnego dnia wkroczył do Mandżurii.',
          'Japonia ogłosiła kapitulację 15 sierpnia i podpisała ją 2 września 1945 roku.',
          'Szacunki liczby ofiar bardzo się różnią. Do końca 1945 roku obie bomby zabiły od 150 000 do 246 000 ludzi, w większości cywilów.',
        ],
      },
    ],
  },

  /* ───────────── Wczesna zimna wojna ───────────── */
  'earlycw-airlift': {
    kicker: 'Berlin',
    unit: 'miliona ton',
    headline: 'Tyle przywiózł do Berlina Zachodniego most powietrzny',
    lines: [
      'W czerwcu 1948 roku Sowieci odcięli wszystkie drogi, tory i kanały prowadzące do Berlina Zachodniego. Żywności w mieście starczało na około pięć tygodni.',
      'Amerykanie i Brytyjczycy przywozili więc wszystko samolotami: mąkę, mleko w proszku, leki, a przede wszystkim węgiel.',
    ],
    date: 'czerwiec 1948 – wrzesień 1949',
    where: { name: 'Tempelhof, Berlin' },
    more: [
      {
        label: 'Jak to działało',
        paras: [
          'Samoloty lądowały według ścisłego rozkładu, dniem i nocą. Pewnego dnia w kwietniu 1949 roku, nazwanego Wielkanocną Paradą, załogi wykonały 1398 lotów.',
          'Sowieci znieśli blokadę 12 maja 1949 roku. Loty trwały do września, żeby zgromadzić zapasy.',
        ],
      },
      {
        label: 'Dlaczego to ważne',
        paras: [
          'To był pierwszy wielki kryzys zimnej wojny, i nikt nie oddał ani jednego strzału.',
          'Na dobre podzielił Niemcy: RFN powstała w maju 1949 roku, NRD w październiku.',
        ],
        facts: [
          { k: 'Blokada', v: '11 miesięcy' },
          { k: 'Rekordowy dzień', v: '1398 lotów' },
          { k: 'Koniec blokady', v: '12 maja 1949' },
        ],
      },
    ],
  },
  'earlycw-space-race': {
    kicker: 'Wyścig kosmiczny',
    headline: 'Od piszczącej kulki do Księżyca w 12 lat',
    where: { name: 'Bajkonur, Kazachstan' },
    links: [
      { date: '4 paź 1957', text: 'ZSRR wystrzeliwuje Sputnika 1, pierwszego sztucznego satelitę. Amerykanie łapią jego piszczenie we własnych radiach.' },
      { date: '29 lip 1958', text: 'Zaniepokojone Stany Zjednoczone tworzą NASA.' },
      { date: '12 kwi 1961', text: 'Jurij Gagarin zostaje pierwszym człowiekiem w kosmosie. Kolejny sowiecki rekord.' },
      { date: '25 maja 1961', text: 'Kennedy prosi Kongres o zobowiązanie: człowiek na Księżycu przed końcem dekady.' },
      { date: '20 lip 1969', text: 'Apollo 11 ląduje. Neil Armstrong i Buzz Aldrin chodzą po Księżycu.' },
    ],
    more: [
      {
        label: 'Czemu piszczenie przerażało',
        paras: [
          'Sputnik poleciał na rakiecie R-7, pierwszym na świecie międzykontynentalnym pocisku balistycznym. Rakieta, która wynosi satelitę na orbitę, może też zrzucić głowicę na inny kontynent.',
          'Miesiąc później Sputnik 2 wyniósł na orbitę psa, Łajkę.',
        ],
        facts: [
          { k: 'Masa Sputnika', v: '83,6 kg' },
          { k: 'Jedno okrążenie', v: '96 min' },
          { k: 'Nadawał przez', v: '21 dni' },
        ],
      },
    ],
  },

  /* ───────────── Dekolonizacja ───────────── */
  'decol-ghana-quiz': {
    kicker: 'Szybki quiz · Złote Wybrzeże',
    question: 'W 1957 roku Złote Wybrzeże stało się niepodległą Ghaną. Kto je do tego doprowadził?',
    explain: 'Kwame Nkrumah. Ghana uzyskała niepodległość 6 marca 1957 roku jako jedna z pierwszych kolonii na południe od Sahary. Kenyatta stanął potem na czele Kenii, Lumumba Konga, a Nyerere Tanganiki.',
    where: { name: 'Akra, Ghana' },
    more: [
      {
        label: 'Jak tego dokonał',
        paras: [
          'Partia Konwencji Ludowej Nkrumaha organizowała strajki i bojkoty pod hasłem „Samorząd teraz”. Brytyjczycy wsadzili go do więzienia w 1950 roku.',
          'Jego partia wygrała wybory w 1951 roku, kiedy on wciąż siedział. Brytyjczycy go wypuścili i powierzyli mu kierowanie pracami rządu.',
        ],
        facts: [
          { k: 'Niepodległość', v: '6 mar 1957' },
          { k: 'Dawna nazwa', v: 'Złote Wybrzeże' },
          { k: 'Kolonizator', v: 'Wlk. Brytania' },
        ],
      },
    ],
  },
  'decol-year-of-africa': {
    kicker: 'Rok Afryki',
    unit: 'nowych państw',
    headline: 'Tyle afrykańskich państw uzyskało niepodległość w 1960 roku',
    lines: [
      'Czternaście z nich było koloniami francuskimi. Pozostałe to Nigeria, Kongo Belgijskie i Somalia.',
      'W ciągu jednego roku mapa Afryki zmieniła się bardziej niż przez pół wieku wcześniej.',
    ],
    date: '1960',
    where: { name: 'Afryka' },
    more: [
      {
        label: 'Dlaczego naraz',
        paras: [
          'Wielka Brytania i Francja wyszły z II wojny światowej bez pieniędzy, a wojna w Algierii pokazała Francji, ile może kosztować trzymanie się kolonii.',
          'Ruchy niepodległościowe urosły w siłę, a oba supermocarstwa, każde z własnych powodów, sprzeciwiały się staremu kolonializmowi.',
        ],
        facts: [
          { k: 'Byłe kolonie Francji', v: '14' },
          { k: 'Najludniejsza', v: 'Nigeria' },
          { k: 'Pierwszy w 1960', v: 'Kamerun' },
        ],
      },
    ],
  },

  /* ───────────── Lata 60. i 70. ───────────── */
  'sixties-cuba-timeline': {
    kicker: 'Przeciągnij przez kryzys',
    headline: 'Trzynaście dni w październiku 1962',
    ticks: [
      { label: '14' }, { label: '16' }, { label: '18' }, { label: '20' },
      { label: '22' }, { label: '24' }, { label: '26' }, { label: '28 paź' },
    ],
    where: { name: 'Kuba' },
    events: [
      { date: '14 paź', title: 'Samolot szpiegowski fotografuje Kubę', text: 'Amerykański U-2 przelatuje nad wyspą i wraca ze zdjęciami sowieckich wyrzutni rakiet.' },
      { date: '16 paź', title: 'Kennedy widzi zdjęcia', text: 'Ze 150 km od Florydy rakiety doleciałyby do Waszyngtonu w kilka minut. Zaczyna się trzynaście dni.' },
      { date: '22 paź', title: 'Kennedy w telewizji', text: 'Mówi Amerykanom o rakietach i ogłasza morską „kwarantannę” Kuby.' },
      { date: '24 paź', title: 'Kwarantanna wchodzi w życie', text: 'Sowieckie statki płynące na Kubę zwalniają albo zawracają.' },
      { date: '26 paź', title: 'Chruszczow proponuje układ', text: 'Wycofa rakiety, jeśli USA obiecają, że nigdy nie zaatakują Kuby.' },
      { date: '27 paź', title: 'Czarna sobota', text: 'Nad Kubą zostaje zestrzelony U-2. Ginie pilot, major Rudolf Anderson.' },
      { date: '27 paź', title: 'Torpeda, której nikt nie odpalił', text: 'Atakowani amerykańskimi bombami głębinowymi oficerowie sowieckiego okrętu podwodnego spierają się o odpalenie torpedy jądrowej. Wasilij Archipow się nie zgadza.' },
      { date: '28 paź', title: 'Rakiety wracają do domu', text: 'Chruszczow ogłasza w radiu, że rakiety zostaną wywiezione.' },
    ],
    more: [
      {
        label: 'Tajna połowa układu',
        paras: [
          'Publicznie USA obiecały tylko, że nie zaatakują Kuby. Prywatnie brat prezydenta, Robert Kennedy, zgodził się, że amerykańskie rakiety Jupiter znikną z Turcji.',
          'Zniknęły do kwietnia 1963 roku. W tym samym roku Waszyngton i Moskwa uruchomiły „gorącą linię”, żeby kolejny kryzys nie zależał od listów i komunikatów radiowych.',
        ],
        facts: [
          { k: 'Kryzys', v: '13 dni' },
          { k: 'Jupitery wycofane', v: 'kwi 1963' },
          { k: 'Gorąca linia', v: '1963' },
        ],
      },
    ],
  },
  'sixties-apollo-memory': {
    kicker: 'Apollo 11',
    claim: 'Komputer, który wylądował z ludźmi na Księżycu, miał około 4 KB pamięci roboczej.',
    verdict: 'Prawda',
    date: '20 lipca 1969',
    where: { name: 'Przylądek Kennedy’ego, Floryda' },
    explain: [
      'Komputer naprowadzania Apollo miał 2048 słów pamięci zapisywalnej, czyli mniej więcej 4 kilobajty. Programy siedziały w około 72 KB „pamięci linowej”: drutach ręcznie przewlekanych przez magnetyczne pierścienie.',
      'Podczas lądowania wyświetlał alarmy 1202, bo był przeciążony. Oprogramowanie porzucało mniej ważne zadania i leciało dalej.',
    ],
    more: [
      {
        label: 'Dla skali',
        paras: [
          'Telefon z 6 GB pamięci ma ponad milion razy więcej pamięci roboczej niż komputer, który poleciał na Księżyc.',
          'To i tak było ogromne osiągnięcie: jeden z pierwszych komputerów na układach scalonych, na tyle mały, że zmieścił się w statku kosmicznym.',
        ],
        facts: [
          { k: 'Zapisywalna', v: '≈4 KB' },
          { k: 'Stała', v: '≈72 KB' },
          { k: 'Masa', v: '≈32 kg' },
        ],
      },
    ],
  },

  /* ───────────── Schyłek zimnej wojny i rok 1989 ───────────── */
  'latecw-gdansk': {
    kicker: 'Stocznia im. Lenina · Gdańsk',
    headline: 'Strajk w stoczni rodzi Solidarność',
    lines: [
      'Komunistyczna Polska zwolniła suwnicową Annę Walentynowicz pięć miesięcy przed emeryturą.',
      'Jej koledzy przerwali pracę. Dwa tygodnie później władza podpisała coś niesłychanego w bloku sowieckim: zgodę na wolne związki zawodowe.',
    ],
    date: '14–31 sierpnia 1980',
    where: { name: 'Stocznia Gdańska' },
    more: [
      {
        label: 'Co się stało',
        paras: [
          'Strajk zaczął się 14 sierpnia 1980 roku. Lech Wałęsa, elektryk zwolniony ze stoczni w 1976 roku, przeskoczył przez płot, dołączył do strajkujących i stanął na ich czele.',
          'Strajki rozlały się po całym Wybrzeżu. Międzyzakładowy Komitet Strajkowy spisał 21 postulatów, a pierwszym były wolne związki zawodowe, niezależne od partii.',
          '31 sierpnia rząd ustąpił i podpisał porozumienie sierpniowe.',
        ],
      },
      {
        label: 'Dlaczego to ważne',
        paras: [
          'Solidarność urosła do około 10 milionów członków, mniej więcej jednej trzeciej Polaków w wieku produkcyjnym.',
          'Władza zdławiła ją stanem wojennym w grudniu 1981 roku. Ale w 1989 roku musiała usiąść z Solidarnością przy Okrągłym Stole, i tam skończył się komunizm w Polsce.',
        ],
        facts: [
          { k: 'Postulaty', v: '21' },
          { k: 'Członkowie', v: '≈10 mln' },
          { k: 'Nobel Wałęsy', v: '1983' },
        ],
      },
    ],
  },
  'latecw-senate-quiz': {
    kicker: 'Szybki quiz · Polska 1989',
    question: 'Wybory w czerwcu 1989 roku były tylko częściowo wolne. Ile ze 100 mandatów w Senacie zdobyła Solidarność?',
    explain: '99. Ostatni mandat przypadł niezależnemu biznesmenowi. W Sejmie do wolnej rywalizacji dopuszczono tylko 35% miejsc, a Solidarność zdobyła każde z nich.',
    where: { name: 'Warszawa' },
    more: [
      {
        label: 'Jak do tego doszło',
        paras: [
          'Strajki w 1988 roku zmusiły władzę do rozmów. Od lutego do kwietnia 1989 roku komuniści i Solidarność negocjowali przy Okrągłym Stole w Warszawie.',
          'Umowa: zalegalizować Solidarność, utworzyć wolno wybierany Senat i otworzyć 35% Sejmu na wolną rywalizację.',
        ],
      },
      {
        label: 'Co było dalej',
        paras: [
          'Głosowanie odbyło się 4 czerwca 1989 roku, tego samego dnia, gdy chińskie wojsko stłumiło protesty na placu Tiananmen.',
          'W sierpniu premierem został Tadeusz Mazowiecki, pierwszy niekomunistyczny szef rządu w bloku sowieckim od ponad czterdziestu lat. Jesienią reżimy w Europie Środkowej padały jeden po drugim.',
        ],
        facts: [
          { k: 'Okrągły Stół', v: 'lut–kwi 1989' },
          { k: 'Wybory', v: '4 czerwca 1989' },
          { k: 'Mazowiecki premierem', v: 'sie 1989' },
        ],
      },
    ],
  },

  /* ───────────── Lata 90. ───────────── */
  'nineties-web': {
    kicker: 'CERN · Genewa',
    headline: 'CERN oddaje światu sieć WWW za darmo',
    lines: [
      'Tim Berners-Lee wymyślił WWW w CERN-ie, laboratorium fizyki cząstek pod Genewą, żeby naukowcy mogli dzielić się dokumentami.',
      'W 1993 roku CERN przekazał oprogramowanie WWW do domeny publicznej. Każdy mógł na nim budować, nie płacąc ani grosza.',
    ],
    date: '30 kwietnia 1993',
    where: { name: 'CERN, Genewa' },
    more: [
      {
        label: 'Co się stało',
        paras: [
          'W marcu 1989 roku Berners-Lee napisał propozycję systemu powiązanych dokumentów. Jego szef, Mike Sendall, dopisał na okładce: „Vague but exciting”, czyli „mgliste, ale ekscytujące”.',
          'Pierwsza strona internetowa, info.cern.ch, ruszyła w 1991 roku. Wyjaśniała, czym jest WWW i jak zrobić własne strony.',
        ],
      },
      {
        label: 'Dlaczego „za darmo” wygrało',
        paras: [
          'WWW miało konkurentów. W 1993 roku Uniwersytet Minnesoty zapowiedział, że może pobierać opłaty licencyjne za swój system, Gopher. Programiści zrozumieli aluzję.',
          'Ponieważ korzystanie z WWW i budowanie na nim nic nie kosztowało, to ono wygrało. W ciągu kilku lat połknęło prawie wszystko inne w sieci.',
        ],
        facts: [
          { k: 'Propozycja', v: 'mar 1989' },
          { k: 'Pierwsza strona', v: '1991' },
          { k: 'Za darmo', v: '30 kwi 1993' },
        ],
      },
    ],
  },
  'nineties-which-first': {
    kicker: 'Co było pierwsze?',
    headline: 'Lata 90.: co było pierwsze?',
    items: [
      { text: 'Upadek muru berlińskiego | Rozpad ZSRR', note: 'Mur upadł 9 listopada 1989 roku. Związek Sowiecki rozwiązano 26 grudnia 1991 roku.' },
      { text: 'Powstaje Google | Rodzi się owca Dolly', note: 'Dolly, pierwszy sklonowany ssak, urodziła się w lipcu 1996 roku. Google założono we wrześniu 1998 roku.' },
      { text: 'Traktat z Maastricht | Tunel pod La Manche', note: 'Traktat, który powołał Unię Europejską, podpisano w lutym 1992 roku. Tunel otwarto w maju 1994 roku.' },
      { text: 'Polska w NATO | Porozumienie wielkopiątkowe', note: 'Porozumienie wielkopiątkowe podpisano w kwietniu 1998 roku. Polska, Czechy i Węgry weszły do NATO w marcu 1999 roku.' },
    ],
  },

  /* ───────────── 11 września i lata 2000. ───────────── */
  'noughties-iphone': {
    kicker: 'San Francisco',
    claim: 'Pierwszy iPhone nie miał App Store.',
    verdict: 'Prawda',
    date: 'czerwiec 2007',
    where: { name: 'San Francisco' },
    explain: [
      'Wszedł do sprzedaży w czerwcu 2007 roku z zamkniętym zestawem aplikacji Apple. Programistom kazano tworzyć aplikacje internetowe.',
      'App Store otworzył się w lipcu 2008 roku, rok później, z około 500 aplikacjami.',
    ],
    more: [
      {
        label: 'Czego jeszcze mu brakowało',
        paras: [
          'Nie miał 3G, modułu GPS, kopiowania i wklejania ani nagrywania wideo. Działał w wolniejszej sieci EDGE operatora AT&T.',
          'I tak się sprzedawał. Telefon, iPod i prawdziwa przeglądarka na jednym ekranie dotykowym w zupełności wystarczyły.',
        ],
        facts: [
          { k: 'Premiera', v: 'sty 2007' },
          { k: 'W sprzedaży', v: 'cze 2007' },
          { k: 'App Store', v: 'lip 2008' },
        ],
      },
    ],
  },
  'noughties-eu-quiz': {
    kicker: 'Szybki quiz · Europa',
    question: 'W którym roku Polska weszła do Unii Europejskiej?',
    explain: 'W 2004, 1 maja, razem z dziewięcioma innymi krajami. To było największe rozszerzenie w historii UE. W 1999 roku Polska weszła do NATO.',
    where: { name: 'Warszawa' },
    more: [
      {
        label: 'Kto wszedł tego dnia',
        paras: [
          'Cypr, Czechy, Estonia, Litwa, Łotwa, Malta, Polska, Słowacja, Słowenia i Węgry.',
          'Siedem z tych dziesięciu krajów piętnaście lat wcześniej należało do bloku sowieckiego, a trzy z nich były częścią samego ZSRR. Słowenia była częścią Jugosławii.',
        ],
        facts: [
          { k: 'Data', v: '1 maja 2004' },
          { k: 'Nowi członkowie', v: '10' },
          { k: 'Polacy na „tak”', v: '77%' },
        ],
      },
    ],
  },

  /* ───────────── Kryzys 2008 ───────────── */
  'crash-lehman': {
    kicker: 'Wall Street · Nowy Jork',
    headline: 'Upada Lehman Brothers, a panika obiega świat',
    lines: [
      '158-letni bank inwestycyjny ogłosił upadłość z aktywami wartymi 639 miliardów dolarów. Nic tak dużego nigdy wcześniej nie zbankrutowało w Ameryce.',
      'Banki z dnia na dzień przestały sobie ufać, a kredyt zamarł na całym świecie.',
    ],
    date: '15 września 2008',
    where: { name: 'Nowy Jork' },
    more: [
      {
        label: 'Jak do tego doszło',
        paras: [
          'Ceny domów w USA szybowały. Banki dawały kredyty hipoteczne ludziom, którzy ledwo mogli je spłacać, a potem pakowały je w obligacje i sprzedawały na cały świat.',
          'Gdy ceny domów spadły, te obligacje stały się toksyczne i nikt nie wiedział, kto ile ich ma. Lehman pożyczył mnóstwo pieniędzy, żeby je kupować.',
          'Nie znalazł się kupiec, a rząd USA odmówił ratunku.',
        ],
      },
      {
        label: 'Kolejne dni',
        paras: [
          'Następnego dnia rząd uratował ubezpieczeniowego giganta AIG pożyczką w wysokości 85 miliardów dolarów.',
          '3 października Kongres zatwierdził 700 miliardów dolarów na ratowanie banków. Na dużą część świata przyszła recesja.',
        ],
        facts: [
          { k: 'Aktywa', v: '639 mld $' },
          { k: 'Założony', v: '1850' },
          { k: 'Ratunek dla banków', v: '700 mld $' },
        ],
      },
    ],
  },
  'crash-green-island': {
    kicker: 'Polska · 2009',
    claim: 'Polska była jedyną gospodarką UE, która w 2009 roku urosła.',
    verdict: 'Prawda',
    where: { name: 'Polska' },
    explain: [
      'Gospodarki wszystkich pozostałych członków UE w tym roku się skurczyły. Polska urosła.',
      'Na unijnej mapie PKB była jedyną zieloną plamą, a rząd z dumą nazywał Polskę „zieloną wyspą”.',
    ],
    more: [
      {
        label: 'Dlaczego Polska',
        paras: [
          'Jej gospodarka bardziej opierała się na wydatkach Polaków niż na eksporcie, więc załamanie światowego handlu uderzyło w nią słabiej.',
          'Złoty mocno stracił, przez co polskie towary stały się tańsze za granicą, a unijne fundusze napędzały budowę dróg i kolei.',
          'Polskie banki pożyczały też ostrożniej niż wiele banków na Zachodzie.',
        ],
      },
    ],
  },

  /* ───────────── Od 2010 do dziś ───────────── */
  'today-brexit': {
    kicker: 'Wielka Brytania',
    unit: '% za wyjściem',
    headline: 'Referendum w sprawie brexitu',
    lines: [
      'Przy frekwencji 72,2% Wielka Brytania zagłosowała za wyjściem z Unii Europejskiej.',
      'Anglia i Walia głosowały za wyjściem. Szkocja i Irlandia Północna za pozostaniem.',
    ],
    date: '23 czerwca 2016',
    where: { name: 'Londyn' },
    more: [
      {
        label: 'Liczby',
        paras: [
          'Za wyjściem głosowało około 17,4 miliona ludzi, za pozostaniem 16,1 miliona: różnica mniej więcej 1,3 miliona.',
          'Premier David Cameron, który zarządził referendum i namawiał do pozostania, następnego ranka ogłosił rezygnację.',
        ],
        facts: [
          { k: 'Wyjście', v: '51,9%' },
          { k: 'Pozostanie', v: '48,1%' },
          { k: 'Wyjście z UE', v: '31 sty 2020' },
        ],
      },
    ],
  },
  'today-crimea-quiz': {
    kicker: 'Szybki quiz · Ukraina',
    question: 'W którym roku Rosja zaanektowała Krym?',
    explain: 'W 2014. W lutym i marcu rosyjscy żołnierze bez oznaczeń zajęli półwysep, a „referendum” przeprowadzone pod okupacją posłużyło za uzasadnienie aneksji. Większość świata nigdy jej nie uznała.',
    where: { name: 'Krym' },
    more: [
      {
        label: 'Co było dalej',
        paras: [
          'W ciągu kilku tygodni w Donbasie, na wschodzie Ukrainy, wybuchły walki między ukraińskim wojskiem a wspieranymi przez Rosję separatystami.',
          '24 lutego 2022 roku Rosja rozpoczęła pełnoskalową inwazję na Ukrainę.',
        ],
        facts: [
          { k: 'Aneksja', v: 'mar 2014' },
          { k: 'Wojna w Donbasie', v: 'od 2014' },
          { k: 'Pełna inwazja', v: '24 lut 2022' },
        ],
      },
    ],
  },
};
