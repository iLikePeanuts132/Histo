import type { Bi } from '../../localize';

export const interwarMore: Bi[] = [
  {
    en: {
      id: 'interwar-suffrage', type: 'really', era: 'interwar', y: 1918.91,
      kicker: 'Warsaw',
      claim: 'Poland gave women equal voting rights a decade before Britain did.',
      verdict: 'True',
      date: '28 November 1918',
      where: { name: 'Warsaw', at: [21.01, 52.23] },
      explain: [
        'Seventeen days after independence, a decree set the voting age at 21 for women and men alike.',
        'Some US states already allowed women to vote. The federal amendment came in 1920. Britain enfranchised some women aged 30 and over in 1918, then equalised the terms in 1928.',
      ],
      source: 'Wikipedia: Timeline of women\'s suffrage; Representation of the People Act 1918; Nineteenth Amendment to the United States Constitution',
    },
    pl: {
      kicker: 'Warszawa',
      claim: 'Polki uzyskały takie same prawa wyborcze jak mężczyźni dziesięć lat wcześniej niż Brytyjki.',
      verdict: 'Prawda',
      date: '28 listopada 1918',
      where: { name: 'Warszawa' },
      explain: [
        'Siedemnaście dni po odzyskaniu niepodległości dekret ustalił ten sam wiek wyborczy dla kobiet i mężczyzn: 21 lat.',
        'W części stanów USA kobiety już głosowały. Poprawka do konstytucji weszła w życie w 1920 roku. Brytyjki od 30. roku życia mogły głosować od 1918 roku pod pewnymi warunkami. Prawa zrównano w 1928 roku.',
      ],
    },
  },
  {
    en: {
      id: 'interwar-versailles', type: 'story', era: 'interwar', y: 1919.49,
      kicker: 'Hall of Mirrors · Versailles',
      headline: 'Germany signs the Treaty of Versailles',
      lines: [
        'Exactly five years after the shots in Sarajevo, German delegates signed the peace in the palace where the German Empire had been proclaimed in 1871.',
        'Germany lost about 13% of its European territory, its colonies and most of its army, and had to accept blame for the war.',
      ],
      date: '28 June 1919',
      where: { name: 'Versailles', at: [2.12, 48.8] },
      source: 'Wikipedia: Treaty of Versailles',
      more: [{
        label: 'Too harsh or too soft?',
        paras: [
          'Article 231, the “war guilt” clause, became a national grievance in Germany. In 1921 reparations were set at 132 billion gold marks.',
          'Critics said the treaty was too harsh to forgive and too weak to enforce. Hitler exploited it for years.',
        ],
        facts: [{ k: 'Territory lost', v: '≈13%' }, { k: 'Army limit', v: '100,000' }, { k: 'Reparations', v: '132 bn marks' }],
      }],
    },
    pl: {
      kicker: 'Sala Lustrzana · Wersal',
      headline: 'Niemcy podpisują traktat wersalski',
      lines: [
        'Równo pięć lat po strzałach w Sarajewie niemieccy delegaci podpisali pokój w tym samym pałacu, w którym w 1871 roku proklamowano Cesarstwo Niemieckie.',
        'Niemcy straciły około 13% terytorium w Europie, kolonie i większość armii, a do tego musiały przyjąć winę za wojnę.',
      ],
      date: '28 czerwca 1919',
      where: { name: 'Wersal' },
      more: [{
        label: 'Za surowy czy za łagodny?',
        paras: [
          'Artykuł 231, czyli klauzula o winie wojennej, stał się w Niemczech narodową zadrą. W 1921 roku reparacje ustalono na 132 miliardy marek w złocie.',
          'Krytycy mówili, że traktat był zbyt surowy, by go przebaczyć, i zbyt słaby, by go wyegzekwować. Hitler grał na nim latami.',
        ],
        facts: [{ k: 'Utracone ziemie', v: '≈13%' }, { k: 'Limit armii', v: '100 tys.' }, { k: 'Reparacje', v: '132 mld marek' }],
      }],
    },
  },
  {
    en: {
      id: 'interwar-silesia', type: 'story', era: 'interwar', y: 1921.2,
      kicker: 'Upper Silesia',
      headline: 'Three uprisings and a vote decide who gets Upper Silesia',
      lines: [
        'Upper Silesia had coal, steel and both Poles and Germans. Polish Silesians rose up three times, in 1919, 1920 and 1921.',
        'A plebiscite in March 1921 gave Germany a majority overall. The region was split anyway, village by village.',
      ],
      date: '1919–1922',
      where: { name: 'Katowice', at: [19.02, 50.26] },
      source: 'Wikipedia: Silesian Uprisings; Upper Silesia plebiscite',
      more: [{
        label: 'The split',
        paras: [
          'In 1922 Poland received only about a quarter of the land, but with it most of the region’s coal mines and heavy industry, including Katowice.',
          'It made Polish Silesia the industrial heart of the new state.',
        ],
        facts: [{ k: 'Uprisings', v: '3' }, { k: 'Plebiscite', v: '20 Mar 1921' }, { k: 'Split', v: '1922' }],
      }],
    },
    pl: {
      kicker: 'Górny Śląsk',
      headline: 'Trzy powstania i plebiscyt decydują o losie Górnego Śląska',
      lines: [
        'Górny Śląsk miał węgiel, stal oraz polskich i niemieckich mieszkańców. Polscy Ślązacy chwytali za broń trzy razy: w 1919, 1920 i 1921 roku.',
        'Plebiscyt w marcu 1921 roku dał w sumie większość Niemcom. Region i tak podzielono, wieś po wsi.',
      ],
      date: '1919–1922',
      where: { name: 'Katowice' },
      more: [{
        label: 'Podział',
        paras: [
          'W 1922 roku Polska dostała tylko około jednej czwartej obszaru, ale za to większość kopalń węgla i ciężkiego przemysłu, razem z Katowicami.',
          'Dzięki temu polski Śląsk stał się przemysłowym sercem nowego państwa.',
        ],
        facts: [{ k: 'Powstania', v: '3' }, { k: 'Plebiscyt', v: '20 mar 1921' }, { k: 'Podział', v: '1922' }],
      }],
    },
  },
  {
    en: {
      id: 'interwar-march-on-rome', type: 'story', era: 'interwar', y: 1922.83,
      kicker: 'Rome',
      headline: 'Mussolini’s “March on Rome” ends with him arriving by sleeper train',
      lines: [
        'Thousands of Fascist blackshirts converged on Rome. The king refused to let the army stop them.',
        'Instead he invited Mussolini to form a government. Mussolini, who had waited it out in Milan, took the overnight train down.',
      ],
      date: '28–31 October 1922',
      where: { name: 'Rome', at: [12.5, 41.9] },
      source: 'Wikipedia: March on Rome; Benito Mussolini',
      more: [{
        label: 'What came next',
        paras: [
          'Within a few years Italy was a one-party dictatorship, the model that coined the word “fascism”.',
          'Hitler tried to copy the march in Munich in 1923. His Beer Hall Putsch failed and he went to prison, where he wrote Mein Kampf.',
        ],
      }],
    },
    pl: {
      kicker: 'Rzym',
      headline: '„Marsz na Rzym”, na który Mussolini przyjechał wagonem sypialnym',
      lines: [
        'Tysiące faszystowskich czarnych koszul ściągnęły pod Rzym. Król nie pozwolił wojsku ich zatrzymać.',
        'Zamiast tego powierzył Mussoliniemu tworzenie rządu. Mussolini, który przeczekał wszystko w Mediolanie, przyjechał nocnym pociągiem.',
      ],
      date: '28–31 października 1922',
      where: { name: 'Rzym' },
      more: [{
        label: 'Co było dalej',
        paras: [
          'W ciągu kilku lat Włochy stały się dyktaturą jednej partii. To od nich wzięło się słowo „faszyzm”.',
          'Hitler próbował powtórzyć ten marsz w Monachium w 1923 roku. Pucz monachijski się nie udał, a on trafił do więzienia, gdzie napisał „Mein Kampf”.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'interwar-zloty-quiz', type: 'quiz', era: 'interwar', y: 1924.3,
      kicker: 'Quick quiz · Money',
      question: 'Poland had its own hyperinflation in 1923. Which currency replaced the Polish mark in 1924?',
      options: ['The rouble', 'The złoty', 'The krone', 'The Rentenmark'],
      answer: 1,
      explain: 'The złoty, introduced by Prime Minister Władysław Grabski. One new złoty was worth 1.8 million old Polish marks.',
      where: { name: 'Warsaw', at: [21.01, 52.23] },
      source: 'Wikipedia: Polish złoty; Władysław Grabski',
    },
    pl: {
      kicker: 'Szybki quiz · Pieniądze',
      question: 'W 1923 roku Polska też przeżyła hiperinflację. Jaka waluta zastąpiła markę polską w 1924 roku?',
      options: ['Rubel', 'Złoty', 'Korona', 'Rentenmarka'],
      explain: 'Złoty, wprowadzony przez premiera Władysława Grabskiego. Jeden nowy złoty był wart 1,8 miliona starych marek polskich.',
      where: { name: 'Warszawa' },
    },
  },
  {
    en: {
      id: 'interwar-may-coup', type: 'story', era: 'interwar', y: 1926.36,
      kicker: 'Warsaw',
      headline: 'Piłsudski takes power by force in the May Coup',
      lines: [
        'Fed up with weak governments, Józef Piłsudski marched loyal troops on Warsaw. Three days of street fighting followed.',
        'Nearly 400 people were killed. The president resigned, and Piłsudski ran Poland from behind the scenes until his death in 1935.',
      ],
      date: '12–14 May 1926',
      where: { name: 'Warsaw', at: [21.01, 52.23] },
      source: 'Wikipedia: May Coup (Poland)',
      more: [{
        label: 'The “Sanation” years',
        paras: [
          'His regime called itself Sanacja, “healing”. Parliament kept working, but under growing pressure, and opposition leaders were jailed in Brest in 1930.',
          'Piłsudski himself mostly held the posts of army chief and war minister, not president.',
        ],
      }],
    },
    pl: {
      kicker: 'Warszawa',
      headline: 'Przewrót majowy: Piłsudski przejmuje władzę siłą',
      lines: [
        'Zmęczony słabymi rządami Józef Piłsudski poprowadził wierne sobie oddziały na Warszawę. Przez trzy dni trwały walki uliczne.',
        'Zginęło prawie 400 osób. Prezydent ustąpił, a Piłsudski rządził Polską zza kulis aż do śmierci w 1935 roku.',
      ],
      date: '12–14 maja 1926',
      where: { name: 'Warszawa' },
      more: [{
        label: 'Lata sanacji',
        paras: [
          'Jego obóz nazwał się sanacją, czyli uzdrowieniem. Sejm dalej działał, ale pod coraz większą presją, a w 1930 roku przywódców opozycji zamknięto w twierdzy brzeskiej.',
          'Sam Piłsudski piastował głównie stanowiska szefa armii i ministra spraw wojskowych, a nie prezydenta.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'interwar-gdynia', type: 'numbers', era: 'interwar', y: 1926.5,
      kicker: 'Gdynia · Baltic coast',
      value: 120, unit: 'thousand people',
      headline: 'Gdynia’s population by 1939',
      lines: [
        'In 1921 it was a fishing village of about a thousand people. Poland needed a port of its own, because Gdańsk was a Free City.',
        'So it built one from scratch. Gdynia became a city in 1926 and grew into one of the busiest ports on the Baltic.',
      ],
      date: '1921–1939',
      where: { name: 'Gdynia', at: [18.53, 54.52] },
      source: 'Wikipedia: Gdynia; Port of Gdynia',
      more: [{
        label: 'A city of the new Poland',
        paras: [
          'People moved from all over the country for the jobs. The city was built in the modernist style of the time, and much of it still stands.',
          'By the late 1930s Gdynia handled nearly half of Poland’s foreign trade.',
        ],
        facts: [{ k: '1921', v: '≈1,000' }, { k: 'City rights', v: '1926' }, { k: '1939', v: '≈120,000' }],
      }],
    },
    pl: {
      kicker: 'Gdynia · Wybrzeże',
      unit: 'tys. mieszkańców',
      headline: 'Tyle osób mieszkało w Gdyni w 1939 roku',
      lines: [
        'W 1921 roku była to wieś rybacka licząca około tysiąca mieszkańców. Polska potrzebowała własnego portu, bo Gdańsk był Wolnym Miastem.',
        'Więc go zbudowała od zera. Gdynia dostała prawa miejskie w 1926 roku i stała się jednym z najruchliwszych portów Bałtyku.',
      ],
      date: '1921–1939',
      where: { name: 'Gdynia' },
      more: [{
        label: 'Miasto nowej Polski',
        paras: [
          'Ludzie ściągali tu za pracą z całego kraju. Miasto zbudowano w modernistycznym stylu epoki i wiele z tego stoi do dziś.',
          'Pod koniec lat 30. przez Gdynię szła prawie połowa polskiego handlu zagranicznego.',
        ],
        facts: [{ k: '1921', v: '≈1000' }, { k: 'Prawa miejskie', v: '1926' }, { k: '1939', v: '≈120 tys.' }],
      }],
    },
  },
  {
    en: {
      id: 'interwar-crash-chain', type: 'chain', era: 'interwar', y: 1929.82,
      kicker: 'The Great Depression',
      headline: 'From a bad week on Wall Street to a world in crisis',
      where: { name: 'Wall Street, New York', at: [-74.01, 40.71] },
      source: 'Wikipedia: Wall Street crash of 1929; Great Depression; Smoot–Hawley Tariff Act',
      links: [
        { date: '24–29 Oct 1929', text: 'Panic selling on Wall Street: Black Thursday, then Black Tuesday. Fortunes made on borrowed money vanish.' },
        { date: '1930–1933', text: 'Thousands of American banks fail. Savers lose everything, so they stop spending.' },
        { date: 'June 1930', text: 'The US raises tariffs to protect its farmers and factories. Other countries retaliate and world trade collapses.' },
        { date: '1932', text: 'Around 6 million Germans are out of work. Desperate voters turn to extremes.' },
        { date: '1933', text: 'A quarter of American workers are unemployed. In Germany, Hitler comes to power.' },
      ],
    },
    pl: {
      kicker: 'Wielki Kryzys',
      headline: 'Od czarnego tygodnia na Wall Street do kryzysu na całym świecie',
      where: { name: 'Wall Street, Nowy Jork' },
      links: [
        { date: '24–29 paź 1929', text: 'Panika na Wall Street: czarny czwartek, a potem czarny wtorek. Fortuny zbudowane na pożyczonych pieniądzach znikają.' },
        { date: '1930–1933', text: 'Upadają tysiące amerykańskich banków. Ludzie tracą oszczędności, więc przestają wydawać.' },
        { date: 'czerwiec 1930', text: 'USA podnoszą cła, żeby chronić swoich rolników i fabryki. Inne kraje odpowiadają tym samym i światowy handel się załamuje.' },
        { date: '1932', text: 'W Niemczech bez pracy jest około 6 milionów ludzi. Zdesperowani wyborcy idą w skrajności.' },
        { date: '1933', text: 'Bez pracy jest co czwarty Amerykanin. W Niemczech władzę przejmuje Hitler.' },
      ],
    },
  },
  {
    en: {
      id: 'interwar-unemployment-quiz', type: 'quiz', era: 'interwar', y: 1933.1,
      kicker: 'Quick quiz · The Depression',
      question: 'At its worst, in 1933, what share of American workers had no job?',
      options: ['About 5%', 'About 10%', 'About 25%', 'About 50%'],
      answer: 2,
      explain: 'About 25%, one worker in four. Franklin D. Roosevelt took office that March promising a “New Deal”: public works, bank reform and, later, social security.',
      where: { name: 'United States', at: [-98, 39] },
      source: 'Wikipedia: Great Depression in the United States; New Deal',
    },
    pl: {
      kicker: 'Szybki quiz · Wielki Kryzys',
      question: 'W najgorszym momencie, w 1933 roku, jaka część amerykańskich pracowników nie miała pracy?',
      options: ['Około 5%', 'Około 10%', 'Około 25%', 'Około 50%'],
      explain: 'Około 25%, czyli co czwarty. W marcu tego roku urząd objął Franklin D. Roosevelt z obietnicą „Nowego Ładu”: robót publicznych, reformy banków, a później ubezpieczeń społecznych.',
      where: { name: 'Stany Zjednoczone' },
    },
  },
  {
    en: {
      id: 'interwar-holodomor', type: 'story', era: 'interwar', y: 1932.9, sober: true,
      kicker: 'Soviet Ukraine',
      headline: 'The Holodomor: the famine in Soviet Ukraine',
      lines: [
        'Stalin forced peasants into collective farms and set grain quotas they could not meet. Officials took the food anyway.',
        'In 1932–33 millions starved. Villages that fell short were blacklisted, and starving people were stopped from leaving to find food.',
      ],
      date: '1932–1933',
      where: { name: 'Ukraine', at: [31.5, 49.0] },
      source: 'Wikipedia: Holodomor; Soviet famine of 1930–1933',
      more: [{
        label: 'What we know',
        paras: [
          'Most estimates of deaths in Ukraine range from about 3.5 to 5 million. The wider Soviet famine also devastated Kazakhstan.',
          'The Soviet Union denied the famine for decades. Ukraine and many other countries now recognise it as a genocide.',
        ],
      }],
    },
    pl: {
      kicker: 'Ukraina sowiecka',
      headline: 'Hołodomor: wielki głód na sowieckiej Ukrainie',
      lines: [
        'Stalin zapędził chłopów do kołchozów i narzucił normy dostaw zboża, których nie dało się wykonać. Urzędnicy i tak zabierali żywność.',
        'W latach 1932–33 z głodu umarły miliony. Wsie, które nie wykonały planu, trafiały na czarne listy, a głodującym nie pozwalano wyjeżdżać w poszukiwaniu jedzenia.',
      ],
      date: '1932–1933',
      where: { name: 'Ukraina' },
      more: [{
        label: 'Co wiemy',
        paras: [
          'Większość szacunków mówi o 3,5 do 5 milionach ofiar na Ukrainie. Głód w ZSRR spustoszył też Kazachstan.',
          'Związek Sowiecki przez dziesięciolecia zaprzeczał, że głód w ogóle był. Ukraina i wiele innych państw uznaje go dziś za ludobójstwo.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'interwar-enigma', type: 'really', era: 'interwar', y: 1932.95,
      kicker: 'Warsaw · Cipher Bureau',
      claim: 'Polish mathematicians broke the German Enigma cipher years before Bletchley Park.',
      verdict: 'True',
      date: 'December 1932',
      where: { name: 'Warsaw', at: [21.01, 52.23] },
      explain: [
        'Marian Rejewski used permutation theory to work out how the military Enigma was wired. With Jerzy Różycki and Henryk Zygalski he read German messages for years.',
        'In July 1939, five weeks before the invasion, they handed everything to the British and French at a forest site near Warsaw.',
      ],
      source: 'Wikipedia: Marian Rejewski; Cryptanalysis of the Enigma; Biuro Szyfrów',
    },
    pl: {
      kicker: 'Warszawa · Biuro Szyfrów',
      claim: 'Polscy matematycy złamali niemiecką Enigmę lata przed Bletchley Park.',
      verdict: 'Prawda',
      date: 'grudzień 1932',
      where: { name: 'Warszawa' },
      explain: [
        'Marian Rejewski za pomocą teorii permutacji odtworzył okablowanie wojskowej Enigmy. Razem z Jerzym Różyckim i Henrykiem Zygalskim latami czytał niemieckie depesze.',
        'W lipcu 1939 roku, pięć tygodni przed wojną, przekazali wszystko Brytyjczykom i Francuzom w ośrodku w lesie pod Warszawą, w Pyrach.',
      ],
    },
  },
  {
    en: {
      id: 'interwar-owens', type: 'really', era: 'interwar', y: 1936.6,
      kicker: 'Berlin Olympics',
      claim: 'At Hitler’s Olympics, the biggest star was a Black American who won four golds.',
      verdict: 'True',
      date: 'August 1936',
      where: { name: 'Berlin', at: [13.24, 52.51] },
      explain: [
        'Jesse Owens won the 100 metres, the 200 metres, the long jump and the 4×100 metres relay.',
        'The Nazis meant the Games to showcase their racial theories. Owens wrecked that in front of 100,000 spectators. Back home, he still faced segregation.',
      ],
      source: 'Wikipedia: Jesse Owens; 1936 Summer Olympics',
    },
    pl: {
      kicker: 'Olimpiada w Berlinie',
      claim: 'Największą gwiazdą olimpiady Hitlera był czarnoskóry Amerykanin z czterema złotymi medalami.',
      verdict: 'Prawda',
      date: 'sierpień 1936',
      where: { name: 'Berlin' },
      explain: [
        'Jesse Owens wygrał bieg na 100 metrów, na 200 metrów, skok w dal i sztafetę 4×100 metrów.',
        'Naziści chcieli, żeby igrzyska pokazały ich teorie rasowe. Owens rozbił to na oczach 100 tysięcy widzów. W domu i tak czekała go segregacja rasowa.',
      ],
    },
  },
  {
    en: {
      id: 'interwar-guernica', type: 'story', era: 'interwar', y: 1937.32, sober: true,
      kicker: 'Basque Country · Spain',
      headline: 'German bombers destroy Guernica',
      lines: [
        'During the Spanish Civil War, Hitler sent the Condor Legion to help Franco. On a market day it bombed the Basque town of Guernica, with Italian planes alongside.',
        'Much of the town burned. Within days Pablo Picasso was sketching the work that made Guernica a byword for bombing civilians.',
      ],
      date: '26 April 1937',
      where: { name: 'Guernica', at: [-2.68, 43.32] },
      source: 'Wikipedia: Bombing of Guernica; Guernica (Picasso)',
      more: [{
        label: 'A rehearsal',
        paras: [
          'Spain was a testing ground. Germany and Italy backed Franco’s Nationalists, the Soviet Union backed the Republic, and thousands of foreign volunteers fought in the International Brigades.',
          'Franco won in 1939 and ruled Spain until his death in 1975.',
        ],
      }],
    },
    pl: {
      kicker: 'Kraj Basków · Hiszpania',
      headline: 'Niemieckie bombowce niszczą Guernikę',
      lines: [
        'W czasie hiszpańskiej wojny domowej Hitler wysłał Legion Condor na pomoc Franco. W dzień targowy zbombardował on baskijskie miasteczko Guernica, razem z samolotami włoskimi.',
        'Znaczna część miasta spłonęła. Już kilka dni później Pablo Picasso zaczął szkicować obraz, dzięki któremu Guernica stała się symbolem bombardowania cywilów.',
      ],
      date: '26 kwietnia 1937',
      where: { name: 'Guernica' },
      more: [{
        label: 'Próba generalna',
        paras: [
          'Hiszpania była poligonem. Niemcy i Włochy wspierały nacjonalistów Franco, Związek Sowiecki republikę, a tysiące ochotników z zagranicy walczyły w Brygadach Międzynarodowych.',
          'Franco wygrał w 1939 roku i rządził Hiszpanią aż do śmierci w 1975 roku.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'interwar-polish-operation', type: 'numbers', era: 'interwar', y: 1937.7, sober: true,
      kicker: 'Soviet Union · The Great Terror',
      value: 111091, unit: 'people shot',
      headline: 'Executed in the NKVD’s “Polish Operation”',
      lines: [
        'In August 1937 the Soviet secret police was ordered to hunt down “Polish spies”. In practice it targeted people of Polish origin living in the USSR.',
        'In just over a year, 111,091 were shot. Tens of thousands more were sent to the Gulag.',
      ],
      date: 'August 1937 – November 1938',
      where: { name: 'Soviet Union', at: [37.6, 55.75] },
      source: 'Wikipedia: Polish Operation of the NKVD; Great Purge',
      more: [{
        label: 'Part of a wider terror',
        paras: [
          'It was the largest of the NKVD’s “national operations” during the Great Terror of 1937–38, in which around 680,000 people were executed in total.',
          'For decades it was almost unknown, even in Poland.',
        ],
      }],
    },
    pl: {
      kicker: 'ZSRR · Wielki Terror',
      unit: 'rozstrzelanych',
      headline: 'Ofiary „operacji polskiej” NKWD',
      lines: [
        'W sierpniu 1937 roku sowiecka policja polityczna dostała rozkaz wyłapywania „polskich szpiegów”. W praktyce celem stali się ludzie polskiego pochodzenia żyjący w ZSRR.',
        'W nieco ponad rok rozstrzelano 111 091 osób. Kolejne dziesiątki tysięcy trafiły do łagrów.',
      ],
      date: 'sierpień 1937 – listopad 1938',
      where: { name: 'Związek Sowiecki' },
      more: [{
        label: 'Część większego terroru',
        paras: [
          'Była to największa z „operacji narodowościowych” NKWD w czasie Wielkiego Terroru lat 1937–38, w którym łącznie stracono około 680 tysięcy ludzi.',
          'Przez dziesięciolecia mało kto o niej wiedział, nawet w Polsce.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'interwar-munich', type: 'story', era: 'interwar', y: 1938.75,
      kicker: 'Munich',
      headline: 'Britain and France give Hitler the Sudetenland',
      lines: [
        'Hitler demanded the German-speaking border regions of Czechoslovakia. Britain, France, Germany and Italy settled it in Munich. Czechoslovakia wasn’t invited.',
        'Neville Chamberlain flew home promising “peace for our time”. Six months later Hitler took the rest of the Czech lands.',
      ],
      date: '29–30 September 1938',
      where: { name: 'Munich', at: [11.58, 48.14] },
      source: 'Wikipedia: Munich Agreement; Trans-Olza',
      more: [{
        label: 'Poland’s part',
        paras: [
          'Poland used the moment to issue its own ultimatum and took Zaolzie, a disputed area around Český Těšín, in October 1938.',
          'It was popular at home and a stain abroad. Less than a year later, Poland was the next target.',
        ],
      }],
    },
    pl: {
      kicker: 'Monachium',
      headline: 'Wielka Brytania i Francja oddają Hitlerowi Sudety',
      lines: [
        'Hitler zażądał niemieckojęzycznych terenów przygranicznych Czechosłowacji. Wielka Brytania, Francja, Niemcy i Włochy dogadały się w Monachium. Czechosłowacji nikt nie zaprosił.',
        'Neville Chamberlain wrócił do Londynu z obietnicą „pokoju dla naszych czasów”. Pół roku później Hitler zajął resztę ziem czeskich.',
      ],
      date: '29–30 września 1938',
      where: { name: 'Monachium' },
      more: [{
        label: 'Polski udział',
        paras: [
          'Polska wykorzystała moment, postawiła własne ultimatum i w październiku 1938 roku zajęła Zaolzie, sporny obszar wokół Czeskiego Cieszyna.',
          'W kraju przyjęto to z entuzjazmem, za granicą jako plamę na honorze. Niecały rok później następnym celem była Polska.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'interwar-kristallnacht', type: 'story', era: 'interwar', y: 1938.86, sober: true,
      kicker: 'Germany & Austria',
      headline: 'Kristallnacht: the November pogrom',
      lines: [
        'Over the night of 9–10 November 1938, Nazi mobs attacked Jewish homes, shops and synagogues across Germany and Austria.',
        'At least 91 Jews were murdered and about 30,000 Jewish men were sent to concentration camps. Hundreds of synagogues were burned.',
      ],
      date: '9–10 November 1938',
      where: { name: 'Berlin', at: [13.4, 52.52] },
      source: 'Wikipedia: Kristallnacht',
      more: [{
        label: 'Afterwards',
        paras: [
          'The name means “Night of Broken Glass”, after the shattered shop windows. The Nazi state then fined the Jewish community for the damage.',
          'It marked the turn from discrimination to open violence. Some countries took in Jewish refugees, including about 10,000 children on the British Kindertransport. Most doors stayed shut.',
        ],
      }],
    },
    pl: {
      kicker: 'Niemcy i Austria',
      headline: 'Noc kryształowa: listopadowy pogrom',
      lines: [
        'W nocy z 9 na 10 listopada 1938 roku nazistowskie bojówki napadały na żydowskie domy, sklepy i synagogi w całych Niemczech i Austrii.',
        'Zamordowano co najmniej 91 Żydów, a około 30 tysięcy żydowskich mężczyzn wywieziono do obozów koncentracyjnych. Spłonęły setki synagog.',
      ],
      date: '9–10 listopada 1938',
      where: { name: 'Berlin' },
      more: [{
        label: 'Co potem',
        paras: [
          'Nazwa pochodzi od potłuczonych szyb wystawowych. Państwo nazistowskie nałożyło potem na społeczność żydowską grzywnę za szkody.',
          'To był moment przejścia od dyskryminacji do otwartej przemocy. Niektóre kraje przyjęły żydowskich uchodźców, w tym około 10 tysięcy dzieci w ramach brytyjskiego Kindertransportu. Większość drzwi pozostała zamknięta.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'interwar-truefalse', type: 'swipe', era: 'interwar', mode: 'truefalse', y: 1938.9,
      kicker: 'True or false',
      headline: 'Between the wars: true or false?',
      where: { name: 'League of Nations, Geneva', at: [6.14, 46.2] },
      source: 'Wikipedia: League of Nations; Prohibition in the United States; Adolf Hitler; Gdynia',
      items: [
        { text: 'The United States was a member of the League of Nations.', answer: false, note: 'False. It was President Wilson’s idea, but the US Senate refused to join.' },
        { text: 'National Prohibition barred the sale of alcoholic drinks in the US from 1920 to 1933.', answer: true, note: 'True. Prohibition lasted 13 years and made bootleggers like Al Capone rich.' },
        { text: 'Hitler was born in Germany.', answer: false, note: 'False. He was born in Braunau am Inn, Austria, in 1889, and only became a German citizen in 1932.' },
        { text: 'Poland had a seaport of its own between the wars.', answer: true, note: 'True. It built Gdynia, almost from nothing, in the 1920s.' },
      ],
    },
    pl: {
      where: { name: 'Liga Narodów, Genewa' },
      kicker: 'Prawda czy fałsz',
      headline: 'Dwudziestolecie: prawda czy fałsz?',
      items: [
        { text: 'Stany Zjednoczone były członkiem Ligi Narodów.', note: 'Fałsz. To był pomysł prezydenta Wilsona, ale Senat USA nie zgodził się na przystąpienie.' },
        { text: 'W latach 1920–1933 w USA obowiązywał ogólnokrajowy zakaz sprzedaży alkoholu do picia.', note: 'Prawda. Prohibicja trwała 13 lat i wzbogaciła przemytników takich jak Al Capone.' },
        { text: 'Hitler urodził się w Niemczech.', note: 'Fałsz. Urodził się w 1889 roku w Braunau am Inn w Austrii, a obywatelstwo niemieckie dostał dopiero w 1932 roku.' },
        { text: 'Polska miała w dwudziestoleciu własny port morski.', note: 'Prawda. W latach 20. zbudowała Gdynię, praktycznie od zera.' },
      ],
    },
  },
  {
    en: {
      id: 'interwar-road-to-war', type: 'timeline', era: 'interwar', y: 1939.1,
      kicker: 'Drag through the 1930s',
      headline: 'Six years of steps toward war',
      start: 1932.95, end: 1939.75,
      where: { name: 'Berlin', at: [13.4, 52.52] },
      source: 'Wikipedia: Causes of World War II; Remilitarization of the Rhineland; Anschluss; German occupation of Czechoslovakia',
      events: [
        { date: '30 Jan 1933', t: 1933.08, title: 'Hitler becomes chancellor', text: 'Within months, Germany is a one-party state.' },
        { date: '16 Mar 1935', t: 1935.21, title: 'Conscription is back', text: 'Hitler openly tears up Versailles’ limits on the army. Nobody stops him.' },
        { date: '7 Mar 1936', t: 1936.18, title: 'Troops march into the Rhineland', text: 'A zone meant to stay demilitarised. France and Britain protest and do nothing.' },
        { date: '12 Mar 1938', t: 1938.19, title: 'The Anschluss', text: 'Germany swallows Austria without a shot.' },
        { date: '30 Sep 1938', t: 1938.75, title: 'Munich', text: 'Czechoslovakia is made to hand over the Sudetenland.' },
        { date: '15 Mar 1939', t: 1939.2, title: 'Prague is occupied', text: 'The rest of the Czech lands fall. Britain and France now guarantee Poland.' },
        { date: '23 Aug 1939', t: 1939.64, title: 'The Nazi–Soviet pact', text: 'Hitler and Stalin agree not to fight each other, and secretly divide Eastern Europe.' },
      ],
    },
    pl: {
      kicker: 'Lata 30. na osi czasu',
      headline: 'Sześć lat kroków ku wojnie',
      where: { name: 'Berlin' },
      events: [
        { date: '30 sty 1933', title: 'Hitler kanclerzem', text: 'W ciągu kilku miesięcy Niemcy stają się państwem jednopartyjnym.' },
        { date: '16 mar 1935', title: 'Powrót poboru', text: 'Hitler otwarcie łamie wersalskie limity armii. Nikt go nie zatrzymuje.' },
        { date: '7 mar 1936', title: 'Wojsko wkracza do Nadrenii', text: 'Do strefy, która miała pozostać zdemilitaryzowana. Francja i Wielka Brytania protestują i nic nie robią.' },
        { date: '12 mar 1938', title: 'Anschluss', text: 'Niemcy wchłaniają Austrię bez jednego wystrzału.' },
        { date: '30 wrz 1938', title: 'Monachium', text: 'Czechosłowacja musi oddać Sudety.' },
        { date: '15 mar 1939', title: 'Zajęcie Pragi', text: 'Upada reszta ziem czeskich. Wielka Brytania i Francja dają teraz gwarancje Polsce.' },
        { date: '23 sie 1939', title: 'Pakt Ribbentrop–Mołotow', text: 'Hitler i Stalin obiecują sobie, że nie będą walczyć, i potajemnie dzielą Europę Wschodnią.' },
      ],
    },
  },
  {
    en: {
      id: 'interwar-may-fourth', type: 'story', era: 'interwar', y: 1919.34,
      kicker: 'Beijing',
      headline: 'The peace treaty hands a piece of China to Japan, and Beijing’s students march',
      lines: [
        'China had joined the Allies hoping to win back the German concessions in Shandong. At the Paris peace talks, the Allies gave them to Japan instead.',
        'On 4 May 1919 thousands of students marched from Tiananmen. Strikes and boycotts spread, and China refused to sign the Treaty of Versailles.',
      ],
      date: '4 May 1919',
      where: { name: 'Tiananmen, Beijing', at: [116.39, 39.9] },
      source: 'Wikipedia: May Fourth Movement; Shandong Problem',
      more: [{
        label: 'Why it mattered',
        paras: [
          'The protests pushed many young Chinese towards radical politics. In 1921 the Chinese Communist Party held its first congress, in Shanghai.',
          'Japan handed Shandong back in 1922, after a deal struck at the Washington Naval Conference.',
        ],
      }],
    },
    pl: {
      kicker: 'Pekin',
      headline: 'Traktat pokojowy oddaje kawałek Chin Japonii, a studenci w Pekinie wychodzą na ulice',
      lines: [
        'Chiny dołączyły do aliantów, licząc na odzyskanie niemieckich koncesji w Szantungu. Na konferencji w Paryżu alianci oddali je jednak Japonii.',
        '4 maja 1919 roku tysiące studentów wyruszyły spod Tiananmen. Rozlała się fala strajków i bojkotów, a Chiny odmówiły podpisania traktatu wersalskiego.',
      ],
      date: '4 maja 1919',
      where: { name: 'Tiananmen, Pekin' },
      more: [{
        label: 'Dlaczego to ważne',
        paras: [
          'Protesty pchnęły wielu młodych Chińczyków w stronę radykalnej polityki. W 1921 roku w Szanghaju odbył się pierwszy zjazd Komunistycznej Partii Chin.',
          'Japonia oddała Szantung w 1922 roku, na mocy porozumienia zawartego przy okazji konferencji waszyngtońskiej.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'interwar-kanto', type: 'numbers', era: 'interwar', y: 1923.67, sober: true,
      kicker: 'Tokyo · Yokohama',
      value: 105385, unit: 'dead and missing',
      headline: 'The Great Kantō earthquake',
      lines: [
        'At 11:58 on 1 September 1923 a magnitude 7.9 earthquake struck, just as people were cooking lunch over open fires. Fires swept through the wooden houses of Tokyo and Yokohama.',
        'Most of the victims died in the fires, not the shaking.',
      ],
      date: '1 September 1923',
      where: { name: 'Tokyo', at: [139.69, 35.69] },
      source: 'Wikipedia: 1923 Great Kantō earthquake; Kantō Massacre',
      more: [{
        label: 'The killings that followed',
        paras: [
          'False rumours spread that Koreans were poisoning wells and starting fires. Vigilantes, police and soldiers murdered thousands of Koreans living in the region.',
          'The exact number is unknown. For decades the killings were left out of official accounts.',
        ],
      }],
    },
    pl: {
      kicker: 'Tokio · Jokohama',
      unit: 'zabitych i zaginionych',
      headline: 'Wielkie trzęsienie ziemi w Kantō',
      lines: [
        '1 września 1923 roku o 11:58 uderzyło trzęsienie ziemi o magnitudzie 7,9, akurat gdy ludzie gotowali obiad na otwartym ogniu. Pożary ogarnęły drewniane domy Tokio i Jokohamy.',
        'Większość ofiar zginęła w płomieniach, nie od samych wstrząsów.',
      ],
      date: '1 września 1923',
      where: { name: 'Tokio' },
      more: [{
        label: 'Mordy, które przyszły potem',
        paras: [
          'Rozeszły się fałszywe plotki, że Koreańczycy zatruwają studnie i podpalają domy. Samozwańcze straże, policja i żołnierze zamordowali tysiące mieszkających w regionie Koreańczyków.',
          'Dokładna liczba ofiar nie jest znana. Przez dziesięciolecia oficjalne relacje o tych zbrodniach milczały.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'interwar-long-march', type: 'really', era: 'interwar', y: 1935,
      kicker: 'China · The Long March',
      claim: 'The Long March was 12,500 km long. Or maybe half that.',
      verdict: 'Disputed',
      explain: [
        'In October 1934 the Communists broke out of their base in Jiangxi and marched for a year to Shaanxi in the north. Roughly one in ten who set out arrived, and Mao Zedong came out of it as their leading figure.',
        'The official distance is 25,000 li, about 12,500 km. Two British researchers who retraced the route in 2003 put it at about 6,000 km.',
      ],
      date: 'October 1934 – October 1935',
      where: { name: 'Wuqi, Shaanxi', at: [108.17, 36.93] },
      source: 'Wikipedia: Long March; Ed Jocelyn and Andrew McEwen, The Long March (2006)',
    },
    pl: {
      kicker: 'Chiny · Długi Marsz',
      claim: 'Długi Marsz liczył 12 500 km. A może o połowę mniej.',
      verdict: 'Sporne',
      explain: [
        'W październiku 1934 roku komuniści przerwali okrążenie swojej bazy w Jiangxi i przez rok szli do Shaanxi na północy. Dotarł mniej więcej co dziesiąty z tych, którzy wyruszyli, a Mao Zedong wyszedł z marszu jako ich najważniejszy przywódca.',
        'Oficjalny dystans to 25 000 li, czyli około 12 500 km. Dwaj brytyjscy badacze, którzy w 2003 roku przeszli tę trasę, doliczyli się około 6000 km.',
      ],
      date: 'październik 1934 – październik 1935',
      where: { name: 'Wuqi, Shaanxi' },
    },
  },
  {
    en: {
      id: 'interwar-ethiopia', type: 'story', era: 'interwar', y: 1935.75,
      kicker: 'Addis Ababa',
      headline: 'Italy invades Ethiopia, and the League of Nations looks away',
      lines: [
        'Mussolini’s army invaded on 3 October 1935, using aircraft and poison gas against Ethiopian troops. Addis Ababa fell in May 1936.',
        'The League of Nations imposed sanctions but left out oil. Emperor Haile Selassie went to Geneva in person to ask for help. The sanctions were dropped within weeks.',
      ],
      date: '3 October 1935 – 5 May 1936',
      where: { name: 'Addis Ababa', at: [38.75, 9.03] },
      source: 'Wikipedia: Second Italo-Ethiopian War; Haile Selassie; League of Nations',
      more: [{
        label: 'Five years later',
        paras: [
          'British, Commonwealth and Ethiopian forces drove the Italians out in 1941. Haile Selassie returned to Addis Ababa on 5 May 1941, five years to the day after it fell.',
          'The League never recovered. Dictators had learned that aggression went unpunished.',
        ],
      }],
    },
    pl: {
      kicker: 'Addis Abeba',
      headline: 'Włochy napadają na Etiopię, a Liga Narodów odwraca wzrok',
      lines: [
        'Armia Mussoliniego zaatakowała 3 października 1935 roku, używając przeciw etiopskim wojskom lotnictwa i gazów bojowych. Addis Abeba padła w maju 1936 roku.',
        'Liga Narodów nałożyła sankcje, ale bez ropy. Cesarz Hajle Syllasje osobiście pojechał do Genewy prosić o pomoc. Sankcje zniesiono po kilku tygodniach.',
      ],
      date: '3 października 1935 – 5 maja 1936',
      where: { name: 'Addis Abeba' },
      more: [{
        label: 'Pięć lat później',
        paras: [
          'W 1941 roku wojska brytyjskie, wspólnotowe i etiopskie wyparły Włochów. Hajle Syllasje wrócił do Addis Abeby 5 maja 1941 roku, dokładnie pięć lat po jej upadku.',
          'Liga już się nie podniosła. Dyktatorzy zrozumieli, że agresja uchodzi płazem.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'interwar-nanjing', type: 'story', era: 'interwar', y: 1937.95, sober: true,
      kicker: 'Nanjing',
      headline: 'The Nanjing Massacre',
      lines: [
        'Japan’s full-scale war on China began in July 1937. On 13 December its army took Nanjing, then China’s capital.',
        'For about six weeks Japanese soldiers murdered prisoners and civilians and raped tens of thousands of women. Estimates of the dead range from tens of thousands to 300,000; the postwar Tokyo tribunal put it at over 200,000.',
      ],
      date: 'December 1937 – January 1938',
      where: { name: 'Nanjing', at: [118.8, 32.06] },
      source: 'Wikipedia: Nanjing Massacre; Nanking Safety Zone; Second Sino-Japanese War',
      more: [{
        label: 'The Safety Zone',
        paras: [
          'A small group of foreigners set up a safety zone in the city and sheltered some 200,000 Chinese. Its leader was John Rabe, a German businessman and Nazi Party member.',
          'The massacre is still a source of bitter dispute between China and Japan.',
        ],
      }],
    },
    pl: {
      kicker: 'Nankin',
      headline: 'Masakra nankińska',
      lines: [
        'Pełnoskalowa wojna Japonii z Chinami wybuchła w lipcu 1937 roku. 13 grudnia japońska armia zajęła Nankin, ówczesną stolicę Chin.',
        'Przez mniej więcej sześć tygodni japońscy żołnierze mordowali jeńców i cywilów oraz zgwałcili dziesiątki tysięcy kobiet. Szacunki liczby zabitych wahają się od kilkudziesięciu tysięcy do 300 tysięcy; powojenny trybunał tokijski mówił o ponad 200 tysiącach.',
      ],
      date: 'grudzień 1937 – styczeń 1938',
      where: { name: 'Nankin' },
      more: [{
        label: 'Strefa bezpieczeństwa',
        paras: [
          'Niewielka grupa cudzoziemców utworzyła w mieście strefę bezpieczeństwa i dała schronienie około 200 tysiącom Chińczyków. Kierował nią John Rabe, niemiecki biznesmen i członek NSDAP.',
          'Masakra wciąż jest przedmiotem ostrego sporu między Chinami a Japonią.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'interwar-mexico-oil', type: 'story', era: 'interwar', y: 1938.21,
      kicker: 'Mexico City',
      headline: 'Mexico takes its oil back from foreign companies',
      lines: [
        'American and British firms pumped Mexico’s oil, and refused a Supreme Court order to raise their workers’ pay. On 18 March 1938 President Lázaro Cárdenas expropriated them.',
        'Crowds lined up to donate towards the compensation, giving everything from chickens to jewellery. Mexico still marks the anniversary every year.',
      ],
      date: '18 March 1938',
      where: { name: 'Mexico City', at: [-99.13, 19.43] },
      source: 'Wikipedia: Mexican oil expropriation; Pemex; Lázaro Cárdenas',
      more: [{
        label: 'Pemex',
        paras: [
          'A new state company, Pemex, took over the industry that June. The row with Britain got so bitter that Mexico broke off diplomatic relations.',
          'The United States, wanting Mexico on its side as war approached, settled for compensation in the early 1940s.',
        ],
      }],
    },
    pl: {
      kicker: 'Meksyk',
      headline: 'Meksyk odbiera swoją ropę zagranicznym koncernom',
      lines: [
        'Meksykańską ropę wydobywały firmy amerykańskie i brytyjskie, które zignorowały wyrok Sądu Najwyższego nakazujący podwyżki dla robotników. 18 marca 1938 roku prezydent Lázaro Cárdenas je wywłaszczył.',
        'Ludzie ustawiali się w kolejkach, żeby dorzucić się do odszkodowań: od kur po biżuterię. Meksyk co roku obchodzi tę rocznicę.',
      ],
      date: '18 marca 1938',
      where: { name: 'Meksyk' },
      more: [{
        label: 'Pemex',
        paras: [
          'W czerwcu branżę przejęła nowa państwowa spółka Pemex. Spór z Wielką Brytanią zaostrzył się tak, że Meksyk zerwał z nią stosunki dyplomatyczne.',
          'Stany Zjednoczone, które w obliczu nadchodzącej wojny chciały mieć Meksyk po swojej stronie, zadowoliły się odszkodowaniem na początku lat 40.',
        ],
      }],
    },
  },
];
