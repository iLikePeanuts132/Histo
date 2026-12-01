import type { Bi } from '../../localize';

export const ninetiesMore: Bi[] = [
  {
    en: {
      id: 'nineties-shock-therapy', type: 'story', era: 'nineties', y: 1990.0,
      kicker: 'Warsaw',
      headline: 'Poland swallows “shock therapy” in one go',
      lines: [
        'In 1989 prices were rising by hundreds of percent a year and shop shelves were empty. On 1 January 1990, finance minister Leszek Balcerowicz freed prices and cut subsidies almost overnight.',
        'Shelves filled within weeks. So did unemployment queues.',
      ],
      date: '1 January 1990',
      where: { name: 'Warsaw', at: [21.01, 52.23] },
      source: 'Wikipedia: Balcerowicz Plan; Economy of Poland',
      more: [{
        label: 'Was it worth it?',
        paras: [
          'Inflation was tamed and Poland became one of Europe’s fastest-growing economies over the next 30 years.',
          'But state factories collapsed and whole towns lost their main employer. Poles still argue about whether there was a gentler way.',
        ],
      }],
    },
    pl: {
      kicker: 'Warszawa',
      headline: 'Polska łyka „terapię szokową” za jednym zamachem',
      lines: [
        'W 1989 roku ceny rosły o setki procent rocznie, a półki świeciły pustkami. 1 stycznia 1990 roku minister finansów Leszek Balcerowicz niemal z dnia na dzień uwolnił ceny i obciął dotacje.',
        'Półki zapełniły się w kilka tygodni. Kolejki po zasiłek też.',
      ],
      date: '1 stycznia 1990',
      where: { name: 'Warszawa' },
      more: [{
        label: 'Czy było warto?',
        paras: [
          'Inflację opanowano, a przez kolejne 30 lat Polska była jedną z najszybciej rosnących gospodarek Europy.',
          'Ale państwowe zakłady padały, a całe miasteczka traciły głównego pracodawcę. Polacy do dziś spierają się, czy dało się to zrobić łagodniej.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'nineties-yugoslavia-chain', type: 'chain', era: 'nineties', y: 1991.48,
      kicker: 'The Yugoslav wars',
      headline: 'Ten years in which a country tore itself apart',
      where: { name: 'Sarajevo', at: [18.41, 43.86] },
      source: 'Wikipedia: Yugoslav Wars; Dayton Agreement; Slobodan Milošević',
      links: [
        { date: 'Jun 1991', text: 'Slovenia and Croatia declare independence. Slovenia’s war lasts ten days; Croatia’s lasts four years.' },
        { date: 'Apr 1992', text: 'Bosnia declares independence and war breaks out between Bosniaks, Serbs and Croats. Sarajevo is besieged.' },
        { date: 'Jul 1995', text: 'Bosnian Serb forces murder about 8,000 Muslim men and boys at Srebrenica.' },
        { date: 'Nov 1995', text: 'The Dayton Agreement ends the Bosnian war, splitting the country into two entities.' },
        { date: '1999–2001', text: 'After war in Kosovo, Serbia’s leader Slobodan Milošević falls and is handed to the war crimes tribunal in The Hague. He dies in 2006 before a verdict.' },
      ],
    },
    pl: {
      kicker: 'Wojny w Jugosławii',
      headline: 'Dziesięć lat, w których kraj rozszarpał się na kawałki',
      where: { name: 'Sarajewo' },
      links: [
        { date: 'cze 1991', text: 'Słowenia i Chorwacja ogłaszają niepodległość. Wojna w Słowenii trwa dziesięć dni, w Chorwacji cztery lata.' },
        { date: 'kwi 1992', text: 'Niepodległość ogłasza Bośnia i wybucha wojna między Boszniakami, Serbami i Chorwatami. Sarajewo zostaje oblężone.' },
        { date: 'lip 1995', text: 'Siły Serbów bośniackich mordują w Srebrenicy około 8 tysięcy muzułmańskich mężczyzn i chłopców.' },
        { date: 'lis 1995', text: 'Porozumienie z Dayton kończy wojnę w Bośni i dzieli kraj na dwie części.' },
        { date: '1999–2001', text: 'Po wojnie w Kosowie przywódca Serbii Slobodan Milošević traci władzę i zostaje wydany trybunałowi w Hadze. Umiera w 2006 roku przed wyrokiem.' },
      ],
    },
  },
  {
    en: {
      id: 'nineties-maastricht', type: 'story', era: 'nineties', y: 1992.1,
      kicker: 'Maastricht · Netherlands',
      headline: 'Twelve countries sign up to become the European Union',
      lines: [
        'The Maastricht Treaty turned the European Community into the European Union, with common citizenship and a plan for a single currency.',
        'Denmark voted no in a referendum and had to be given opt-outs. France voted yes by a whisker.',
      ],
      date: '7 February 1992',
      where: { name: 'Maastricht', at: [5.69, 50.85] },
      source: 'Wikipedia: Maastricht Treaty',
      more: [{
        label: 'The rules for joining',
        paras: [
          'Maastricht set the “convergence criteria” for the euro: limits on inflation, debt and deficits. Poland still uses its złoty and has no date to switch.',
        ],
        facts: [{ k: 'Signed', v: '7 Feb 1992' }, { k: 'EU born', v: '1 Nov 1993' }, { k: 'Countries', v: '12' }],
      }],
    },
    pl: {
      kicker: 'Maastricht · Holandia',
      headline: 'Dwanaście państw podpisuje się pod Unią Europejską',
      lines: [
        'Traktat z Maastricht zamienił Wspólnotę Europejską w Unię Europejską, ze wspólnym obywatelstwem i planem jednej waluty.',
        'Duńczycy zagłosowali w referendum na „nie” i trzeba im było dać wyjątki. Francja powiedziała „tak” minimalną większością.',
      ],
      date: '7 lutego 1992',
      where: { name: 'Maastricht' },
      more: [{
        label: 'Zasady wejścia',
        paras: [
          'Maastricht wyznaczył kryteria konwergencji dla euro: limity inflacji, długu i deficytu. Polska wciąż ma złotego i nie ma daty zmiany waluty.',
        ],
        facts: [{ k: 'Podpisanie', v: '7 lut 1992' }, { k: 'Powstanie UE', v: '1 lis 1993' }, { k: 'Państwa', v: '12' }],
      }],
    },
  },
  {
    en: {
      id: 'nineties-sarajevo-siege', type: 'numbers', era: 'nineties', y: 1992.26, sober: true,
      kicker: 'Sarajevo',
      value: 1425, unit: 'days',
      headline: 'The siege of Sarajevo, the longest of a capital in modern war',
      lines: [
        'Bosnian Serb forces surrounded the city from the hills and shelled and sniped at it from April 1992 to February 1996.',
        'People crossed “Sniper Alley” at a run to fetch water. Nearly 14,000 people were killed, more than 5,000 of them civilians.',
      ],
      date: 'April 1992 – February 1996',
      where: { name: 'Sarajevo', at: [18.41, 43.86] },
      source: 'Wikipedia: Siege of Sarajevo',
      more: [{
        label: 'How the city survived',
        paras: [
          'A tunnel dug under the airport runway in 1993 brought in food, weapons and people. Theatres, schools and even a film festival kept going under fire.',
        ],
      }],
    },
    pl: {
      kicker: 'Sarajewo',
      unit: 'dni',
      headline: 'Oblężenie Sarajewa, najdłuższe oblężenie stolicy we współczesnej wojnie',
      lines: [
        'Siły Serbów bośniackich otoczyły miasto ze wzgórz i od kwietnia 1992 do lutego 1996 roku ostrzeliwały je z dział i karabinów snajperskich.',
        'Po wodę przebiegano przez „aleję snajperów”. Zginęło prawie 14 tysięcy ludzi, w tym ponad 5 tysięcy cywilów.',
      ],
      date: 'kwiecień 1992 – luty 1996',
      where: { name: 'Sarajewo' },
      more: [{
        label: 'Jak miasto przetrwało',
        paras: [
          'Tunel wykopany w 1993 roku pod pasem lotniska dostarczał żywność, broń i ludzi. Pod ostrzałem działały teatry, szkoły, a nawet festiwal filmowy.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'nineties-oslo', type: 'story', era: 'nineties', y: 1993.7,
      kicker: 'White House lawn',
      headline: 'Rabin and Arafat shake hands',
      lines: [
        'After secret talks in Norway, Israel and the Palestine Liberation Organization recognised each other and agreed a path to Palestinian self-rule.',
        'On the White House lawn, Israeli Prime Minister Yitzhak Rabin shook Yasser Arafat’s hand, visibly reluctant.',
      ],
      date: '13 September 1993',
      where: { name: 'Washington, D.C.', at: [-77.04, 38.9] },
      source: 'Wikipedia: Oslo Accords; Assassination of Yitzhak Rabin',
      more: [{
        label: 'What happened to the deal',
        paras: [
          'Rabin, Arafat and Shimon Peres shared the 1994 Nobel Peace Prize. In November 1995 a Jewish extremist shot Rabin dead at a peace rally in Tel Aviv.',
          'The final-status deal the accords promised was never reached.',
        ],
      }],
    },
    pl: {
      kicker: 'Trawnik przed Białym Domem',
      headline: 'Rabin i Arafat podają sobie ręce',
      lines: [
        'Po tajnych rozmowach w Norwegii Izrael i Organizacja Wyzwolenia Palestyny uznały się nawzajem i uzgodniły drogę do palestyńskiej autonomii.',
        'Na trawniku przed Białym Domem premier Izraela Icchak Rabin, wyraźnie niechętnie, uścisnął dłoń Jasira Arafata.',
      ],
      date: '13 września 1993',
      where: { name: 'Waszyngton' },
      more: [{
        label: 'Co się stało z porozumieniem',
        paras: [
          'Rabin, Arafat i Szimon Peres dostali Pokojową Nagrodę Nobla w 1994 roku. W listopadzie 1995 roku żydowski ekstremista zastrzelił Rabina na wiecu pokojowym w Tel Awiwie.',
          'Ostatecznego porozumienia, które obiecywały układy z Oslo, nigdy nie zawarto.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'nineties-rwanda', type: 'numbers', era: 'nineties', y: 1994.27, sober: true,
      kicker: 'Rwanda',
      value: 100, unit: 'days',
      headline: 'The genocide against the Tutsi in Rwanda',
      lines: [
        'After the president’s plane was shot down on 6 April 1994, Hutu extremists began killing Tutsi and moderate Hutu, using lists, radio broadcasts and machetes.',
        'In about 100 days, an estimated 500,000 to 800,000 people were murdered, many by their own neighbours.',
      ],
      date: 'April–July 1994',
      where: { name: 'Kigali', at: [30.06, -1.94] },
      source: 'Wikipedia: Rwandan genocide',
      more: [{
        label: 'The world stood back',
        paras: [
          'The small UN force in Rwanda was cut back rather than reinforced. The killing ended only when the Tutsi-led Rwandan Patriotic Front took control of the country in July.',
          'Western governments, the UN and the US later admitted they had failed to act.',
        ],
      }],
    },
    pl: {
      kicker: 'Rwanda',
      unit: 'dni',
      headline: 'Ludobójstwo Tutsi w Rwandzie',
      lines: [
        'Po zestrzeleniu samolotu prezydenta 6 kwietnia 1994 roku ekstremiści Hutu zaczęli mordować Tutsi i umiarkowanych Hutu, posługując się listami, audycjami radiowymi i maczetami.',
        'W około 100 dni zamordowano, według szacunków, od 500 do 800 tysięcy ludzi, wielu z rąk własnych sąsiadów.',
      ],
      date: 'kwiecień–lipiec 1994',
      where: { name: 'Kigali' },
      more: [{
        label: 'Świat się odsunął',
        paras: [
          'Niewielkie siły ONZ w Rwandzie zamiast wzmocnić, zmniejszono. Rzeź skończyła się dopiero, gdy w lipcu kontrolę nad krajem przejął Rwandyjski Front Patriotyczny, kierowany przez Tutsi.',
          'Rządy Zachodu, ONZ i USA przyznały później, że zawiodły.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'nineties-mandela', type: 'story', era: 'nineties', y: 1994.32,
      kicker: 'Pretoria',
      headline: 'After 27 years in prison, Mandela becomes president',
      lines: [
        'Nelson Mandela walked out of prison in February 1990. After South Africans of all races voted in April 1994, the new National Assembly elected him president.',
        'Millions of Black South Africans queued for hours to vote for the first time in their lives.',
      ],
      date: '27 April – 10 May 1994',
      where: { name: 'Pretoria', at: [28.19, -25.75] },
      source: 'Wikipedia: Nelson Mandela; 1994 South African general election',
      more: [{
        label: 'Without revenge',
        paras: [
          'Mandela chose reconciliation. A Truth and Reconciliation Commission let perpetrators of apartheid-era crimes confess in public in exchange for amnesty.',
          'He served one term and stepped down in 1999, rare among the continent’s liberation leaders.',
        ],
        facts: [{ k: 'In prison', v: '27 years' }, { k: 'Freed', v: 'Feb 1990' }, { k: 'President', v: '1994–1999' }],
      }],
    },
    pl: {
      kicker: 'Pretoria',
      headline: 'Po 27 latach więzienia Mandela zostaje prezydentem',
      lines: [
        'Nelson Mandela wyszedł z więzienia w lutym 1990 roku. W kwietniu 1994 roku mieszkańcy RPA wszystkich ras zagłosowali w wyborach, a nowe Zgromadzenie Narodowe wybrało go na prezydenta.',
        'Miliony czarnych mieszkańców RPA godzinami stały w kolejkach, żeby zagłosować pierwszy raz w życiu.',
      ],
      date: '27 kwietnia – 10 maja 1994',
      where: { name: 'Pretoria' },
      more: [{
        label: 'Bez zemsty',
        paras: [
          'Mandela postawił na pojednanie. Komisja Prawdy i Pojednania pozwalała sprawcom zbrodni z czasów apartheidu publicznie się przyznać w zamian za amnestię.',
          'Rządził jedną kadencję i odszedł w 1999 roku, co wśród przywódców ruchów wyzwoleńczych na kontynencie było rzadkością.',
        ],
        facts: [{ k: 'W więzieniu', v: '27 lat' }, { k: 'Wolność', v: 'lut 1990' }, { k: 'Prezydent', v: '1994–1999' }],
      }],
    },
  },
  {
    en: {
      id: 'nineties-amazon-quiz', type: 'quiz', era: 'nineties', y: 1995.5,
      kicker: 'Quick quiz · The early web',
      question: 'What was the only thing Amazon sold when it opened in 1995?',
      options: ['Music CDs', 'Books', 'Computers', 'Toys'],
      answer: 1,
      explain: 'Books. Jeff Bezos started the company in his garage near Seattle in 1994. Books came in millions of titles, which no physical shop could stock, and suited an online catalogue perfectly.',
      where: { name: 'Seattle', at: [-122.33, 47.61] },
      source: 'Wikipedia: Amazon (company)',
    },
    pl: {
      kicker: 'Szybki quiz · Wczesny internet',
      question: 'Co jako jedyne sprzedawał Amazon, gdy ruszył w 1995 roku?',
      options: ['Płyty CD', 'Książki', 'Komputery', 'Zabawki'],
      explain: 'Książki. Jeff Bezos założył firmę w 1994 roku w swoim garażu pod Seattle. Tytułów książek są miliony, żadna fizyczna księgarnia nie pomieści ich wszystkich, więc idealnie nadawały się do katalogu w sieci.',
      where: { name: 'Seattle' },
    },
  },
  {
    en: {
      id: 'nineties-srebrenica', type: 'story', era: 'nineties', y: 1995.53, sober: true,
      kicker: 'Srebrenica · Bosnia',
      headline: 'The Srebrenica genocide',
      lines: [
        'Srebrenica was a UN “safe area”, guarded by a small battalion of Dutch peacekeepers. In July 1995 Bosnian Serb forces under General Ratko Mladić overran it.',
        'They separated the men and boys from the women and murdered about 8,000 of them over a few days.',
      ],
      date: '11–22 July 1995',
      where: { name: 'Srebrenica', at: [19.3, 44.1] },
      source: 'Wikipedia: Srebrenica massacre; Ratko Mladić',
      more: [{
        label: 'Justice, slowly',
        paras: [
          'International courts ruled it a genocide. Mladić and the Bosnian Serb political leader Radovan Karadžić were both sentenced to life in prison.',
          'Bodies are still being identified from mass graves today.',
        ],
      }],
    },
    pl: {
      kicker: 'Srebrenica · Bośnia',
      headline: 'Ludobójstwo w Srebrenicy',
      lines: [
        'Srebrenica była „strefą bezpieczeństwa” ONZ, pilnowaną przez niewielki batalion holenderskich żołnierzy. W lipcu 1995 roku zajęły ją siły Serbów bośniackich pod dowództwem generała Ratka Mladicia.',
        'Oddzielili mężczyzn i chłopców od kobiet i w ciągu kilku dni zamordowali około 8 tysięcy z nich.',
      ],
      date: '11–22 lipca 1995',
      where: { name: 'Srebrenica' },
      more: [{
        label: 'Sprawiedliwość, powoli',
        paras: [
          'Międzynarodowe sądy uznały to za ludobójstwo. Mladić i polityczny przywódca Serbów bośniackich Radovan Karadžić zostali skazani na dożywocie.',
          'Ciała z masowych grobów są identyfikowane do dziś.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'nineties-dolly', type: 'really', era: 'nineties', y: 1996.51,
      kicker: 'Roslin Institute · Scotland',
      claim: 'Dolly, the first mammal cloned from an adult cell, was named after Dolly Parton.',
      verdict: 'True',
      date: '5 July 1996',
      where: { name: 'Roslin, Scotland', at: [-3.16, 55.86] },
      explain: [
        'She was cloned from a cell taken from a sheep’s mammary gland. One of the scientists said they couldn’t think of a more impressive pair of glands than Dolly Parton’s.',
        'Her birth was kept secret until February 1997. It set off a worldwide debate about cloning humans.',
      ],
      source: 'Wikipedia: Dolly (sheep)',
    },
    pl: {
      kicker: 'Instytut Roslin · Szkocja',
      claim: 'Owca Dolly, pierwszy ssak sklonowany z dorosłej komórki, dostała imię po Dolly Parton.',
      verdict: 'Prawda',
      date: '5 lipca 1996',
      where: { name: 'Roslin, Szkocja' },
      explain: [
        'Sklonowano ją z komórki pobranej z gruczołu mlekowego owcy. Jeden z naukowców przyznał, że nie przychodził im do głowy bardziej imponujący biust niż ten Dolly Parton.',
        'Jej narodziny utrzymywano w tajemnicy do lutego 1997 roku. Wywołały na całym świecie debatę o klonowaniu ludzi.',
      ],
    },
  },
  {
    en: {
      id: 'nineties-flood-1997', type: 'story', era: 'nineties', y: 1997.53, sober: true,
      kicker: 'Wrocław · Opole · Kłodzko',
      headline: 'The Flood of the Millennium',
      lines: [
        'In July 1997 days of torrential rain swelled the Oder and its tributaries. Water swept through towns in southern and western Poland, Czechia and Germany.',
        'A third of Wrocław went under. In Poland 56 people died and tens of thousands lost their homes.',
      ],
      date: 'July 1997',
      where: { name: 'Wrocław', at: [17.03, 51.11] },
      source: 'Wikipedia: 1997 Central European flood',
      more: [{
        label: 'What people remember',
        paras: [
          'Neighbours filled sandbags together for days, and volunteers from across the country came to help.',
          'The flood forced Poland to rethink flood defences on the Oder, many of which date from it.',
        ],
      }],
    },
    pl: {
      kicker: 'Wrocław · Opole · Kłodzko',
      headline: 'Powódź tysiąclecia',
      lines: [
        'W lipcu 1997 roku wielodniowe ulewy podniosły Odrę i jej dopływy. Woda zalała miasta w południowej i zachodniej Polsce, w Czechach i w Niemczech.',
        'Pod wodą znalazła się jedna trzecia Wrocławia. W Polsce zginęło 56 osób, a dziesiątki tysięcy straciły domy.',
      ],
      date: 'lipiec 1997',
      where: { name: 'Wrocław' },
      more: [{
        label: 'Co ludzie pamiętają',
        paras: [
          'Sąsiedzi całymi dniami razem napełniali worki z piaskiem, a na pomoc zjeżdżali wolontariusze z całego kraju.',
          'Powódź zmusiła Polskę do przemyślenia ochrony przeciwpowodziowej na Odrze. Wiele dzisiejszych zabezpieczeń powstało właśnie po niej.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'nineties-good-friday', type: 'story', era: 'nineties', y: 1998.27,
      kicker: 'Belfast',
      headline: 'The Good Friday Agreement ends thirty years of the Troubles',
      lines: [
        'Since the late 1960s, about 3,500 people had been killed in Northern Ireland’s conflict between mostly Catholic nationalists and mostly Protestant unionists.',
        'On Good Friday 1998, after all-night talks, the parties agreed to share power. Voters on both sides of the Irish border backed it in referendums.',
      ],
      date: '10 April 1998',
      where: { name: 'Belfast', at: [-5.93, 54.6] },
      source: 'Wikipedia: Good Friday Agreement; The Troubles',
      more: [{
        label: 'The key compromise',
        paras: [
          'Northern Ireland stays in the UK unless a majority there votes otherwise. Its people can be British, Irish or both.',
          'Keeping the land border open became one of the hardest problems of Brexit.',
        ],
      }],
    },
    pl: {
      kicker: 'Belfast',
      headline: 'Porozumienie wielkopiątkowe kończy trzydzieści lat „kłopotów”',
      lines: [
        'Od końca lat 60. w konflikcie w Irlandii Północnej między głównie katolickimi nacjonalistami a głównie protestanckimi unionistami zginęło około 3500 ludzi.',
        'W Wielki Piątek 1998 roku, po całonocnych rozmowach, strony zgodziły się dzielić władzę. Wyborcy po obu stronach irlandzkiej granicy poparli to w referendach.',
      ],
      date: '10 kwietnia 1998',
      where: { name: 'Belfast' },
      more: [{
        label: 'Kluczowy kompromis',
        paras: [
          'Irlandia Północna zostaje w Wielkiej Brytanii, dopóki jej mieszkańcy nie zagłosują inaczej. Jej mieszkańcy mogą być Brytyjczykami, Irlandczykami albo jednymi i drugimi.',
          'Utrzymanie otwartej granicy lądowej stało się jednym z najtrudniejszych problemów brexitu.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'nineties-euro-no-cash', type: 'really', era: 'nineties', y: 1999.0,
      kicker: 'Frankfurt',
      claim: 'The euro existed for three years before its notes and coins entered circulation.',
      verdict: 'True',
      date: '1 January 1999',
      where: { name: 'Frankfurt', at: [8.68, 50.11] },
      explain: [
        'Eleven countries launched the euro in 1999, but only for banks, markets and electronic payments. Prices were shown in both currencies.',
        'Notes and coins arrived on 1 January 2002. Within two months the old francs, marks and lire were gone.',
      ],
      source: 'Wikipedia: Euro; History of the euro',
    },
    pl: {
      kicker: 'Frankfurt',
      claim: 'Euro istniało trzy lata, zanim do obiegu trafiły banknoty i monety.',
      verdict: 'Prawda',
      date: '1 stycznia 1999',
      where: { name: 'Frankfurt' },
      explain: [
        'Jedenaście państw wprowadziło euro w 1999 roku, ale tylko w bankach, na rynkach i w płatnościach elektronicznych. Ceny podawano w obu walutach.',
        'Banknoty i monety pojawiły się 1 stycznia 2002 roku. W ciągu dwóch miesięcy stare franki, marki i liry zniknęły.',
      ],
    },
  },
  {
    en: {
      id: 'nineties-nato-poland', type: 'story', era: 'nineties', y: 1999.19,
      kicker: 'Independence, Missouri',
      headline: 'Poland joins NATO, in a town called Independence',
      lines: [
        'Ten years after communism fell, Poland, Czechia and Hungary became the first former Warsaw Pact members to join the Western alliance.',
        'Their foreign ministers deposited the instruments of accession at the Truman Library in Independence, Missouri. The US had joined NATO during his presidency.',
      ],
      date: '12 March 1999',
      where: { name: 'Independence, Missouri', at: [-94.42, 39.09] },
      source: 'Wikipedia: Enlargement of NATO',
      more: [{
        label: 'Why it mattered to Poles',
        paras: [
          'For a country that had been invaded from both sides in 1939, Article 5 was the security guarantee it never had.',
          'Twelve days later NATO began bombing Serbia over Kosovo, and the new members were part of an alliance at war.',
        ],
      }],
    },
    pl: {
      kicker: 'Independence, Missouri',
      headline: 'Polska wchodzi do NATO w miasteczku o nazwie Niepodległość',
      lines: [
        'Dziesięć lat po upadku komunizmu Polska, Czechy i Węgry jako pierwsze dawne państwa Układu Warszawskiego weszły do zachodniego sojuszu.',
        'Ministrowie spraw zagranicznych złożyli dokumenty przystąpienia w bibliotece Trumana w Independence w stanie Missouri. To za prezydentury Trumana USA przystąpiły do NATO.',
      ],
      date: '12 marca 1999',
      where: { name: 'Independence, Missouri' },
      more: [{
        label: 'Dlaczego to ważne dla Polaków',
        paras: [
          'Dla kraju, który w 1939 roku najechano z dwóch stron, artykuł 5 był gwarancją bezpieczeństwa, jakiej nigdy wcześniej nie miał.',
          'Dwanaście dni później NATO zaczęło bombardować Serbię w sprawie Kosowa, a nowi członkowie stali się częścią sojuszu w stanie wojny.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'nineties-mobile', type: 'numbers', era: 'nineties', y: 2000.0,
      kicker: 'Worldwide',
      value: 740, unit: 'million mobile subscriptions',
      headline: 'Mobile phone contracts in the world by 2000, up from about 11 million in 1990',
      lines: [
        'In 1990 a mobile phone was a brick for business people. By 2000 hundreds of millions of people carried one, and texted on it.',
        'Nokia, from a small town in Finland, became the world’s biggest phone maker.',
      ],
      date: '1990–2000',
      where: { name: 'Espoo, Finland', at: [24.65, 60.21] },
      source: 'ITU, ICT Facts & Figures 2015; Wikipedia: Mobile phone',
      more: [{
        label: 'In Poland',
        paras: [
          'Poland’s first mobile network launched in 1992. Within a decade, mobile phones had overtaken landlines, which many Polish homes had waited years to get under communism.',
        ],
      }],
    },
    pl: {
      kicker: 'Cały świat',
      unit: 'mln abonamentów komórkowych',
      headline: 'Tyle abonamentów komórkowych było na świecie w 2000 roku. W 1990 około 11 milionów',
      lines: [
        'W 1990 roku komórka była cegłą dla biznesmenów. W 2000 roku nosiły ją setki milionów ludzi i pisały na niej esemesy.',
        'Nokia z małego fińskiego miasteczka została największym producentem telefonów na świecie.',
      ],
      date: '1990–2000',
      where: { name: 'Espoo, Finlandia' },
      more: [{
        label: 'W Polsce',
        paras: [
          'Pierwsza polska sieć komórkowa ruszyła w 1992 roku. W ciągu dekady komórki prześcignęły telefony stacjonarne, na które w PRL wiele rodzin czekało latami.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'nineties-timeline', type: 'timeline', era: 'nineties', y: 2000.01,
      kicker: 'Drag through the 90s',
      headline: 'The decade the world opened up',
      start: 1991.8, end: 2000.1,
      where: { name: 'Brussels', at: [4.35, 50.85] },
      source: 'Wikipedia: 1990s; European Union; World Trade Organization; Handover of Hong Kong; Euro',
      events: [
        { date: 'Dec 1991', t: 1991.98, title: 'The USSR is gone', text: 'Fifteen countries where there was one.' },
        { date: 'Nov 1993', t: 1993.83, title: 'The European Union is born', text: 'The Maastricht Treaty takes effect.' },
        { date: 'May 1994', t: 1994.36, title: 'Mandela is president', text: 'Apartheid South Africa is over.' },
        { date: 'Jan 1995', t: 1995.0, title: 'The WTO opens', text: 'A new organisation to set the rules of world trade.' },
        { date: 'Jul 1997', t: 1997.5, title: 'Hong Kong goes back to China', text: '“One country, two systems”, promised for 50 years.' },
        { date: 'Jan 1999', t: 1999.0, title: 'The euro launches', text: 'Eleven countries, one currency, no cash yet.' },
        { date: 'Mar 1999', t: 1999.19, title: 'NATO moves east', text: 'Poland, Czechia and Hungary join.' },
        { date: '31 Dec 1999', t: 1999.99, title: 'Yeltsin resigns', text: 'He hands power to his prime minister, a former KGB officer called Vladimir Putin.' },
      ],
    },
    pl: {
      kicker: 'Lata 90. na osi czasu',
      headline: 'Dekada, w której świat się otworzył',
      where: { name: 'Bruksela' },
      events: [
        { date: 'gru 1991', title: 'Koniec ZSRR', text: 'Piętnaście państw tam, gdzie było jedno.' },
        { date: 'lis 1993', title: 'Rodzi się Unia Europejska', text: 'Wchodzi w życie traktat z Maastricht.' },
        { date: 'maj 1994', title: 'Mandela prezydentem', text: 'RPA apartheidu przechodzi do historii.' },
        { date: 'sty 1995', title: 'Rusza WTO', text: 'Nowa organizacja ustala reguły światowego handlu.' },
        { date: 'lip 1997', title: 'Hongkong wraca do Chin', text: '„Jedno państwo, dwa systemy”, obiecane na 50 lat.' },
        { date: 'sty 1999', title: 'Startuje euro', text: 'Jedenaście państw, jedna waluta, jeszcze bez gotówki.' },
        { date: 'mar 1999', title: 'NATO na wschód', text: 'Do sojuszu wchodzą Polska, Czechy i Węgry.' },
        { date: '31 gru 1999', title: 'Jelcyn ustępuje', text: 'Oddaje władzę swojemu premierowi, byłemu oficerowi KGB, Władimirowi Putinowi.' },
      ],
    },
  },
  {
    en: {
      id: 'nineties-truefalse', type: 'swipe', era: 'nineties', mode: 'truefalse', y: 2000.02,
      kicker: 'True or false',
      headline: 'The 90s: true or false?',
      where: { name: 'Prague', at: [14.42, 50.09] },
      source: 'Wikipedia: Nelson Mandela; Polish złoty; Dissolution of Czechoslovakia; Euro banknotes',
      items: [
        { text: 'Nelson Mandela spent 27 years in prison.', answer: true, note: 'True. From 1962 to 1990, most of it on Robben Island.' },
        { text: 'In 1995 Poland knocked four zeros off its currency.', answer: true, note: 'True. 10,000 old złoty became 1 new złoty on 1 January 1995.' },
        { text: 'Czechoslovakia split in two after a referendum.', answer: false, note: 'False. Politicians agreed the “Velvet Divorce” without a referendum. Czechia and Slovakia separated on 1 January 1993.' },
        { text: 'Germans paid in euro coins in 1999.', answer: false, note: 'False. Euro notes and coins only arrived in 2002.' },
      ],
    },
    pl: {
      kicker: 'Prawda czy fałsz',
      headline: 'Lata 90.: prawda czy fałsz?',
      where: { name: 'Praga' },
      items: [
        { text: 'Nelson Mandela spędził w więzieniu 27 lat.', note: 'Prawda. Od 1962 do 1990 roku, większość na wyspie Robben.' },
        { text: 'W 1995 roku Polska skreśliła z waluty cztery zera.', note: 'Prawda. 1 stycznia 1995 roku 10 000 starych złotych zamieniło się w 1 nowy złoty.' },
        { text: 'Czechosłowacja rozpadła się po referendum.', note: 'Fałsz. Na „aksamitny rozwód” zgodzili się politycy, bez referendum. Czechy i Słowacja rozdzieliły się 1 stycznia 1993 roku.' },
        { text: 'Niemcy płacili monetami euro już w 1999 roku.', note: 'Fałsz. Banknoty i monety euro pojawiły się dopiero w 2002 roku.' },
      ],
    },
  },
  {
    en: {
      id: 'nineties-nikkei', type: 'really', era: 'nineties', y: 1990,
      kicker: 'Tokyo Stock Exchange',
      claim: 'Japan’s stock market took 34 years to get back to its 1989 peak.',
      verdict: 'True',
      explain: [
        'On 29 December 1989 the Nikkei 225 index closed at 38,915.87. Land in Tokyo was so expensive that the grounds of the Imperial Palace were said to be worth more than all the real estate in California.',
        'Then the bubble burst. The Nikkei did not close above its old record until 22 February 2024.',
      ],
      date: '29 December 1989',
      where: { name: 'Tokyo', at: [139.77, 35.68] },
      source: 'Wikipedia: Japanese asset price bubble; Lost Decades; Nikkei 225',
      more: [{
        label: 'The lost decades',
        paras: [
          'Banks were left with mountains of bad loans, prices fell and growth stalled through the 1990s and beyond. In Japan the period is called the Lost Decade, and later the Lost Decades.',
        ],
      }],
    },
    pl: {
      kicker: 'Giełda w Tokio',
      claim: 'Japońska giełda potrzebowała 34 lat, żeby wrócić do szczytu z 1989 roku.',
      verdict: 'Prawda',
      explain: [
        '29 grudnia 1989 roku indeks Nikkei 225 zamknął się na poziomie 38 915,87 pkt. Ziemia w Tokio była tak droga, że teren Pałacu Cesarskiego miał być wart więcej niż wszystkie nieruchomości w Kalifornii.',
        'Potem bańka pękła. Nikkei zamknął się powyżej dawnego rekordu dopiero 22 lutego 2024 roku.',
      ],
      date: '29 grudnia 1989',
      where: { name: 'Tokio' },
      more: [{
        label: 'Stracone dekady',
        paras: [
          'Banki zostały z górą złych kredytów, ceny spadały, a wzrost stanął w miejscu przez całe lata 90. i dłużej. W Japonii mówi się o straconej dekadzie, a później o straconych dekadach.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'nineties-gulf-quiz', type: 'quiz', era: 'nineties', y: 1991.15,
      kicker: 'Quick quiz · Kuwait',
      question: 'Iraq invaded Kuwait in August 1990. How long did the ground war to drive it out last?',
      options: ['About 100 hours', 'Three weeks', 'Three months', 'Almost a year'],
      answer: 0,
      explain: 'About 100 hours. After five weeks of air strikes from 17 January 1991, a US-led coalition attacked on the ground on 24 February. A ceasefire came on 28 February. Retreating Iraqi troops set hundreds of Kuwait’s oil wells on fire.',
      where: { name: 'Kuwait City', at: [47.98, 29.38] },
      source: 'Wikipedia: Gulf War; Kuwaiti oil fires',
    },
    pl: {
      kicker: 'Szybki quiz · Kuwejt',
      question: 'Irak najechał Kuwejt w sierpniu 1990 roku. Ile trwała wojna lądowa, która go stamtąd wyparła?',
      options: ['Około 100 godzin', 'Trzy tygodnie', 'Trzy miesiące', 'Prawie rok'],
      explain: 'Około 100 godzin. Po pięciu tygodniach nalotów, które zaczęły się 17 stycznia 1991 roku, koalicja pod wodzą USA ruszyła do ataku lądowego 24 lutego. Rozejm zawarto 28 lutego. Wycofujący się Irakijczycy podpalili setki kuwejckich szybów naftowych.',
      where: { name: 'Kuwejt' },
    },
  },
];
