import type { Bi } from '../../localize';

export const sixtiesMore: Bi[] = [
  {
    en: {
      id: 'sixties-berlin-wall', type: 'story', era: 'sixties', y: 1961.62,
      kicker: 'Berlin',
      headline: 'Berlin wakes up to find a wall through the middle of it',
      lines: [
        'About 3.5 million East Germans had fled west by 1961, most of them through Berlin. The regime was bleeding people.',
        'Overnight on 13 August 1961 soldiers rolled out barbed wire across the city. Within days it was turning into a concrete wall.',
      ],
      date: '13 August 1961',
      where: { name: 'Berlin', at: [13.38, 52.51] },
      source: 'Wikipedia: Berlin Wall; Deaths at the Berlin Wall',
      more: [{
        label: '28 years',
        paras: [
          'East Germany called it the “Anti-Fascist Protection Rampart”. Its guns pointed inward.',
          'At least 140 people died at the Berlin Wall or in connection with its border regime, including escapees, bystanders and guards. The crossings opened on 9 November 1989.',
        ],
        facts: [{ k: 'Built', v: '13 Aug 1961' }, { k: 'Killed at the Wall', v: '140+' }, { k: 'Fell', v: '9 Nov 1989' }],
      }],
    },
    pl: {
      kicker: 'Berlin',
      headline: 'Berlin budzi się z murem przez środek miasta',
      lines: [
        'Do 1961 roku na Zachód uciekło około 3,5 miliona mieszkańców NRD, większość przez Berlin. Państwo wykrwawiało się z ludzi.',
        'W nocy na 13 sierpnia 1961 roku żołnierze rozciągnęli przez miasto drut kolczasty. Po kilku dniach zaczął w jego miejscu rosnąć betonowy mur.',
      ],
      date: '13 sierpnia 1961',
      where: { name: 'Berlin' },
      more: [{
        label: '28 lat',
        paras: [
          'NRD nazywała go „antyfaszystowskim wałem ochronnym”. Jego karabiny celowały do środka.',
          'Co najmniej 140 osób straciło życie przy murze berlińskim lub w związku z ochroną granicy. Byli wśród nich uciekinierzy, osoby postronne i strażnicy. Przejścia otwarto 9 listopada 1989 roku.',
        ],
        facts: [{ k: 'Budowa', v: '13 sie 1961' }, { k: 'Zabici przy murze', v: '140+' }, { k: 'Upadek', v: '9 lis 1989' }],
      }],
    },
  },
  {
    en: {
      id: 'sixties-tereshkova', type: 'really', era: 'sixties', y: 1963.46,
      kicker: 'Vostok 6',
      claim: 'The first woman went to space twenty years before the first American woman.',
      verdict: 'True',
      date: '16 June 1963',
      where: { name: 'Baikonur', at: [63.31, 45.92] },
      explain: [
        'Valentina Tereshkova, a former textile worker and amateur parachutist, orbited the Earth 48 times in almost three days, alone.',
        'NASA flew its first woman, Sally Ride, only in 1983.',
      ],
      source: 'Wikipedia: Valentina Tereshkova; Sally Ride',
    },
    pl: {
      kicker: 'Wostok 6',
      claim: 'Pierwsza kobieta poleciała w kosmos dwadzieścia lat przed pierwszą Amerykanką.',
      verdict: 'Prawda',
      date: '16 czerwca 1963',
      where: { name: 'Bajkonur' },
      explain: [
        'Walentina Tierieszkowa, była włókniarka i spadochroniarka amatorka, okrążyła Ziemię 48 razy w niemal trzy dni, sama.',
        'NASA wysłała pierwszą kobietę, Sally Ride, dopiero w 1983 roku.',
      ],
    },
  },
  {
    en: {
      id: 'sixties-march-on-washington', type: 'story', era: 'sixties', y: 1963.66,
      kicker: 'Washington, D.C.',
      headline: 'Martin Luther King tells 250,000 people “I have a dream”',
      lines: [
        'The March on Washington for Jobs and Freedom filled the Mall in front of the Lincoln Memorial.',
        'King had a prepared text. Partway through, the singer Mahalia Jackson called out to tell them about the dream, and he went off script.',
      ],
      date: '28 August 1963',
      where: { name: 'Lincoln Memorial', at: [-77.05, 38.89] },
      source: 'Wikipedia: I Have a Dream; March on Washington for Jobs and Freedom',
      more: [{
        label: 'What it won',
        paras: [
          'The Civil Rights Act banning segregation in public places followed in 1964, and the Voting Rights Act in 1965.',
          'King was assassinated in Memphis on 4 April 1968. He was 39.',
        ],
        facts: [{ k: 'Crowd', v: '≈250,000' }, { k: 'Civil Rights Act', v: '1964' }, { k: 'King killed', v: '4 Apr 1968' }],
      }],
    },
    pl: {
      kicker: 'Waszyngton',
      headline: 'Martin Luther King mówi do 250 tysięcy ludzi: „I have a dream”',
      lines: [
        'Marsz na Waszyngton o pracę i wolność wypełnił cały plac przed pomnikiem Lincolna.',
        'King miał przygotowany tekst. W pewnej chwili śpiewaczka Mahalia Jackson zawołała, żeby opowiedział im o marzeniu, i King zaczął mówić z głowy. Tak powstało przemówienie „Mam marzenie”.',
      ],
      date: '28 sierpnia 1963',
      where: { name: 'Pomnik Lincolna' },
      more: [{
        label: 'Co to dało',
        paras: [
          'W 1964 roku przyszła ustawa o prawach obywatelskich, zakazująca segregacji w miejscach publicznych, a w 1965 ustawa o prawie wyborczym.',
          'King został zastrzelony w Memphis 4 kwietnia 1968 roku. Miał 39 lat.',
        ],
        facts: [{ k: 'Tłum', v: '≈250 tys.' }, { k: 'Civil Rights Act', v: '1964' }, { k: 'Zabójstwo Kinga', v: '4 kwi 1968' }],
      }],
    },
  },
  {
    en: {
      id: 'sixties-jfk', type: 'story', era: 'sixties', y: 1963.9,
      kicker: 'Dallas · Texas',
      headline: 'President Kennedy is shot in Dallas',
      lines: [
        'John F. Kennedy was riding in an open car through Dealey Plaza when shots were fired. He died within the hour.',
        'Lee Harvey Oswald was arrested that afternoon. Two days later, in front of TV cameras, nightclub owner Jack Ruby shot him dead.',
      ],
      date: '22 November 1963',
      where: { name: 'Dallas', at: [-96.81, 32.78] },
      source: 'Wikipedia: Assassination of John F. Kennedy; Warren Commission',
      more: [{
        label: 'The questions that never stopped',
        paras: [
          'The Warren Commission concluded in 1964 that Oswald acted alone. Polls have shown for decades that most Americans don’t believe it.',
          'Lyndon Johnson was sworn in aboard Air Force One the same afternoon.',
        ],
      }],
    },
    pl: {
      kicker: 'Dallas · Teksas',
      headline: 'Prezydent Kennedy zastrzelony w Dallas',
      lines: [
        'John F. Kennedy jechał odkrytym samochodem przez Dealey Plaza, gdy padły strzały. Zmarł w ciągu godziny.',
        'Lee Harvey Oswald został aresztowany tego samego popołudnia. Dwa dni później, na oczach kamer telewizyjnych, zastrzelił go właściciel nocnego klubu Jack Ruby.',
      ],
      date: '22 listopada 1963',
      where: { name: 'Dallas' },
      more: [{
        label: 'Pytania, które nie ucichły',
        paras: [
          'Komisja Warrena orzekła w 1964 roku, że Oswald działał sam. Sondaże od dziesięcioleci pokazują, że większość Amerykanów w to nie wierzy.',
          'Lyndon Johnson złożył przysięgę na pokładzie Air Force One tego samego popołudnia.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'sixties-civil-rights-quiz', type: 'quiz', era: 'sixties', y: 1964.5,
      kicker: 'Quick quiz · Civil rights',
      question: 'In which year did the US Civil Rights Act outlaw segregation in public places?',
      options: ['1954', '1964', '1968', '1971'],
      answer: 1,
      explain: '1964. President Johnson signed it on 2 July. 1954 was Brown v. Board of Education, when the Supreme Court ruled segregated schools unconstitutional; 1968 was the year King was killed.',
      where: { name: 'Washington, D.C.', at: [-77.04, 38.9] },
      source: 'Wikipedia: Civil Rights Act of 1964; Brown v. Board of Education',
    },
    pl: {
      kicker: 'Szybki quiz · Prawa obywatelskie',
      question: 'W którym roku amerykańska ustawa o prawach obywatelskich zakazała segregacji w miejscach publicznych?',
      options: ['1954', '1964', '1968', '1971'],
      explain: 'W 1964. Prezydent Johnson podpisał ją 2 lipca. 1954 to orzeczenie Sądu Najwyższego w sprawie Brown przeciw Radzie Edukacji, uznające segregację w szkołach za niekonstytucyjną, a 1968 to rok zabójstwa Kinga.',
      where: { name: 'Waszyngton' },
    },
  },
  {
    en: {
      id: 'sixties-vietnam-timeline', type: 'timeline', era: 'sixties', y: 1965,
      kicker: 'Drag through the Vietnam War',
      headline: 'America in Vietnam, from a gulf incident to a helicopter on a roof',
      start: 1964.4, end: 1975.5,
      where: { name: 'Saigon (Ho Chi Minh City)', at: [106.66, 10.76] },
      source: 'Wikipedia: Vietnam War; Gulf of Tonkin incident; Tet Offensive; Paris Peace Accords; Fall of Saigon',
      events: [
        { date: 'Aug 1964', t: 1964.6, title: 'The Gulf of Tonkin', text: 'After a clash on 2 August and a mistaken report of a second attack, Congress gives Johnson broad authority to use force.' },
        { date: 'Mar 1965', t: 1965.18, title: 'Marines land at Da Nang', text: 'The first US combat troops arrive. By 1968 there are over half a million.' },
        { date: 'Jan 1968', t: 1968.08, title: 'The Tet Offensive', text: 'Communist forces attack cities across the South. They lose militarily, but Americans stop believing the war can be won.' },
        { date: 'Jan 1973', t: 1973.07, title: 'Paris Peace Accords', text: 'A ceasefire. The last US combat troops leave in March.' },
        { date: '30 Apr 1975', t: 1975.33, title: 'Saigon falls', text: 'North Vietnamese tanks enter the city. Helicopters lift the last Americans off the embassy roof.' },
      ],
      more: [{
        label: 'The cost',
        paras: [
          'About 58,000 Americans died. Vietnamese deaths, soldiers and civilians from both sides, ran into the millions.',
          'Vietnam was reunified under communist rule in 1976.',
        ],
      }],
    },
    pl: {
      kicker: 'Wojna w Wietnamie na osi czasu',
      headline: 'Ameryka w Wietnamie: od incydentu w zatoce do helikoptera na dachu',
      where: { name: 'Sajgon (Ho Chi Minh)' },
      events: [
        { date: 'sie 1964', title: 'Zatoka Tonkińska', text: 'Po starciu 2 sierpnia i błędnym doniesieniu o drugim ataku Kongres daje Johnsonowi szerokie uprawnienia do użycia siły.' },
        { date: 'mar 1965', title: 'Marines lądują w Da Nang', text: 'Przybywają pierwsze amerykańskie oddziały bojowe. W 1968 roku jest ich już ponad pół miliona.' },
        { date: 'sty 1968', title: 'Ofensywa Tet', text: 'Komuniści atakują miasta w całym Południu. Militarnie przegrywają, ale Amerykanie przestają wierzyć, że wojnę da się wygrać.' },
        { date: 'sty 1973', title: 'Porozumienia paryskie', text: 'Zawieszenie broni. Ostatnie amerykańskie oddziały bojowe wyjeżdżają w marcu.' },
        { date: '30 kwi 1975', title: 'Upadek Sajgonu', text: 'Do miasta wjeżdżają czołgi Północy. Helikoptery zabierają ostatnich Amerykanów z dachu ambasady.' },
      ],
      more: [{
        label: 'Cena',
        paras: [
          'Zginęło około 58 tysięcy Amerykanów. Liczbę zabitych Wietnamczyków, żołnierzy i cywilów z obu stron, liczy się w milionach.',
          'W 1976 roku Wietnam zjednoczono pod rządami komunistów.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'sixties-six-day-war', type: 'story', era: 'sixties', y: 1967.43,
      kicker: 'Middle East',
      headline: 'In six days, Israel takes Sinai, Gaza, the West Bank and the Golan',
      lines: [
        'Facing a build-up of Egyptian troops, Israel struck first on 5 June 1967, destroying most of Egypt’s air force on the ground in a few hours.',
        'By 10 June it held Sinai, Gaza, the West Bank, East Jerusalem and the Golan Heights.',
      ],
      date: '5–10 June 1967',
      where: { name: 'Jerusalem', at: [35.23, 31.78] },
      source: 'Wikipedia: Six-Day War; 1968 Polish political crisis',
      more: [{
        label: 'The echo in Poland',
        paras: [
          'Moscow backed the Arab side, and Poland broke off relations with Israel. Party leader Gomułka spoke of a Jewish “fifth column” in Poland.',
          'It was the start of the antisemitic campaign that would explode in March 1968.',
        ],
      }],
    },
    pl: {
      kicker: 'Bliski Wschód',
      headline: 'W sześć dni Izrael zajmuje Synaj, Gazę, Zachodni Brzeg i Golan',
      lines: [
        'Wobec koncentracji wojsk egipskich Izrael uderzył pierwszy, 5 czerwca 1967 roku, i w kilka godzin zniszczył na ziemi większość egipskiego lotnictwa.',
        'Do 10 czerwca zajął Synaj, Strefę Gazy, Zachodni Brzeg, Wschodnią Jerozolimę i Wzgórza Golan.',
      ],
      date: '5–10 czerwca 1967',
      where: { name: 'Jerozolima' },
      more: [{
        label: 'Echo w Polsce',
        paras: [
          'Moskwa poparła stronę arabską, a Polska zerwała stosunki z Izraelem. Gomułka mówił o żydowskiej „piątej kolumnie” w Polsce.',
          'To był początek antysemickiej kampanii, która wybuchła w marcu 1968 roku.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'sixties-march-1968', type: 'story', era: 'sixties', y: 1968.18,
      kicker: 'Warsaw University',
      headline: 'March 1968: students protest, and the party blames the Jews',
      lines: [
        'The authorities banned a production of Mickiewicz’s play “Dziady” for its anti-Russian lines. On 8 March students at Warsaw University protested and were beaten by the police.',
        'The regime blamed “Zionists” and launched an antisemitic purge. Jews lost their jobs and were pushed to emigrate.',
      ],
      date: '8 March 1968',
      where: { name: 'University of Warsaw', at: [21.02, 52.24] },
      source: 'Wikipedia: 1968 Polish political crisis',
      more: [{
        label: 'Who left',
        paras: [
          'About 13,000 people of Jewish origin left Poland in the following years, many on one-way travel documents that stripped them of citizenship.',
          'In 2018, on the 50th anniversary, the Polish president asked those expelled for forgiveness.',
        ],
      }],
    },
    pl: {
      kicker: 'Uniwersytet Warszawski',
      headline: 'Marzec ’68: studenci protestują, a partia obwinia Żydów',
      lines: [
        'Władze zdjęły z afisza „Dziady” Mickiewicza za antyrosyjskie kwestie. 8 marca studenci Uniwersytetu Warszawskiego zaprotestowali i zostali pobici przez milicję i „aktyw robotniczy”.',
        'Reżim obwinił „syjonistów” i rozpętał antysemicką czystkę. Żydów zwalniano z pracy i wypychano z kraju.',
      ],
      date: '8 marca 1968',
      where: { name: 'Uniwersytet Warszawski' },
      more: [{
        label: 'Kto wyjechał',
        paras: [
          'W kolejnych latach Polskę opuściło około 13 tysięcy osób pochodzenia żydowskiego, wielu na dokumentach podróży w jedną stronę, które odbierały im obywatelstwo.',
          'W 2018 roku, w 50. rocznicę, prezydent Polski poprosił wygnanych o wybaczenie.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'sixties-prague-spring', type: 'story', era: 'sixties', y: 1968.64,
      kicker: 'Prague',
      headline: 'Tanks end the Prague Spring, and some of them are Polish',
      lines: [
        'Czechoslovakia’s new leader Alexander Dubček promised “socialism with a human face”: free speech, less censorship, no more show trials.',
        'On the night of 20–21 August 1968, Warsaw Pact armies invaded. Polish troops were among them.',
      ],
      date: '20–21 August 1968',
      where: { name: 'Prague', at: [14.42, 50.09] },
      source: 'Wikipedia: Prague Spring; Warsaw Pact invasion of Czechoslovakia; Jan Palach; Ryszard Siwiec',
      more: [{
        label: 'Aftermath',
        paras: [
          'In January 1969 the student Jan Palach set himself on fire in Wenceslas Square in protest. He died three days later.',
          'Four months earlier, in September 1968, a Polish accountant, Ryszard Siwiec, had set himself on fire in protest at a stadium in Warsaw. At the time almost nobody heard about it.',
        ],
      }],
    },
    pl: {
      kicker: 'Praga',
      headline: 'Czołgi kończą praską wiosnę. Niektóre z nich są polskie',
      lines: [
        'Nowy przywódca Czechosłowacji Alexander Dubček obiecywał „socjalizm z ludzką twarzą”: wolność słowa, mniej cenzury, koniec procesów pokazowych.',
        'W nocy z 20 na 21 sierpnia 1968 roku wkroczyły armie Układu Warszawskiego. Wśród nich byli polscy żołnierze.',
      ],
      date: '20–21 sierpnia 1968',
      where: { name: 'Praga' },
      more: [{
        label: 'Co potem',
        paras: [
          'W styczniu 1969 roku student Jan Palach podpalił się na placu Wacława w proteście. Zmarł trzy dni później.',
          'Cztery miesiące wcześniej, we wrześniu 1968 roku, Ryszard Siwiec, księgowy z Przemyśla, podpalił się w proteście na Stadionie Dziesięciolecia w Warszawie. Wtedy prawie nikt się o tym nie dowiedział.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'sixties-woodstock', type: 'numbers', era: 'sixties', y: 1969.62,
      kicker: 'Bethel · New York State',
      value: 400, unit: 'thousand people',
      headline: 'Turned up at Woodstock, on a dairy farm',
      lines: [
        'The organisers expected maybe 50,000. Hundreds of thousands came, fences came down and it became a free festival.',
        'It rained, food ran out, roads were blocked for miles. Jimi Hendrix closed it on Monday morning to a field of about 30,000 who were left.',
      ],
      date: '15–18 August 1969',
      where: { name: 'Bethel, New York', at: [-74.88, 41.7] },
      source: 'Wikipedia: Woodstock',
    },
    pl: {
      kicker: 'Bethel · stan Nowy Jork',
      unit: 'tys. ludzi',
      headline: 'Tylu przyszło na Woodstock, na farmę mleczną',
      lines: [
        'Organizatorzy liczyli może na 50 tysięcy. Przyszły setki tysięcy, płoty runęły i festiwal stał się darmowy.',
        'Padało, zabrakło jedzenia, drogi były zakorkowane na kilometry. Jimi Hendrix zamknął festiwal w poniedziałek rano przed mniej więcej 30 tysiącami ludzi, którzy zostali.',
      ],
      date: '15–18 sierpnia 1969',
      where: { name: 'Bethel, Nowy Jork' },
    },
  },
  {
    en: {
      id: 'sixties-brandt-kneels', type: 'story', era: 'sixties', y: 1970.93,
      kicker: 'Warsaw',
      headline: 'A West German chancellor falls to his knees in Warsaw',
      lines: [
        'Willy Brandt came to Warsaw to sign a treaty accepting Poland’s western border. At the memorial to the Warsaw Ghetto heroes, he laid a wreath, then knelt in silence.',
        'It wasn’t planned. A photo of it went around the world.',
      ],
      date: '7 December 1970',
      where: { name: 'Warsaw', at: [20.99, 52.25] },
      source: 'Wikipedia: Warschauer Kniefall; Treaty of Warsaw (1970)',
      more: [{
        label: 'Two reactions',
        paras: [
          'Many West Germans thought he had gone too far. In 1971 he won the Nobel Peace Prize for his “Ostpolitik”.',
          'In communist Poland the photo was mostly censored, because the memorial was to Jewish fighters.',
        ],
      }],
    },
    pl: {
      kicker: 'Warszawa',
      headline: 'Kanclerz RFN pada na kolana w Warszawie',
      lines: [
        'Willy Brandt przyjechał do Warszawy podpisać układ uznający zachodnią granicę Polski. Pod pomnikiem Bohaterów Getta złożył wieniec i w milczeniu uklęknął.',
        'Nikt tego nie planował. Zdjęcie obiegło cały świat.',
      ],
      date: '7 grudnia 1970',
      where: { name: 'Warszawa' },
      more: [{
        label: 'Dwie reakcje',
        paras: [
          'Wielu Niemców z RFN uznało, że posunął się za daleko. W 1971 roku dostał Pokojową Nagrodę Nobla za swoją „Ostpolitik”.',
          'W PRL zdjęcie w większości ocenzurowano, bo pomnik upamiętniał żydowskich bojowników.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'sixties-december-1970', type: 'story', era: 'sixties', y: 1970.96, sober: true,
      kicker: 'Gdańsk · Gdynia · Szczecin',
      headline: 'December 1970: the army shoots at shipyard workers',
      lines: [
        'Twelve days before Christmas the government raised food prices sharply. Workers on the Baltic coast went on strike and marched on party buildings.',
        'In Gdynia on 17 December soldiers fired on workers coming off the train to work. Across the coast, 45 people were killed.',
      ],
      date: '14–22 December 1970',
      where: { name: 'Gdynia', at: [18.53, 54.52] },
      source: 'Wikipedia: Polish 1970 protests',
      more: [{
        label: 'What it led to',
        paras: [
          'Gomułka fell. His successor Edward Gierek went to the shipyards to talk to the workers face to face.',
          'The shipyard workers never forgot. In 1980 one of their demands was a monument to the dead of December 1970.',
        ],
        facts: [{ k: 'Killed', v: '45' }, { k: '“Black Thursday”', v: '17 Dec' }, { k: 'Gomułka out', v: '20 Dec 1970' }],
      }],
    },
    pl: {
      kicker: 'Gdańsk · Gdynia · Szczecin',
      headline: 'Grudzień ’70: wojsko strzela do stoczniowców',
      lines: [
        'Na dwanaście dni przed świętami rząd ostro podniósł ceny żywności. Robotnicy na Wybrzeżu zastrajkowali i ruszyli pod komitety partii.',
        '17 grudnia w Gdyni wojsko strzelało do robotników wysiadających z pociągu w drodze do pracy. Na całym Wybrzeżu zginęło 45 osób.',
      ],
      date: '14–22 grudnia 1970',
      where: { name: 'Gdynia' },
      more: [{
        label: 'Do czego to doprowadziło',
        paras: [
          'Gomułka upadł. Jego następca Edward Gierek pojechał do stoczni, żeby rozmawiać z robotnikami twarzą w twarz.',
          'Stoczniowcy nie zapomnieli. W 1980 roku jednym z ich postulatów był pomnik ofiar Grudnia ’70.',
        ],
        facts: [{ k: 'Zabici', v: '45' }, { k: 'Czarny czwartek', v: '17 gru' }, { k: 'Odejście Gomułki', v: '20 gru 1970' }],
      }],
    },
  },
  {
    en: {
      id: 'sixties-maluch', type: 'numbers', era: 'sixties', y: 1973.4,
      kicker: 'Bielsko-Biała · Tychy',
      value: 3.3, decimals: 1, unit: 'million cars',
      headline: 'Polish-built Fiat 126p “Maluch”',
      lines: [
        'Edward Gierek’s Poland borrowed heavily from the West to buy licences and modernise. One result: a tiny Italian car built under licence from 1973.',
        'It was Poland’s car for a generation: families of four drove it to the seaside with the luggage on the roof.',
      ],
      date: '1973–2000',
      where: { name: 'Bielsko-Biała', at: [19.04, 49.82] },
      source: 'Wikipedia: Fiat 126; Edward Gierek',
      more: [{
        label: 'The bill',
        paras: [
          'The loans fed a boom in the early 1970s. By the end of the decade the debt was crushing, shops were emptying and new price rises led straight to the strikes of 1980.',
        ],
      }],
    },
    pl: {
      kicker: 'Bielsko-Biała · Tychy',
      unit: 'mln samochodów',
      headline: 'Tyle Maluchów, czyli Fiatów 126p, zbudowano w Polsce',
      lines: [
        'Polska Gierka pożyczała na Zachodzie mnóstwo pieniędzy na licencje i modernizację. Jeden z efektów: od 1973 roku produkowany na licencji maleńki włoski samochód.',
        'Przez całe pokolenie był polskim autem rodzinnym: czteroosobowe rodziny jeździły nim nad morze z bagażem na dachu.',
      ],
      date: '1973–2000',
      where: { name: 'Bielsko-Biała' },
      more: [{
        label: 'Rachunek',
        paras: [
          'Kredyty napędzały boom na początku lat 70. Pod koniec dekady dług przytłaczał, półki w sklepach pustoszały, a kolejne podwyżki cen doprowadziły prosto do strajków 1980 roku.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'sixties-chile', type: 'story', era: 'sixties', y: 1973.7,
      kicker: 'Santiago',
      headline: 'Jets bomb the presidential palace in Chile',
      lines: [
        'Salvador Allende was the first Marxist elected president in Latin America. On 11 September 1973 the army, led by General Augusto Pinochet, overthrew him.',
        'Air force jets bombed the presidential palace. Allende died inside, by his own hand according to later investigations.',
      ],
      date: '11 September 1973',
      where: { name: 'Santiago', at: [-70.65, -33.45] },
      source: 'Wikipedia: 1973 Chilean coup d\'état; Augusto Pinochet',
      more: [{
        label: 'Seventeen years',
        paras: [
          'Pinochet ruled until 1990. Around 3,000 people were killed or disappeared, and tens of thousands were tortured.',
          'The United States had worked for years to undermine Allende’s government.',
        ],
      }],
    },
    pl: {
      kicker: 'Santiago',
      headline: 'Myśliwce bombardują pałac prezydencki w Chile',
      lines: [
        'Salvador Allende był pierwszym marksistą wybranym na prezydenta w Ameryce Łacińskiej. 11 września 1973 roku obaliło go wojsko pod wodzą generała Augusta Pinocheta.',
        'Samoloty bombardowały pałac prezydencki. Allende zginął w środku, według późniejszych śledztw z własnej ręki.',
      ],
      date: '11 września 1973',
      where: { name: 'Santiago' },
      more: [{
        label: 'Siedemnaście lat',
        paras: [
          'Pinochet rządził do 1990 roku. Około 3 tysięcy ludzi zabito albo zaginęło bez wieści, a dziesiątki tysięcy torturowano.',
          'Stany Zjednoczone przez lata podkopywały rząd Allende.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'sixties-oil-shock', type: 'chain', era: 'sixties', y: 1973.8,
      kicker: 'The 1973 oil shock',
      headline: 'A war in the Middle East empties Europe’s motorways',
      where: { name: 'Persian Gulf', at: [51.5, 26.5] },
      source: 'Wikipedia: 1973 oil crisis; Yom Kippur War; Stagflation',
      links: [
        { date: '6 Oct 1973', text: 'Egypt and Syria attack Israel on Yom Kippur. The US airlifts weapons to Israel.' },
        { date: 'October 1973', text: 'Arab oil producers announce cuts on 17 October. Embargoes against the US and the Netherlands follow.' },
        { date: 'Early 1974', text: 'The price of oil has roughly quadrupled, from about $3 a barrel to around $12.' },
        { date: 'Winter 1973', text: 'West Germany and the Netherlands ban Sunday driving. People cycle and roller-skate on empty motorways.' },
        { date: 'Mid-1970s', text: 'Stagflation: prices climb while growth stalls and unemployment rises.' },
      ],
    },
    pl: {
      kicker: 'Szok naftowy 1973',
      headline: 'Wojna na Bliskim Wschodzie opróżnia europejskie autostrady',
      where: { name: 'Zatoka Perska' },
      links: [
        { date: '6 paź 1973', text: 'Egipt i Syria atakują Izrael w święto Jom Kippur. USA dostarczają Izraelowi broń mostem powietrznym.' },
        { date: 'Październik 1973', text: '17 października arabscy producenci ropy zapowiadają ograniczenie wydobycia. W kolejnych dniach obejmują embargiem USA i Holandię.' },
        { date: 'początek 1974', text: 'Cena ropy rośnie mniej więcej czterokrotnie, z około 3 do około 12 dolarów za baryłkę.' },
        { date: 'zima 1973', text: 'RFN i Holandia zakazują jazdy samochodem w niedziele. Ludzie jeżdżą po pustych autostradach na rowerach i wrotkach.' },
        { date: 'połowa lat 70.', text: 'Stagflacja: ceny idą w górę, wzrost gospodarczy hamuje, a bezrobocie rośnie.' },
      ],
    },
  },
  {
    en: {
      id: 'sixties-watergate', type: 'story', era: 'sixties', y: 1974.6,
      kicker: 'The White House',
      headline: 'Nixon becomes the only US president to resign',
      lines: [
        'In 1972 burglars working for Nixon’s re-election campaign were caught breaking into the Democrats’ offices in the Watergate building.',
        'Nixon’s own secret tapes showed he had helped cover it up. Facing certain impeachment, he resigned on 9 August 1974.',
      ],
      date: '9 August 1974',
      where: { name: 'Washington, D.C.', at: [-77.04, 38.9] },
      source: 'Wikipedia: Watergate scandal; Richard Nixon',
      more: [{
        label: 'Follow the money',
        paras: [
          'Two young Washington Post reporters, Bob Woodward and Carl Bernstein, kept the story alive with help from a secret source nicknamed “Deep Throat”, revealed in 2005 to be FBI deputy director Mark Felt.',
          'Nixon’s successor, Gerald Ford, pardoned him a month later.',
        ],
      }],
    },
    pl: {
      kicker: 'Biały Dom',
      headline: 'Nixon jedynym prezydentem USA, który podał się do dymisji',
      lines: [
        'W 1972 roku włamywaczy pracujących dla sztabu wyborczego Nixona złapano w siedzibie demokratów w budynku Watergate.',
        'Tajne nagrania samego Nixona pokazały, że pomagał tuszować sprawę. Pewny impeachmentu, 9 sierpnia 1974 roku zrezygnował.',
      ],
      date: '9 sierpnia 1974',
      where: { name: 'Waszyngton' },
      more: [{
        label: 'Idź za pieniędzmi',
        paras: [
          'Dwaj młodzi dziennikarze „Washington Post”, Bob Woodward i Carl Bernstein, ciągnęli temat z pomocą tajnego informatora o pseudonimie „Głębokie Gardło”. W 2005 roku okazało się, że był nim wicedyrektor FBI Mark Felt.',
          'Następca Nixona, Gerald Ford, miesiąc później go ułaskawił.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'sixties-which-first', type: 'swipe', era: 'sixties', mode: 'first', y: 1977,
      kicker: 'Which came first?',
      headline: 'The 60s and 70s: which came first?',
      where: { name: 'Berlin', at: [13.4, 52.52] },
      source: 'Wikipedia: Apollo 11; Woodstock; Prague Spring; May 68; Berlin Wall; Assassination of John F. Kennedy; Fall of Saigon; Death of Francisco Franco',
      items: [
        { text: 'Moon landing | Woodstock', answer: true, note: 'Apollo 11 landed on 20 July 1969. Woodstock started on 15 August 1969.' },
        { text: 'Prague Spring crushed | Paris, May 68', answer: false, note: 'The student revolt in Paris was in May 1968. Tanks entered Prague in August.' },
        { text: 'JFK shot | Berlin Wall built', answer: false, note: 'The Wall went up in August 1961. Kennedy was shot in November 1963.' },
        { text: 'Saigon falls | Franco dies', answer: true, note: 'Saigon fell on 30 April 1975. Franco died on 20 November 1975.' },
      ],
    },
    pl: {
      where: { name: 'Berlin' },
      kicker: 'Co było wcześniej?',
      headline: 'Lata 60. i 70.: co było wcześniej?',
      items: [
        { text: 'Lądowanie na Księżycu | Woodstock', note: 'Apollo 11 wylądował 20 lipca 1969 roku. Woodstock zaczął się 15 sierpnia 1969 roku.' },
        { text: 'Koniec praskiej wiosny | Paryski Maj ’68', note: 'Studencka rewolta w Paryżu to maj 1968 roku. Czołgi wjechały do Pragi w sierpniu.' },
        { text: 'Zabójstwo JFK | Budowa muru berlińskiego', note: 'Mur stanął w sierpniu 1961 roku. Kennedy zginął w listopadzie 1963 roku.' },
        { text: 'Upadek Sajgonu | Śmierć Franco', note: 'Sajgon upadł 30 kwietnia 1975 roku. Franco zmarł 20 listopada 1975 roku.' },
      ],
    },
  },
  {
    en: {
      id: 'sixties-pope', type: 'really', era: 'sixties', y: 1978.79,
      kicker: 'Vatican City · Kraków',
      claim: 'In 1978 the Catholic Church elected its first non-Italian pope in over 450 years: a Pole from behind the Iron Curtain.',
      verdict: 'True',
      date: '16 October 1978',
      where: { name: 'Vatican City', at: [12.45, 41.9] },
      explain: [
        'Karol Wojtyła, Archbishop of Kraków, became John Paul II. The last non-Italian pope had been elected in 1522.',
        'In June 1979 he visited Poland. By common estimates about a third of the country saw him in person, and at a mass in Warsaw he prayed for the Spirit to “renew the face of the earth. This earth.”',
      ],
      source: 'John Paul II, Homily, Victory Square, Warsaw (2 June 1979); Wikipedia: Pope John Paul II',
    },
    pl: {
      kicker: 'Watykan · Kraków',
      claim: 'W 1978 roku Kościół wybrał pierwszego od ponad 450 lat papieża spoza Włoch: Polaka zza żelaznej kurtyny.',
      verdict: 'Prawda',
      date: '16 października 1978',
      where: { name: 'Watykan' },
      explain: [
        'Metropolita krakowski Karol Wojtyła został Janem Pawłem II. Poprzedniego papieża spoza Włoch wybrano w 1522 roku.',
        'W czerwcu 1979 roku przyjechał do Polski. Według częstych szacunków na własne oczy zobaczyła go mniej więcej jedna trzecia kraju, a na placu Zwycięstwa w Warszawie wołał: „Niech zstąpi Duch Twój! I odnowi oblicze ziemi. Tej ziemi!”.',
      ],
    },
  },
];
