import type { Translations } from '../localize';

/**
 * Polish text for the original cards, keyed by card id. Only words live here: dates as numbers,
 * coordinates, map lines and answers come from the English card, so they can't drift apart.
 * Arrays merge by index (same order as the English card).
 * Number words: EN "trillion" = PL "bilion" (10^12); EN "billion" = PL "miliard".
 * Newer cards keep their Polish next to the English, in the *.more.ts era files.
 */
export const pl: Translations = {
  /* ───────────── I wojna światowa ───────────── */
  'wwi-sarajevo': {
    kicker: 'Sarajewo · Bośnia',
    headline: 'Zamach w Sarajewie: ginie arcyksiążę Franciszek Ferdynand',
    lines: [
      'Rano następca tronu Austro-Węgier wyszedł cało z zamachu bombowego.',
      'Niedługo potem jego kierowca pomylił drogę i zatrzymał się, żeby zawrócić. Tuż obok stał 19-letni Gawriło Princip.',
    ],
    date: '28 czerwca 1914',
    where: { name: 'Sarajewo' },
    more: [
      {
        label: 'Co się stało',
        paras: [
          'Austro-Węgry zaanektowały Bośnię w 1908 roku. Młodzi bośniaccy nacjonaliści chcieli wyrwać ją spod władzy Wiednia i połączyć z Serbią. Sześciu z nich, uzbrojonych przy pomocy serbskiej tajnej organizacji Czarna Ręka, czekało na trasie przejazdu arcyksięcia.',
          'Pierwsza bomba odbiła się od jego samochodu i raniła ludzi w aucie jadącym z tyłu. Po przyjęciu w ratuszu arcyksiążę postanowił odwiedzić rannych w szpitalu. Kierowcy nikt nie powiedział o zmianie trasy.',
          'Samochód skręcił w niewłaściwą ulicę i stanął. Princip strzelił dwa razy. Zginęli Franciszek Ferdynand i jego żona Zofia.',
        ],
      },
      {
        label: 'Pechowa data',
        paras: [
          '28 czerwca to Vidovdan, serbskie święto upamiętniające bitwę na Kosowym Polu z 1389 roku. Przejazd habsburskiego następcy tronu przez Sarajewo akurat tego dnia odebrano jako prowokację.',
          'Według zasad dworu Zofia była niższa rangą od Franciszka Ferdynanda, więc ich dzieci nie mogły dziedziczyć tronu. Podczas wizyt wojskowych mogła występować u jego boku.',
        ],
      },
      {
        label: 'Dlaczego to ważne',
        paras: [
          'Austro-Węgry obwiniły Serbię i wypowiedziały jej wojnę 28 lipca, równo miesiąc później.',
          'Resztę załatwiły sojusze. W ciągu tygodnia walczyły już Rosja, Niemcy, Francja i Wielka Brytania.',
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
      { text: 'W Boże Narodzenie 1914 roku brytyjscy i niemieccy żołnierze spotkali się na ziemi niczyjej i wymienili się prezentami.', note: 'Prawda. Na części frontu doszło do nieoficjalnych rozejmów. Rok później w kilku miejscach powtórzyły się mimo zakazów.' },
      { text: 'Stany Zjednoczone walczyły od samego początku wojny.', note: 'Fałsz. USA wypowiedziały wojnę Niemcom dopiero w kwietniu 1917 roku, prawie trzy lata później.' },
      { text: 'Czołgi pierwszy raz poszły do boju w czasie I wojny światowej.', note: 'Prawda. Brytyjskie czołgi weszły do akcji nad Sommą 15 września 1916 roku.' },
      { text: 'Polska walczyła w I wojnie światowej jako niepodległe państwo.', note: 'Fałsz. Polski nie było na mapie. Polaków wcielano do armii rosyjskiej, niemieckiej i austro-węgierskiej, i zdarzało się, że strzelali do siebie nawzajem.' },
      { text: 'Na froncie zachodnim rozejm wszedł w życie 11 listopada 1918 roku o jedenastej rano.', note: 'Prawda. Rozejm podpisano około piątej, a żołnierze ginęli jeszcze do jedenastej.' },
    ],
  },
  'wwi-western-front': {
    kicker: 'Francja · Belgia',
    headline: 'Cztery lata na froncie zachodnim',
    where: { name: 'Verdun' },
    frames: [
      { label: 'Koniec 1914', caption: 'Niemiecki marsz na Paryż zostaje zatrzymany nad Marną. Obie strony okopują się od kanału La Manche aż po Szwajcarię.' },
      { label: 'Wiosna 1917', caption: 'Niemcy cofają się na krótszą, umocnioną Linię Hindenburga. Po prawie trzech latach front niemal się nie przesunął.' },
      { label: 'Lipiec 1918', caption: 'Ostatnia desperacka próba Niemiec, ofensywa wiosenna, wybija głębokie wyłomy w stronę Amiens i znów dochodzi nad Marnę.' },
      { label: '11 lis 1918', caption: 'Ofensywa stu dni spycha Niemców ku ich granicy. O jedenastej milkną działa.' },
    ],
    more: [
      {
        label: 'Dlaczego front stał',
        paras: [
          'Karabiny maszynowe, drut kolczasty i artyleria sprawiały, że bronić się było o wiele łatwiej niż atakować. Atak przez ziemię niczyją zwykle kończył się w krzyżowym ogniu.',
          'Bitwy pod Verdun i nad Sommą ciągnęły się miesiącami. Pochłonęły setki tysięcy zabitych i rannych, a zdobywano w nich kilka kilometrów błota.',
        ],
        facts: [
          { k: 'Długość frontu', v: '≈700 km' },
          { k: 'Verdun', v: '10 miesięcy' },
          { k: 'Somma', v: '4,5 miesiąca' },
        ],
      },
      {
        label: 'Co przełamało impas',
        paras: [
          'Do 1918 roku alianci nauczyli się łączyć artylerię, piechotę, czołgi i lotnictwo w jeden plan, a z Ameryki płynęły setki tysięcy świeżych żołnierzy.',
          'Po nieudanej ofensywie wiosennej Niemcom brakowało żywności i ludzi, a strat nie było czym uzupełnić. Generałowie oznajmili cesarzowi, że wojna jest przegrana.',
        ],
      },
    ],
  },

  /* ───────────── Dwudziestolecie i Wielki Kryzys ───────────── */
  'interwar-vistula': {
    kicker: 'Warszawa · Polska',
    headline: 'Polska zatrzymuje Armię Czerwoną pod Warszawą',
    lines: [
      'Niecałe dwa lata po odzyskaniu niepodległości Armia Czerwona stanęła u bram Warszawy. Lenin liczył, że stąd poniesie rewolucję dalej, do Niemiec.',
      'Józef Piłsudski uderzył z południa w bok sowieckich armii. Po kilku dniach Armia Czerwona cofała się w nieładzie.',
    ],
    date: '12–25 sierpnia 1920',
    where: { name: 'Warszawa' },
    more: [
      {
        label: 'Co się stało',
        paras: [
          'To właśnie Cud nad Wisłą. 16 sierpnia oddziały zebrane nad Wieprzem uderzyły na północ, na tyły sowieckich armii.',
          'Polscy kryptolodzy złamali szyfry radiowe Armii Czerwonej, więc polskie dowództwo czytało sowieckie rozkazy na bieżąco.',
        ],
      },
      {
        label: 'Dlaczego to ważne',
        paras: [
          'Pokój ryski z marca 1921 roku wyznaczył wschodnią granicę Polski aż do 1939 roku.',
          'A sowiecki marsz na Europę Środkową odsunął się o całe pokolenie.',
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
      'Ceny rosły tak szybko, że pensję wydawało się od razu, zanim straciła wartość.',
    ],
    date: 'listopad 1923',
    where: { name: 'Berlin' },
    more: [
      {
        label: 'Jak do tego doszło',
        paras: [
          'Niemcy sfinansowały I wojnę światową głównie z pożyczek, a po niej musiały płacić ogromne reparacje.',
          'W styczniu 1923 roku, gdy Niemcy zalegały ze spłatami, Francja i Belgia zajęły Zagłębie Ruhry, przemysłowe serce kraju. Rząd płacił strajkującym robotnikom pieniędzmi prosto z drukarni.',
        ],
      },
      {
        label: 'Jak to się skończyło',
        paras: [
          'W listopadzie 1923 roku weszła nowa waluta, rentenmarka. Jedna rentenmarka była warta bilion starych marek.',
          'Ceny niemal z dnia na dzień przestały szaleć. Ale ci, którzy oszczędzali całe życie, zostali z niczym, i wielu z nich nigdy już nie zaufało Republice.',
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
      'Kanclerzem mianował go prezydent Hindenburg. Konserwatyści byli przekonani, że będą nim sterować.',
      'Niecałe dwa miesiące później ustawa o pełnomocnictwach pozwoliła mu stanowić prawo bez parlamentu.',
    ],
    more: [
      {
        label: 'Siedem tygodni',
        paras: [
          '27 lutego 1933 roku spłonął gmach Reichstagu. Następnego dnia dekret zawiesił podstawowe swobody obywatelskie i ruszyły aresztowania komunistów.',
          'W marcowych wyborach, w atmosferze zastraszania, naziści i tak zdobyli tylko 43,9%.',
          '23 marca Reichstag przyjął ustawę o pełnomocnictwach 444 głosami przeciw 94. Przeciw byli tylko socjaldemokraci. Komunistyczni posłowie siedzieli już w aresztach albo się ukrywali.',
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
      'O 4:45 pancernik Schleswig-Holstein otworzył ogień do Westerplatte, polskiej składnicy wojskowej na półwyspie w gdańskim porcie.',
      'Tego samego ranka niemieckie wojska przekroczyły polskie granice.',
    ],
    date: '1 września 1939',
    where: { name: 'Westerplatte, Gdańsk' },
    more: [
      {
        label: 'Co się stało',
        paras: [
          'Po I wojnie światowej Gdańsk został Wolnym Miastem pod opieką Ligi Narodów. Polska miała prawo trzymać tam niewielką składnicę wojskową, właśnie na Westerplatte.',
          'Schleswig-Holstein wpłynął do portu tydzień wcześniej, rzekomo z kurtuazyjną wizytą. Potem otworzył ogień niemal z przyłożenia.',
          'Około 200 polskich żołnierzy pod dowództwem majora Henryka Sucharskiego miało wytrzymać 12 godzin. Bronili się siedem dni.',
        ],
      },
      {
        label: 'Dlaczego to ważne',
        paras: [
          'Wielka Brytania i Francja wypowiedziały Niemcom wojnę 3 września.',
          '17 września od wschodu uderzył Związek Sowiecki, zgodnie z tajnym porozumieniem zawartym z Hitlerem miesiąc wcześniej. Na początku października Polska była już okupowana i podzielona między dwóch najeźdźców.',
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
    kicker: 'Wojna na osi czasu',
    headline: 'Sześć lat na jednym suwaku',
    events: [
      { date: '1 wrz 1939', title: 'Niemcy napadają na Polskę', text: 'Dwa dni później Wielka Brytania i Francja wypowiadają wojnę.' },
      { date: '17 wrz 1939', title: 'ZSRR uderza od wschodu', text: 'Zgodnie z paktem Ribbentrop–Mołotow Polska zostaje podzielona.' },
      { date: '22 cze 1940', title: 'Francja podpisuje rozejm', text: 'Po sześciu tygodniach walk Francja zawiera rozejm z Niemcami. Wielka Brytania, jej sojusznicy ze Wspólnoty Narodów i Wolni Francuzi walczą dalej.' },
      { date: '22 cze 1941', title: 'Niemcy atakują ZSRR', text: 'Operacja Barbarossa: największa inwazja w historii.' },
      { date: '7 gru 1941', title: 'Japonia atakuje Pearl Harbor', text: 'Stany Zjednoczone przystępują do wojny.' },
      { date: '2 lut 1943', title: 'Niemcy kapitulują pod Stalingradem', text: 'Punkt zwrotny na wschodzie.' },
      { date: '6 cze 1944', title: 'D-Day', text: 'Alianci lądują w Normandii.' },
      { date: '1 sie 1944', title: 'Wybucha Powstanie Warszawskie', text: 'Armia Krajowa prowadzi walkę przez 63 dni przy ograniczonej pomocy z zewnątrz.' },
      { date: '8 maja 1945', title: 'Niemcy kapitulują', text: 'Koniec wojny w Europie.' },
      { date: '6 i 9 sie 1945', title: 'Hiroszima i Nagasaki', text: 'Jedyny raz, gdy w wojnie użyto broni jądrowej.' },
      { date: '2 wrz 1945', title: 'Japonia podpisuje kapitulację', text: 'Koniec II wojny światowej.' },
    ],
    more: [
      {
        label: 'Dwie wojny w jednej',
        paras: [
          'W Europie Niemcy i ich sojusznicy walczyli z Wielką Brytanią, Związkiem Sowieckim, Stanami Zjednoczonymi i wieloma innymi. W Azji Japonia walczyła z Chinami od 1937 roku, a od 1941 także z USA i Wielką Brytanią.',
          'Oba konflikty zlały się w jedną wojnę dopiero po Pearl Harbor, gdy 11 grudnia 1941 roku Niemcy wypowiedziały wojnę Stanom Zjednoczonym.',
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
    explain: 'Na Hiroszimę, 6 sierpnia 1945 roku. Trzy dni później druga bomba miała spaść na Kokurę, ale miasto zasłaniały dym i chmury, więc samolot poleciał nad Nagasaki.',
    where: { name: 'Hiroszima' },
    more: [
      {
        label: 'Co było dalej',
        paras: [
          'Związek Sowiecki wypowiedział Japonii wojnę 8 sierpnia, a następnego dnia wkroczył do Mandżurii.',
          'Japonia ogłosiła kapitulację 15 sierpnia i podpisała ją 2 września 1945 roku.',
          'Szacunki liczby ofiar bardzo się różnią. Do końca 1945 roku obie bomby zabiły od 150 do 246 tysięcy ludzi, w większości cywilów.',
        ],
      },
    ],
  },

  /* ───────────── Wczesna zimna wojna ───────────── */
  'earlycw-airlift': {
    kicker: 'Berlin',
    unit: 'mln ton',
    headline: 'Tyle przywiózł do Berlina Zachodniego most powietrzny',
    lines: [
      'W czerwcu 1948 roku Sowieci odcięli wszystkie drogi, tory i kanały prowadzące do Berlina Zachodniego. Żywności starczyłoby na jakieś pięć tygodni.',
      'Amerykanie i Brytyjczycy zaczęli więc dowozić wszystko samolotami: mąkę, mleko w proszku, leki, a przede wszystkim węgiel.',
    ],
    date: 'czerwiec 1948 – wrzesień 1949',
    where: { name: 'Tempelhof, Berlin' },
    more: [
      {
        label: 'Jak to działało',
        paras: [
          'Samoloty lądowały dniem i nocą, według sztywnego rozkładu. W kwietniu 1949 roku, podczas tak zwanej Wielkanocnej Parady, załogi wykonały w ciągu doby 1398 lotów.',
          'Sowieci znieśli blokadę 12 maja 1949 roku. Samoloty latały jeszcze do września, żeby zrobić zapasy.',
        ],
      },
      {
        label: 'Dlaczego to ważne',
        paras: [
          'To był pierwszy wielki kryzys zimnej wojny, i nie padł w nim ani jeden strzał.',
          'W 1949 roku powstały dwa państwa niemieckie: w maju RFN, a w październiku NRD. Niemcy zjednoczyły się w 1990 roku.',
        ],
        facts: [
          { k: 'Blokada', v: '11 miesięcy' },
          { k: 'Rekordowa doba', v: '1398 lotów' },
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
      { date: '4 paź 1957', text: 'ZSRR wystrzeliwuje Sputnika 1, pierwszego sztucznego satelitę. Jego „bip-bip” Amerykanie łapią we własnych radioodbiornikach.' },
      { date: '29 lip 1958', text: 'Wystraszone USA powołują NASA.' },
      { date: '12 kwi 1961', text: 'Jurij Gagarin zostaje pierwszym człowiekiem w kosmosie. Znowu Sowieci są pierwsi.' },
      { date: '25 maja 1961', text: 'Kennedy prosi Kongres o pieniądze i wyznacza cel: człowiek na Księżycu przed końcem dekady.' },
      { date: '20 lip 1969', text: 'Apollo 11 ląduje. Kilka godzin później Armstrong i Aldrin stają na Księżycu. Według czasu uniwersalnego jest już 21 lipca.' },
    ],
    more: [
      {
        label: 'Dlaczego to „bip” przerażało',
        paras: [
          'Sputnik poleciał na rakiecie R-7, pierwszym na świecie międzykontynentalnym pocisku balistycznym. Skoro rakieta wynosi satelitę na orbitę, doniesie też głowicę na drugi kontynent.',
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
    question: 'W 1957 roku Złote Wybrzeże stało się niepodległą Ghaną. Kto poprowadził ją do niepodległości?',
    explain: 'Kwame Nkrumah. Ghana stała się niepodległa 6 marca 1957 roku, jako jedna z pierwszych kolonii na południe od Sahary. Kenyatta stanął potem na czele Kenii, Lumumba Konga, a Nyerere Tanganiki.',
    where: { name: 'Akra, Ghana' },
    more: [
      {
        label: 'Jak tego dokonał',
        paras: [
          'Partia Konwencji Ludowej Nkrumaha organizowała strajki i bojkoty pod hasłem „Samorząd teraz”. W 1950 roku Brytyjczycy wsadzili go do więzienia.',
          'Jego partia wygrała wybory w 1951 roku, gdy on sam wciąż siedział. Brytyjczycy go wypuścili i powierzyli mu kierowanie pracami rządu.',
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
      'Czternaście z nich podlegało wcześniej administracji francuskiej. Pozostałe to Nigeria, Kongo Belgijskie i Somalia.',
      'W ciągu jednego roku mapa Afryki zmieniła się bardziej niż przez pół wieku wcześniej.',
    ],
    date: '1960',
    where: { name: 'Afryka' },
    more: [
      {
        label: 'Dlaczego naraz',
        paras: [
          'Wielka Brytania i Francja wyszły z II wojny światowej zrujnowane finansowo, a wojna w Algierii pokazała Francji, ile może kosztować trzymanie się kolonii.',
          'Ruchy niepodległościowe rosły w siłę, a oba supermocarstwa, każde z innych powodów, były przeciwne staremu kolonializmowi.',
        ],
        facts: [
          { k: 'Pod zarządem Francji', v: '14' },
          { k: 'Najludniejsza', v: 'Nigeria' },
          { k: 'Pierwszy w 1960', v: 'Kamerun' },
        ],
      },
    ],
  },

  /* ───────────── Lata 60. i 70. ───────────── */
  'sixties-cuba-timeline': {
    kicker: 'Kryzys dzień po dniu',
    headline: 'Trzynaście dni w październiku 1962',
    ticks: [
      { label: '14' }, { label: '16' }, { label: '18' }, { label: '20' },
      { label: '22' }, { label: '24' }, { label: '26' }, { label: '28 paź' },
    ],
    where: { name: 'Kuba' },
    events: [
      { date: '14 paź', title: 'Samolot szpiegowski nad Kubą', text: 'Amerykański U-2 przelatuje nad wyspą i wraca ze zdjęciami sowieckich wyrzutni rakiet.' },
      { date: '16 paź', title: 'Kennedy widzi zdjęcia', text: 'Rakiety 150 km od Florydy doleciałyby do Waszyngtonu w kilka minut. Zaczyna się trzynaście dni grozy.' },
      { date: '22 paź', title: 'Kennedy w telewizji', text: 'Ujawnia Amerykanom sprawę rakiet i ogłasza morską „kwarantannę” Kuby.' },
      { date: '24 paź', title: 'Kwarantanna wchodzi w życie', text: 'Sowieckie statki płynące na Kubę zwalniają albo zawracają.' },
      { date: '26 paź', title: 'Chruszczow proponuje układ', text: 'Wycofa rakiety, jeśli USA obiecają, że nigdy nie zaatakują Kuby.' },
      { date: '27 paź', title: 'Czarna sobota', text: 'Nad Kubą zostaje zestrzelony U-2. Ginie pilot, major Rudolf Anderson.' },
      { date: '27 paź', title: 'Torpeda, której nikt nie odpalił', text: 'Na sowieckim okręcie podwodnym, nękanym amerykańskimi bombami głębinowymi, oficerowie kłócą się o odpalenie torpedy z głowicą jądrową. Wasilij Archipow mówi „nie”.' },
      { date: '28 paź', title: 'Rakiety wracają do domu', text: 'Chruszczow ogłasza w radiu, że rakiety zostaną wywiezione.' },
    ],
    more: [
      {
        label: 'Tajna połowa umowy',
        paras: [
          'Publicznie USA obiecały tylko, że nie zaatakują Kuby. Po cichu brat prezydenta, Robert Kennedy, zgodził się wycofać amerykańskie rakiety Jupiter z Turcji.',
          'Zniknęły stamtąd do kwietnia 1963 roku. W tym samym roku Waszyngton i Moskwa uruchomiły „gorącą linię”, żeby następny kryzys nie zależał od listów i komunikatów radiowych.',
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
    claim: 'Komputer, który posadził ludzi na Księżycu, miał około 4 KB pamięci roboczej.',
    verdict: 'Prawda',
    date: '20 lipca 1969',
    where: { name: 'Przylądek Kennedy’ego, Floryda' },
    explain: [
      'Komputer pokładowy Apollo miał 2048 słów pamięci zapisywalnej, czyli mniej więcej 4 kilobajty. Programy zapisano w około 72 KB tak zwanej pamięci linowej: drucików ręcznie przeplatanych przez magnetyczne rdzenie.',
      'Podczas lądowania wyświetlał alarmy 1202, bo był przeciążony. Oprogramowanie odrzucało mniej ważne zadania i robiło swoje dalej.',
    ],
    more: [
      {
        label: 'Dla porównania',
        paras: [
          'Telefon z 6 GB pamięci ma jej ponad milion razy więcej niż komputer, który poleciał na Księżyc.',
          'A i tak było to wielkie osiągnięcie: jeden z pierwszych komputerów na układach scalonych, na tyle mały, że zmieścił się w statku kosmicznym.',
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
    headline: 'Strajk w stoczni, z którego rodzi się Solidarność',
    lines: [
      'Władze PRL wyrzuciły z pracy suwnicową Annę Walentynowicz na pięć miesięcy przed emeryturą.',
      'Stocznia stanęła. Dwa tygodnie później władza podpisała coś niesłychanego w bloku sowieckim: zgodę na niezależne związki zawodowe.',
    ],
    date: '14–31 sierpnia 1980',
    where: { name: 'Stocznia Gdańska' },
    more: [
      {
        label: 'Co się stało',
        paras: [
          'Strajk zaczął się 14 sierpnia 1980 roku. Lech Wałęsa, elektryk wyrzucony ze stoczni w 1976 roku, przeskoczył przez płot i stanął na czele strajku.',
          'Strajki rozlały się po całym Wybrzeżu. Międzyzakładowy Komitet Strajkowy spisał 21 postulatów, a pierwszym była zgoda na wolne związki zawodowe, niezależne od partii.',
          '31 sierpnia władza ustąpiła i podpisała porozumienie gdańskie.',
        ],
      },
      {
        label: 'Dlaczego to ważne',
        paras: [
          'Solidarność wkrótce liczyła około 10 milionów członków, mniej więcej jedną trzecią Polaków w wieku produkcyjnym.',
          'Władza zdławiła ją stanem wojennym w grudniu 1981 roku. Ale w 1989 roku musiała usiąść z Solidarnością przy Okrągłym Stole, i od tego zaczął się koniec komunizmu w Polsce.',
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
    explain: '99. Ostatni mandat wziął niezależny biznesmen. W Sejmie w wolnej walce do zdobycia było tylko 35% miejsc, a Solidarność zdobyła wszystkie.',
    where: { name: 'Warszawa' },
    more: [
      {
        label: 'Jak do tego doszło',
        paras: [
          'Strajki w 1988 roku zmusiły władzę do rozmów. Od lutego do kwietnia 1989 roku komuniści i Solidarność negocjowali przy Okrągłym Stole w Warszawie.',
          'Ustalenia: legalizacja Solidarności, w pełni wolne wybory do nowego Senatu i 35% wolnych miejsc w Sejmie.',
        ],
      },
      {
        label: 'Co było dalej',
        paras: [
          'Pierwsza tura odbyła się 4 czerwca 1989 roku, gdy w Pekinie wojsko tłumiło protesty. Druga tura przypadła na 18 czerwca.',
          'W sierpniu premierem został Tadeusz Mazowiecki, pierwszy niekomunistyczny szef rządu w bloku sowieckim od ponad 40 lat. Jesienią komunistyczne reżimy w regionie padały jak kostki domina.',
        ],
        facts: [
          { k: 'Okrągły Stół', v: 'lut–kwi 1989' },
          { k: 'Wybory', v: '4 i 18 czerwca 1989' },
          { k: 'Mazowiecki premierem', v: 'sie 1989' },
        ],
      },
    ],
  },

  /* ───────────── Lata 90. ───────────── */
  'nineties-web': {
    kicker: 'CERN · Genewa',
    headline: 'CERN oddaje światu WWW za darmo',
    lines: [
      'Tim Berners-Lee wymyślił WWW w CERN-ie, laboratorium fizyki cząstek pod Genewą, żeby naukowcy mogli łatwo dzielić się dokumentami.',
      'W 1993 roku CERN przekazał oprogramowanie WWW do domeny publicznej. Każdy mógł na nim budować, nie płacąc ani grosza.',
    ],
    date: '30 kwietnia 1993',
    where: { name: 'CERN, Genewa' },
    more: [
      {
        label: 'Co się stało',
        paras: [
          'W marcu 1989 roku Berners-Lee przedstawił propozycję systemu dokumentów połączonych odnośnikami. Jego szef, Mike Sendall, dopisał na okładce: „Vague but exciting”, czyli „mgliste, ale ekscytujące”.',
          'Pierwsza strona WWW, info.cern.ch, działała w CERN już pod koniec 1990 roku. Berners-Lee ogłosił powstanie WWW w internecie w sierpniu 1991 roku.',
        ],
      },
      {
        label: 'Dlaczego „za darmo” wygrało',
        paras: [
          'WWW miało konkurentów. W 1993 roku Uniwersytet Minnesoty zapowiedział, że może pobierać opłaty licencyjne za swój system, Gopher. Programiści szybko zrozumieli, co się święci.',
          'WWW nic nie kosztowało, więc wygrało. W kilka lat zepchnęło konkurencję w niebyt.',
        ],
        facts: [
          { k: 'Propozycja', v: 'mar 1989' },
          { k: 'Pierwsza strona', v: '1990' },
          { k: 'Za darmo', v: '30 kwi 1993' },
        ],
      },
    ],
  },
  'nineties-which-first': {
    where: { name: 'Maastricht' },
    kicker: 'Co było wcześniej?',
    headline: 'Lata 90.: co było wcześniej?',
    items: [
      { text: 'Upadek muru berlińskiego | Rozpad ZSRR', note: 'Mur upadł 9 listopada 1989 roku. Związek Sowiecki przestał istnieć 26 grudnia 1991 roku.' },
      { text: 'Powstaje Google | Rodzi się owca Dolly', note: 'Dolly, pierwszy ssak sklonowany z komórki dorosłego osobnika, przyszła na świat w lipcu 1996 roku. Google założono we wrześniu 1998 roku.' },
      { text: 'Traktat z Maastricht | Tunel pod La Manche', note: 'Traktat, który powołał Unię Europejską, podpisano w lutym 1992 roku. Tunel otwarto w maju 1994 roku.' },
      { text: 'Polska w NATO | Porozumienie wielkopiątkowe', note: 'Porozumienie wielkopiątkowe podpisano w kwietniu 1998 roku. Polska, Czechy i Węgry weszły do NATO w marcu 1999 roku.' },
    ],
  },

  /* ───────────── 11 września i lata 2000. ───────────── */
  'noughties-iphone': {
    kicker: 'San Francisco',
    claim: 'Pierwszy iPhone nie miał sklepu App Store.',
    verdict: 'Prawda',
    date: 'czerwiec 2007',
    where: { name: 'San Francisco' },
    explain: [
      'Trafił do sprzedaży w czerwcu 2007 roku z zestawem aplikacji od Apple i niczym więcej. Programistom kazano pisać aplikacje webowe.',
      'App Store ruszył dopiero w lipcu 2008 roku, z około 500 aplikacjami.',
    ],
    more: [
      {
        label: 'Czego jeszcze mu brakowało',
        paras: [
          'Nie miał 3G, modułu GPS, kopiowania i wklejania ani nagrywania wideo. Działał w wolniejszej sieci EDGE operatora AT&T.',
          'I tak schodził jak ciepłe bułeczki. Telefon, iPod i prawdziwa przeglądarka na jednym ekranie dotykowym w zupełności wystarczyły.',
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
    explain: '1 maja 2004 roku, razem z dziewięcioma innymi krajami. To największe rozszerzenie w historii UE. A 1999 to rok wejścia Polski do NATO.',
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
    headline: 'Upadek Lehman Brothers. Panika ogarnia świat',
    lines: [
      '158-letni bank inwestycyjny ogłosił upadłość z aktywami wartymi 639 miliardów dolarów. Tak wielkiego bankructwa Ameryka jeszcze nie widziała.',
      'Banki z dnia na dzień przestały sobie ufać, a rynek kredytów na całym świecie zamarł.',
    ],
    date: '15 września 2008',
    where: { name: 'Nowy Jork' },
    more: [
      {
        label: 'Jak do tego doszło',
        paras: [
          'Ceny domów w USA szybowały. Banki dawały kredyty hipoteczne ludziom, którzy ledwo mogli je spłacać, a potem pakowały je w obligacje i sprzedawały na cały świat.',
          'Gdy ceny domów spadły, te obligacje stały się toksyczne i nikt nie wiedział, kto ile ich ma. Lehman kupował je masowo za pożyczone pieniądze.',
          'Nie znalazł się nikt chętny do przejęcia banku, a rząd USA odmówił ratunku.',
        ],
      },
      {
        label: 'Kolejne dni',
        paras: [
          'Następnego dnia rząd uratował ubezpieczeniowego giganta AIG pożyczką w wysokości 85 miliardów dolarów.',
          '3 października Kongres przyznał 700 miliardów dolarów na ratowanie banków. Recesja dotknęła dużą część świata.',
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
    claim: 'W 2009 roku Polska była jedynym krajem UE, którego gospodarka urosła.',
    verdict: 'Prawda',
    where: { name: 'Polska' },
    explain: [
      'PKB wszystkich pozostałych państw Unii w tym roku spadł. Polski wzrósł.',
      'Na unijnej mapie wzrostu była jedyną zieloną plamą, a rząd z dumą nazywał Polskę „zieloną wyspą”.',
    ],
    more: [
      {
        label: 'Dlaczego Polska',
        paras: [
          'Gospodarka opierała się bardziej na tym, co Polacy kupowali w kraju, niż na eksporcie, więc załamanie światowego handlu uderzyło w nią słabiej.',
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
          'Za wyjściem głosowało około 17,4 miliona osób, za pozostaniem 16,1 miliona. Różnica: mniej więcej 1,3 miliona.',
          'David Cameron, który popierał pozostanie w UE, następnego ranka zapowiedział dymisję. Ze stanowiska premiera odszedł w lipcu.',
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
    explain: 'W 2014. W lutym i marcu rosyjscy żołnierze bez oznaczeń zajęli półwysep, a „referendum” przeprowadzone pod okupacją posłużyło za pretekst do aneksji. Większość świata nigdy jej nie uznała.',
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
