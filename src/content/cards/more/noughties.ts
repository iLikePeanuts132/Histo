import type { Bi } from '../../localize';

export const noughtiesMore: Bi[] = [
  {
    en: {
      id: 'noughties-wikipedia', type: 'really', era: 'noughties', y: 2001.04,
      kicker: 'San Diego · the internet',
      claim: 'Wikipedia started as a side project to an encyclopedia written only by experts.',
      verdict: 'True',
      date: '15 January 2001',
      where: { name: 'San Diego', at: [-117.16, 32.72] },
      explain: [
        'Jimmy Wales and Larry Sanger’s Nupedia had expert authors and seven-step reviews. In its first year it published about twenty articles.',
        'Wikipedia, where anyone could edit, was meant to feed it drafts. Within a year it had 20,000 articles. Nupedia shut down in 2003.',
      ],
      source: 'Wikipedia: Wikipedia; Nupedia',
    },
    pl: {
      kicker: 'San Diego · internet',
      claim: 'Wikipedia zaczęła się jako poboczny projekt encyklopedii pisanej wyłącznie przez ekspertów.',
      verdict: 'Prawda',
      date: '15 stycznia 2001',
      where: { name: 'San Diego' },
      explain: [
        'Nupedia Jimmy’ego Walesa i Larry’ego Sangera miała autorów-ekspertów i siedmiostopniową recenzję. W pierwszym roku opublikowała około dwudziestu artykułów.',
        'Wikipedia, którą mógł edytować każdy, miała jej tylko dostarczać szkice. Po roku miała 20 tysięcy artykułów. Nupedię zamknięto w 2003 roku.',
      ],
    },
  },
  {
    en: {
      id: 'noughties-911', type: 'story', era: 'noughties', y: 2001.69, sober: true,
      kicker: 'New York · Washington · Pennsylvania',
      headline: '11 September 2001',
      lines: [
        'Nineteen al-Qaeda terrorists hijacked four passenger planes. Two were flown into the World Trade Center in New York and one into the Pentagon near Washington.',
        'On the fourth, passengers fought back, and it crashed in a field in Pennsylvania. 2,977 people were killed.',
      ],
      date: '11 September 2001',
      where: { name: 'World Trade Center, New York', at: [-74.01, 40.71] },
      source: 'Wikipedia: September 11 attacks',
      more: [{
        label: 'Who they were',
        paras: [
          'The victims came from more than 90 countries. Among those who died were 343 members of the New York City Fire Department.',
          'Both towers collapsed within two hours of being hit.',
        ],
        facts: [{ k: 'Killed', v: '2,977' }, { k: 'FDNY members', v: '343' }, { k: 'Countries', v: '90+' }],
      }],
    },
    pl: {
      kicker: 'Nowy Jork · Waszyngton · Pensylwania',
      headline: '11 września 2001',
      lines: [
        'Dziewiętnastu terrorystów z Al-Kaidy porwało cztery samoloty pasażerskie. Dwa uderzyły w wieże World Trade Center w Nowym Jorku, jeden w Pentagon pod Waszyngtonem.',
        'Na pokładzie czwartego pasażerowie podjęli walkę i samolot rozbił się na polu w Pensylwanii. Zginęło 2977 osób.',
      ],
      date: '11 września 2001',
      where: { name: 'World Trade Center, Nowy Jork' },
      more: [{
        label: 'Kim byli',
        paras: [
          'Ofiary pochodziły z ponad 90 krajów. Wśród osób, które zginęły, było 343 członków nowojorskiej straży pożarnej.',
          'Obie wieże runęły w ciągu niecałych dwóch godzin od uderzenia.',
        ],
        facts: [{ k: 'Zabici', v: '2977' }, { k: 'Nowojorska straż pożarna', v: '343' }, { k: 'Kraje', v: '90+' }],
      }],
    },
  },
  {
    en: {
      id: 'noughties-102-minutes', type: 'timeline', era: 'noughties', y: 2001.691, sober: true,
      kicker: 'The morning of 9/11',
      headline: '102 minutes',
      start: 8.7, end: 10.55,
      ticks: [
        { t: 8.75, label: '8:45' }, { t: 9.25, label: '9:15' }, { t: 9.75, label: '9:45' }, { t: 10.25, label: '10:15' },
      ],
      where: { name: 'New York', at: [-74.01, 40.71] },
      source: 'Wikipedia: September 11 attacks; Timeline for the day of the September 11 attacks',
      events: [
        { date: '8:46', t: 8.77, title: 'The North Tower is hit', text: 'American Airlines Flight 11 strikes the World Trade Center’s North Tower.' },
        { date: '9:03', t: 9.05, title: 'The South Tower is hit', text: 'United Flight 175 hits the South Tower, live on television. It is clearly an attack.' },
        { date: '9:37', t: 9.62, title: 'The Pentagon', text: 'American Flight 77 crashes into the headquarters of the US military.' },
        { date: '9:59', t: 9.98, title: 'The South Tower collapses', text: 'It falls 56 minutes after it was hit.' },
        { date: '10:03', t: 10.05, title: 'Flight 93', text: 'Passengers and crew try to retake the plane. United Flight 93 crashes near Shanksville, Pennsylvania.' },
        { date: '10:28', t: 10.47, title: 'The North Tower collapses', text: '102 minutes after the first plane hit.' },
      ],
    },
    pl: {
      kicker: 'Poranek 11 września',
      headline: '102 minuty',
      where: { name: 'Nowy Jork' },
      events: [
        { date: '8:46', title: 'Uderzenie w Wieżę Północną', text: 'Samolot American Airlines lot 11 uderza w Wieżę Północną World Trade Center.' },
        { date: '9:03', title: 'Uderzenie w Wieżę Południową', text: 'Samolot United lot 175 uderza w Wieżę Południową, na żywo w telewizji. Wiadomo już, że to atak.' },
        { date: '9:37', title: 'Pentagon', text: 'Samolot American lot 77 uderza w siedzibę dowództwa amerykańskiej armii.' },
        { date: '9:59', title: 'Wieża Południowa się wali', text: 'Runęła 56 minut po uderzeniu.' },
        { date: '10:03', title: 'Lot 93', text: 'Pasażerowie i członkowie załogi próbują odzyskać kontrolę nad samolotem. Samolot linii United, lot 93, rozbija się koło Shanksville w Pensylwanii.' },
        { date: '10:28', title: 'Wieża Północna się wali', text: '102 minuty po uderzeniu pierwszego samolotu.' },
      ],
    },
  },
  {
    en: {
      id: 'noughties-war-chain', type: 'chain', era: 'noughties', y: 2001.77,
      kicker: 'The war on terror',
      headline: 'From the towers to two wars',
      where: { name: 'Baghdad', at: [44.37, 33.31] },
      source: 'Wikipedia: War in Afghanistan (2001–2021); Iraq War; Iraq Survey Group; Killing of Osama bin Laden',
      links: [
        { date: '7 Oct 2001', text: 'The US and its allies attack Afghanistan, where the Taliban sheltered al-Qaeda. The Taliban fall within weeks.' },
        { date: '20 Mar 2003', text: 'The US and Britain invade Iraq, claiming Saddam Hussein has weapons of mass destruction. Poland takes part.' },
        { date: '2004', text: 'US inspectors report no stockpiles of such weapons were found. Iraq slides into insurgency and civil war.' },
        { date: '2 May 2011', text: 'US special forces kill Osama bin Laden in Abbottabad, Pakistan.' },
        { date: 'Aug 2021', text: 'The last US troops leave Afghanistan. The Taliban are back in power.' },
      ],
    },
    pl: {
      kicker: 'Wojna z terroryzmem',
      headline: 'Od wież do dwóch wojen',
      where: { name: 'Bagdad' },
      links: [
        { date: '7 paź 2001', text: 'USA i sojusznicy atakują Afganistan, gdzie talibowie ukrywali Al-Kaidę. Talibowie upadają w kilka tygodni.' },
        { date: '20 mar 2003', text: 'USA i Wielka Brytania najeżdżają Irak, twierdząc, że Saddam Husajn ma broń masowego rażenia. Polska bierze udział.' },
        { date: '2004', text: 'Amerykańscy inspektorzy ogłaszają, że żadnych zapasów takiej broni nie znaleziono. Irak pogrąża się w rebelii i wojnie domowej.' },
        { date: '2 maja 2011', text: 'Amerykańskie siły specjalne zabijają Osamę bin Ladena w Abbottabadzie w Pakistanie.' },
        { date: 'sie 2021', text: 'Ostatni amerykańscy żołnierze opuszczają Afganistan. Talibowie wracają do władzy.' },
      ],
    },
  },
  {
    en: {
      id: 'noughties-china-wto', type: 'story', era: 'noughties', y: 2001.94,
      kicker: 'Doha · Beijing',
      headline: 'China joins the WTO and becomes the world’s factory',
      lines: [
        'After 15 years of negotiations, China was admitted to the World Trade Organization in December 2001.',
        'Lower tariffs opened Western markets to Chinese goods. Within a decade China was the world’s biggest exporter.',
      ],
      date: '11 December 2001',
      where: { name: 'Shenzhen', at: [114.06, 22.54] },
      source: 'Wikipedia: China and the World Trade Organization',
      more: [{
        label: 'Winners and losers',
        paras: [
          'Hundreds of millions of Chinese moved from farms to factories and out of poverty. Shoppers everywhere got cheaper goods.',
          'Factory towns in the US and Europe that competed with Chinese imports lost jobs, a shock economists still study.',
        ],
      }],
    },
    pl: {
      kicker: 'Doha · Pekin',
      headline: 'Chiny wchodzą do WTO i stają się fabryką świata',
      lines: [
        'Po 15 latach negocjacji Chiny zostały w grudniu 2001 roku przyjęte do Światowej Organizacji Handlu.',
        'Niższe cła otworzyły chińskim towarom rynki Zachodu. W ciągu dekady Chiny zostały największym eksporterem świata.',
      ],
      date: '11 grudnia 2001',
      where: { name: 'Shenzhen' },
      more: [{
        label: 'Wygrani i przegrani',
        paras: [
          'Setki milionów Chińczyków przeniosły się ze wsi do fabryk i wyszły z biedy. Klienci na całym świecie dostali tańsze towary.',
          'Miasta przemysłowe w USA i Europie, które konkurowały z chińskim importem, traciły miejsca pracy. Ekonomiści do dziś badają ten szok.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'noughties-grom-quiz', type: 'quiz', era: 'noughties', y: 2003.22,
      kicker: 'Quick quiz · Poland abroad',
      question: 'In 2003, Polish special forces from the GROM unit took part in the invasion of which country?',
      options: ['Afghanistan', 'Iraq', 'Libya', 'Syria'],
      answer: 1,
      explain: 'Iraq. GROM helped secure the port of Umm Qasr in the first days of the war. Poland then commanded a multinational division in south-central Iraq until 2008. It also served in Afghanistan from 2002.',
      where: { name: 'Umm Qasr', at: [47.95, 30.03] },
      source: 'Wikipedia: Polish involvement in the 2003 invasion of Iraq; JW GROM; Multinational Division Central-South',
    },
    pl: {
      kicker: 'Szybki quiz · Polska za granicą',
      question: 'W inwazji na który kraj w 2003 roku wzięli udział polscy komandosi z GROM-u?',
      options: ['Afganistan', 'Irak', 'Libia', 'Syria'],
      explain: 'Na Irak. GROM pomógł w pierwszych dniach wojny opanować port Umm Kasr. Potem Polska aż do 2008 roku dowodziła wielonarodową dywizją w środkowo-południowym Iraku. W Afganistanie polscy żołnierze służyli od 2002 roku.',
      where: { name: 'Umm Kasr' },
    },
  },
  {
    en: {
      id: 'noughties-genome', type: 'numbers', era: 'noughties', y: 2003.3,
      kicker: 'The Human Genome Project',
      value: 3, unit: 'billion letters',
      headline: 'The approximate length of one copy of the human genome',
      lines: [
        'Scientists in six countries spent 13 years and about $2.7 billion reading the human genome. They declared it essentially complete in April 2003.',
        'Today a whole genome can be sequenced in a day or two for a few hundred dollars.',
      ],
      date: 'April 2003',
      where: { name: 'Cambridge, England', at: [0.12, 52.2] },
      source: 'Wikipedia: Human Genome Project',
      more: [{
        label: 'The surprise',
        paras: [
          'Humans turned out to have only about 20,000 genes that code for proteins, far fewer than most scientists had expected and not many more than a roundworm.',
        ],
      }],
    },
    pl: {
      kicker: 'Projekt poznania ludzkiego genomu',
      unit: 'mld liter',
      headline: 'W przybliżeniu tyle liter ma jedna kopia ludzkiego genomu',
      lines: [
        'Naukowcy z sześciu krajów przez 13 lat i za około 2,7 miliarda dolarów odczytywali ludzki genom. W kwietniu 2003 roku ogłosili, że praca jest w zasadzie skończona.',
        'Dziś cały genom można zsekwencjonować w dzień lub dwa za kilkaset dolarów.',
      ],
      date: 'kwiecień 2003',
      where: { name: 'Cambridge, Anglia' },
      more: [{
        label: 'Niespodzianka',
        paras: [
          'Okazało się, że człowiek ma tylko około 20 tysięcy genów kodujących białka. Dużo mniej, niż sądziła większość naukowców, i niewiele więcej niż nicień.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'noughties-concorde', type: 'really', era: 'noughties', y: 2003.81,
      kicker: 'London · New York',
      claim: 'Until 2003 you could fly from London to New York in about three and a half hours.',
      verdict: 'True',
      date: '24 October 2003',
      where: { name: 'London Heathrow', at: [-0.45, 51.47] },
      explain: [
        'Concorde cruised at twice the speed of sound. Thanks to the time difference, you could land in New York before you had taken off in London.',
        'After a fatal crash near Paris in 2000 and the slump in travel after 9/11, British Airways and Air France retired it in 2003. Nothing has replaced it.',
      ],
      source: 'Wikipedia: Concorde',
    },
    pl: {
      kicker: 'Londyn · Nowy Jork',
      claim: 'Do 2003 roku z Londynu do Nowego Jorku dało się dolecieć w około trzy i pół godziny.',
      verdict: 'Prawda',
      date: '24 października 2003',
      where: { name: 'Londyn Heathrow' },
      explain: [
        'Concorde leciał z prędkością dwa razy większą od prędkości dźwięku. Dzięki różnicy czasu lądowało się w Nowym Jorku o godzinie wcześniejszej niż start w Londynie.',
        'Po katastrofie pod Paryżem w 2000 roku i załamaniu ruchu lotniczego po 11 września British Airways i Air France wycofały go w 2003 roku. Nic go dotąd nie zastąpiło.',
      ],
    },
  },
  {
    en: {
      id: 'noughties-madrid', type: 'story', era: 'noughties', y: 2004.19, sober: true,
      kicker: 'Madrid',
      headline: 'Bombs on Madrid’s commuter trains',
      lines: [
        'During the morning rush hour, ten bombs hidden in backpacks exploded on four commuter trains. 193 people were killed and about 2,000 injured.',
        'It was the deadliest terrorist attack in Europe since the 1988 Lockerbie bombing.',
      ],
      date: '11 March 2004',
      where: { name: 'Atocha, Madrid', at: [-3.69, 40.41] },
      source: 'Wikipedia: 2004 Madrid train bombings',
      more: [{
        label: 'Three days before an election',
        paras: [
          'The government blamed the Basque group ETA. Evidence quickly pointed to Islamist terrorists, and voters punished the government at the polls three days later.',
          'The following year, on 7 July 2005, bombs on London’s transport network killed 52 people.',
        ],
      }],
    },
    pl: {
      kicker: 'Madryt',
      headline: 'Bomby w podmiejskich pociągach Madrytu',
      lines: [
        'W porannym szczycie w czterech pociągach podmiejskich wybuchło dziesięć bomb ukrytych w plecakach. Zginęło 193 ludzi, a około 2 tysięcy zostało rannych.',
        'Był to najkrwawszy zamach terrorystyczny w Europie od zamachu nad Lockerbie w 1988 roku.',
      ],
      date: '11 marca 2004',
      where: { name: 'Atocha, Madryt' },
      more: [{
        label: 'Trzy dni przed wyborami',
        paras: [
          'Rząd obwinił baskijską ETA. Dowody szybko wskazały na islamskich terrorystów, a wyborcy trzy dni później ukarali rząd przy urnach.',
          'Rok później, 7 lipca 2005 roku, bomby w londyńskiej komunikacji zabiły 52 osoby.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'noughties-orange', type: 'story', era: 'noughties', y: 2004.9,
      kicker: 'Maidan · Kyiv',
      headline: 'The Orange Revolution: Ukraine refuses a rigged election',
      lines: [
        'The official count said the Moscow-backed Viktor Yanukovych had won the presidency. Hundreds of thousands of Ukrainians in orange filled Kyiv’s Independence Square in the freezing cold.',
        'The Supreme Court ordered a re-run, and Viktor Yushchenko won it on 26 December 2004.',
      ],
      date: 'November–December 2004',
      where: { name: 'Kyiv', at: [30.52, 50.45] },
      source: 'Wikipedia: Orange Revolution',
      more: [{
        label: 'The Polish role',
        paras: [
          'Poland’s president Aleksander Kwaśniewski was among the international mediators who helped broker a peaceful way out. Lech Wałęsa came to Kyiv to support the protesters.',
          'During the campaign Yushchenko had been poisoned with dioxin, which left his face badly scarred.',
        ],
      }],
    },
    pl: {
      kicker: 'Majdan · Kijów',
      headline: 'Pomarańczowa rewolucja: Ukraina nie zgadza się na sfałszowane wybory',
      lines: [
        'Według oficjalnych wyników wybory prezydenckie wygrał popierany przez Moskwę Wiktor Janukowycz. Setki tysięcy Ukraińców w pomarańczowych barwach wypełniły na mrozie kijowski plac Niepodległości.',
        'Sąd Najwyższy nakazał powtórzenie głosowania. 26 grudnia 2004 roku wygrał je Wiktor Juszczenko.',
      ],
      date: 'listopad–grudzień 2004',
      where: { name: 'Kijów' },
      more: [{
        label: 'Polska rola',
        paras: [
          'Prezydent Aleksander Kwaśniewski był jednym z międzynarodowych mediatorów, którzy pomogli znaleźć pokojowe wyjście. Do Kijowa przyjechał też Lech Wałęsa, żeby wesprzeć protestujących.',
          'W czasie kampanii Juszczenko został otruty dioksyną, która mocno oszpeciła mu twarz.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'noughties-tsunami', type: 'story', era: 'noughties', y: 2004.98, sober: true,
      kicker: 'Indian Ocean',
      headline: 'The Boxing Day tsunami',
      lines: [
        'A magnitude 9.1 undersea earthquake off Sumatra sent waves up to 30 metres high across the Indian Ocean.',
        'About 230,000 people were killed in 14 countries, from Indonesia to Sri Lanka, India, Thailand and as far as Somalia.',
      ],
      date: '26 December 2004',
      where: { name: 'Banda Aceh', at: [95.32, 5.55] },
      source: 'Wikipedia: 2004 Indian Ocean earthquake and tsunami',
      more: [{
        label: 'No warning',
        paras: [
          'The Pacific had a tsunami warning system. The Indian Ocean did not. In some places the waves arrived two hours after the quake, with no alert.',
          'A warning system for the Indian Ocean was set up in 2006.',
        ],
      }],
    },
    pl: {
      kicker: 'Ocean Indyjski',
      headline: 'Tsunami w drugi dzień świąt',
      lines: [
        'Podmorskie trzęsienie ziemi o magnitudzie 9,1 u wybrzeży Sumatry wywołało fale sięgające 30 metrów, które przeszły przez cały Ocean Indyjski.',
        'Zginęło około 230 tysięcy ludzi w 14 krajach, od Indonezji przez Sri Lankę, Indie i Tajlandię aż po Somalię.',
      ],
      date: '26 grudnia 2004',
      where: { name: 'Banda Aceh' },
      more: [{
        label: 'Bez ostrzeżenia',
        paras: [
          'Pacyfik miał system ostrzegania przed tsunami. Ocean Indyjski nie. W niektórych miejscach fale dotarły dwie godziny po wstrząsie, a nikt nikogo nie ostrzegł.',
          'System ostrzegania dla Oceanu Indyjskiego powstał w 2006 roku.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'noughties-jp2-death', type: 'story', era: 'noughties', y: 2005.25,
      kicker: 'Vatican · Poland',
      headline: 'John Paul II dies, and Poland goes quiet',
      lines: [
        'The Polish pope died on the evening of 2 April 2005, after 26 years as pope. In Poland people gathered in squares with candles; even rival football fans held hands in a truce.',
        'Millions of pilgrims travelled to Rome. At his funeral, crowds held up banners reading “Santo subito”: make him a saint now.',
      ],
      date: '2 April 2005',
      where: { name: 'Vatican City', at: [12.45, 41.9] },
      source: 'Wikipedia: Death and funeral of Pope John Paul II',
      more: [{
        label: 'Afterwards',
        paras: [
          'He was declared a saint in 2014, one of the fastest canonisations in modern times.',
          'His successor was a German cardinal, Joseph Ratzinger, who took the name Benedict XVI.',
        ],
      }],
    },
    pl: {
      kicker: 'Watykan · Polska',
      headline: 'Umiera Jan Paweł II, a Polska milknie',
      lines: [
        'Polski papież zmarł wieczorem 2 kwietnia 2005 roku, po 26 latach pontyfikatu. W Polsce ludzie gromadzili się na placach ze świecami, a nawet kibice zwaśnionych klubów podawali sobie ręce na znak zgody.',
        'Do Rzymu przyjechały miliony pielgrzymów. Na pogrzebie tłumy trzymały transparenty „Santo subito”: święty od zaraz.',
      ],
      date: '2 kwietnia 2005',
      where: { name: 'Watykan' },
      more: [{
        label: 'Co potem',
        paras: [
          'W 2014 roku ogłoszono go świętym. To jedna z najszybszych kanonizacji w czasach nowożytnych.',
          'Jego następcą został niemiecki kardynał Joseph Ratzinger, który przyjął imię Benedykt XVI.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'noughties-youtube', type: 'really', era: 'noughties', y: 2005.31,
      kicker: 'San Diego Zoo',
      claim: 'The first YouTube video is 19 seconds of a man talking about elephants’ trunks.',
      verdict: 'True',
      date: '23 April 2005',
      where: { name: 'San Diego Zoo', at: [-117.15, 32.74] },
      explain: [
        '“Me at the zoo” was uploaded by Jawed Karim, one of YouTube’s three founders, standing in front of the elephants.',
        'Eighteen months later Google bought YouTube for $1.65 billion.',
      ],
      source: 'Wikipedia: Me at the zoo; YouTube',
    },
    pl: {
      kicker: 'Zoo w San Diego',
      claim: 'Pierwszy film na YouTube to 19 sekund, w których facet opowiada o trąbach słoni.',
      verdict: 'Prawda',
      date: '23 kwietnia 2005',
      where: { name: 'Zoo w San Diego' },
      explain: [
        '„Me at the zoo” wrzucił Jawed Karim, jeden z trzech założycieli YouTube’a, stojąc przed wybiegiem słoni.',
        'Półtora roku później Google kupił YouTube’a za 1,65 miliarda dolarów.',
      ],
    },
  },
  {
    en: {
      id: 'noughties-katrina', type: 'story', era: 'noughties', y: 2005.66, sober: true,
      kicker: 'New Orleans',
      headline: 'Hurricane Katrina breaks the levees of New Orleans',
      lines: [
        'The storm itself passed east of the city. Then the flood walls and levees failed, and about 80% of New Orleans went under water.',
        'Thousands of people who couldn’t leave were stranded on roofs and in the Superdome for days. More than 1,300 people died.',
      ],
      date: '29 August 2005',
      where: { name: 'New Orleans', at: [-90.07, 29.95] },
      source: 'Wikipedia: Hurricane Katrina; Effects of Hurricane Katrina in New Orleans',
      more: [{
        label: 'Who was left behind',
        paras: [
          'Those who couldn’t get out were mostly poor, elderly and Black residents without cars. The slow federal response became a national scandal.',
        ],
      }],
    },
    pl: {
      kicker: 'Nowy Orlean',
      headline: 'Huragan Katrina przerywa wały Nowego Orleanu',
      lines: [
        'Sam huragan przeszedł na wschód od miasta. Potem puściły mury przeciwpowodziowe i wały, a pod wodą znalazło się około 80% Nowego Orleanu.',
        'Tysiące ludzi, którzy nie mogli wyjechać, przez całe dni koczowało na dachach i w hali Superdome. Zginęło ponad 1300 osób.',
      ],
      date: '29 sierpnia 2005',
      where: { name: 'Nowy Orlean' },
      more: [{
        label: 'Kogo zostawiono',
        paras: [
          'W mieście zostali głównie biedni, starsi i czarni mieszkańcy bez samochodów. Powolna reakcja władz federalnych stała się ogólnokrajowym skandalem.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'noughties-merkel-quiz', type: 'quiz', era: 'noughties', y: 2005.89,
      kicker: 'Quick quiz · Berlin',
      question: 'In 2005 Germany got its first female chancellor, who had grown up in communist East Germany. Who was she?',
      options: ['Ursula von der Leyen', 'Angela Merkel', 'Annegret Kramp-Karrenbauer', 'Petra Kelly'],
      answer: 1,
      explain: 'Angela Merkel, a physicist and pastor’s daughter raised in East Germany. She led Germany for 16 years, until 2021, through the euro crisis, the 2015 refugee crisis and the pandemic.',
      where: { name: 'Berlin', at: [13.4, 52.52] },
      source: 'Wikipedia: Angela Merkel',
    },
    pl: {
      kicker: 'Szybki quiz · Berlin',
      question: 'W 2005 roku Niemcy dostały pierwszą kobietę na stanowisku kanclerza, wychowaną w komunistycznej NRD. Kto to był?',
      options: ['Ursula von der Leyen', 'Angela Merkel', 'Annegret Kramp-Karrenbauer', 'Petra Kelly'],
      explain: 'Angela Merkel, fizyczka i córka pastora, wychowana w NRD. Rządziła Niemcami 16 lat, do 2021 roku, przez kryzys strefy euro, kryzys uchodźczy w 2015 roku i pandemię.',
      where: { name: 'Berlin' },
    },
  },
  {
    en: {
      id: 'noughties-pluto', type: 'really', era: 'noughties', y: 2006.65,
      kicker: 'Prague · Solar System',
      claim: 'Pluto stopped being a planet in 2006.',
      verdict: 'True',
      date: '24 August 2006',
      where: { name: 'Prague', at: [14.42, 50.09] },
      explain: [
        'Astronomers kept finding similar icy worlds in the outer Solar System, one of them bigger than Pluto by mass. Either they were all planets, or Pluto wasn’t.',
        'Meeting in Prague, the International Astronomical Union reclassified Pluto as a “dwarf planet”. A NASA probe launched to Pluto that January flew past it in 2015 anyway.',
      ],
      source: 'Wikipedia: Pluto; IAU definition of planet; New Horizons',
    },
    pl: {
      kicker: 'Praga · Układ Słoneczny',
      claim: 'Pluton przestał być planetą w 2006 roku.',
      verdict: 'Prawda',
      date: '24 sierpnia 2006',
      where: { name: 'Praga' },
      explain: [
        'Astronomowie odkrywali coraz więcej podobnych lodowych światów na obrzeżach Układu Słonecznego, w tym jeden masywniejszy od Plutona. Albo wszystkie były planetami, albo Pluton nie był.',
        'Na zjeździe w Pradze Międzynarodowa Unia Astronomiczna przeklasyfikowała Plutona na „planetę karłowatą”. Sonda NASA, która wystartowała do niego w styczniu tego roku, i tak przeleciała obok w 2015 roku.',
      ],
    },
  },
  {
    en: {
      id: 'noughties-euro-2012', type: 'story', era: 'noughties', y: 2007.29,
      kicker: 'Cardiff · Warsaw · Kyiv',
      headline: 'Poland and Ukraine win the right to host Euro 2012',
      lines: [
        'In April 2007 UEFA surprised almost everyone by choosing Poland and Ukraine over Italy to host the European football championship.',
        'It set off a building rush: new stadiums, airports, motorways and railway stations, much of it paid for with EU funds.',
      ],
      date: '18 April 2007',
      where: { name: 'Warsaw', at: [21.01, 52.23] },
      source: 'Wikipedia: UEFA Euro 2012',
      more: [{
        label: 'How it went',
        paras: [
          'The tournament in June 2012 was widely praised as a success. Spain won it, beating Italy 4–0 in the final in Kyiv.',
          'Two years later, Ukraine’s eastern host city, Donetsk, was in a war zone.',
        ],
      }],
    },
    pl: {
      kicker: 'Cardiff · Warszawa · Kijów',
      headline: 'Polska i Ukraina dostają Euro 2012',
      lines: [
        'W kwietniu 2007 roku UEFA zaskoczyła prawie wszystkich i powierzyła organizację mistrzostw Europy w piłce nożnej Polsce i Ukrainie, a nie Włochom.',
        'Ruszył wyścig z czasem: nowe stadiony, lotniska, autostrady i dworce, w dużej części budowane z funduszy unijnych.',
      ],
      date: '18 kwietnia 2007',
      where: { name: 'Warszawa' },
      more: [{
        label: 'Jak poszło',
        paras: [
          'Turniej w czerwcu 2012 roku powszechnie uznano za udany. Wygrała Hiszpania, pokonując w finale w Kijowie Włochy 4:0.',
          'Dwa lata później wschodnie miasto-gospodarz z Ukrainy, Donieck, znalazło się w strefie wojny.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'noughties-emigration', type: 'numbers', era: 'noughties', y: 2007.9,
      kicker: 'Poland · UK · Ireland',
      value: 2.3, decimals: 1, unit: 'million Poles',
      headline: 'Living abroad by 2007, three years after Poland joined the EU',
      lines: [
        'In 2004 Britain, Ireland and Sweden opened their job markets to the new EU members straight away. Young Poles went in huge numbers.',
        'In the 2011 census, Polish was the most common main language after English in England and Wales taken together. Polish shops appeared on high streets across Britain.',
      ],
      date: '2004–2007',
      where: { name: 'London', at: [-0.13, 51.51] },
      source: 'ONS, Language in England and Wales: 2011; Wikipedia: Poles in the United Kingdom',
      more: [{
        label: 'What it changed',
        paras: [
          'Money sent home helped many families, but some Polish towns lost a big share of their young people. Many emigrants returned in later years as wages in Poland rose.',
        ],
      }],
    },
    pl: {
      kicker: 'Polska · Wielka Brytania · Irlandia',
      unit: 'mln Polaków',
      headline: 'Tylu Polaków mieszkało za granicą w 2007 roku, trzy lata po wejściu do UE',
      lines: [
        'W 2004 roku Wielka Brytania, Irlandia i Szwecja od razu otworzyły rynki pracy dla nowych członków Unii. Młodzi Polacy wyjeżdżali masowo.',
        'Według spisu z 2011 roku polski był w Anglii i Walii drugim po angielskim najczęściej wskazywanym językiem głównym. W wielu brytyjskich miastach powstały polskie sklepy.',
      ],
      date: '2004–2007',
      where: { name: 'Londyn' },
      more: [{
        label: 'Co to zmieniło',
        paras: [
          'Pieniądze przesyłane do domu pomogły wielu rodzinom, ale niektóre polskie miasteczka straciły dużą część młodych. Wielu emigrantów wróciło w kolejnych latach, gdy płace w Polsce rosły.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'noughties-which-first', type: 'swipe', era: 'noughties', mode: 'first', y: 2007.95,
      kicker: 'Which came first?',
      headline: 'The 2000s: which came first?',
      where: { name: 'San Francisco', at: [-122.42, 37.78] },
      source: 'Wikipedia: Facebook; 2004 enlargement of the European Union; YouTube; iPhone (1st generation); Wikipedia; Twitter',
      items: [
        { text: 'Facebook launches | Poland joins the EU', answer: true, note: 'Facebook launched in February 2004. Poland joined the EU on 1 May 2004.' },
        { text: 'The iPhone | YouTube', answer: false, note: 'YouTube came first, in 2005. The iPhone went on sale in 2007.' },
        { text: 'Wikipedia | 9/11', answer: true, note: 'Wikipedia launched in January 2001, eight months before the attacks.' },
        { text: 'Twitter | Facebook', answer: false, note: 'Facebook launched in 2004. Twitter followed in 2006.' },
      ],
    },
    pl: {
      kicker: 'Co było wcześniej?',
      headline: 'Lata 2000: co było wcześniej?',
      where: { name: 'San Francisco' },
      items: [
        { text: 'Start Facebooka | Polska wchodzi do UE', note: 'Facebook ruszył w lutym 2004 roku. Polska weszła do UE 1 maja 2004 roku.' },
        { text: 'iPhone | YouTube', note: 'YouTube był pierwszy, w 2005 roku. iPhone trafił do sprzedaży w 2007.' },
        { text: 'Wikipedia | 11 września', note: 'Wikipedia ruszyła w styczniu 2001 roku, osiem miesięcy przed zamachami.' },
        { text: 'Twitter | Facebook', note: 'Facebook ruszył w 2004 roku. Twitter dołączył w 2006.' },
      ],
    },
  },
  {
    en: {
      id: 'noughties-brics', type: 'really', era: 'noughties', y: 2001.85,
      kicker: 'Brazil · Russia · India · China',
      claim: 'BRICS started life as a label in a bank’s research paper.',
      verdict: 'True',
      explain: [
        'In November 2001 Jim O’Neill, an economist at Goldman Sachs, grouped Brazil, Russia, India and China as the “BRICs”: big emerging economies that would matter more and more.',
        'The four governments liked the idea. Their leaders held a first summit in 2009, South Africa joined in 2010, and the group has kept growing since.',
      ],
      date: 'November 2001',
      where: { name: 'Yekaterinburg', at: [60.6, 56.84] },
      source: 'Wikipedia: BRICS; Jim O’Neill, Baron O’Neill of Gatley',
    },
    pl: {
      kicker: 'Brazylia · Rosja · Indie · Chiny',
      claim: 'BRICS zaczęło się od etykiety w raporcie banku.',
      verdict: 'Prawda',
      explain: [
        'W listopadzie 2001 roku Jim O’Neill, ekonomista Goldman Sachs, zebrał Brazylię, Rosję, Indie i Chiny pod nazwą „BRIC”: wielkie gospodarki wschodzące, które miały coraz więcej znaczyć.',
        'Rządom tych krajów pomysł się spodobał. Ich przywódcy spotkali się na pierwszym szczycie w 2009 roku, w 2010 roku dołączyła Republika Południowej Afryki, a grupa wciąż się rozrasta.',
      ],
      date: 'listopad 2001',
      where: { name: 'Jekaterynburg' },
    },
  },
];
