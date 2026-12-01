import type { Bi } from '../../localize';

export const wwiiMore: Bi[] = [
  {
    en: {
      id: 'wwii-secret-protocol', type: 'really', era: 'wwii', y: 1939.64,
      kicker: 'Moscow',
      claim: 'Hitler and Stalin secretly agreed how to divide Poland a week before the war.',
      verdict: 'True',
      date: '23 August 1939',
      where: { name: 'Moscow', at: [37.62, 55.75] },
      explain: [
        'The pact promised non-aggression. A secret protocol put parts of Poland, Finland, Estonia and Latvia in the Soviet sphere and recorded Soviet interest in Bessarabia. Lithuania initially fell on the German side.',
        'The Soviet Union denied the protocol existed until 1989.',
      ],
      source: 'Wikipedia: Molotov–Ribbentrop Pact',
    },
    pl: {
      kicker: 'Moskwa',
      claim: 'Tydzień przed wojną Hitler i Stalin potajemnie uzgodnili, jak podzielą Polskę.',
      verdict: 'Prawda',
      date: '23 sierpnia 1939',
      where: { name: 'Moskwa' },
      explain: [
        'Pakt przewidywał nieagresję. Tajny protokół zaliczał część Polski, Finlandię, Estonię i Łotwę do strefy sowieckiej i odnotowywał zainteresowanie Moskwy Besarabią. Litwa początkowo przypadła stronie niemieckiej.',
        'Związek Sowiecki zaprzeczał istnieniu protokołu aż do 1989 roku.',
      ],
    },
  },
  {
    en: {
      id: 'wwii-wielun', type: 'story', era: 'wwii', y: 1939.665, sober: true,
      kicker: 'Wieluń · Poland',
      headline: 'German dive bombers hit Wieluń, a town with no military targets',
      lines: [
        'In the first hours of the war, Stukas bombed the small town of Wieluń, near the German border. The hospital was among the first buildings hit.',
        'Most of the centre was destroyed. Estimates of the dead range from about 130 to 1,200 people.',
      ],
      date: '1 September 1939',
      where: { name: 'Wieluń', at: [18.57, 51.22] },
      source: 'Wikipedia: Bombing of Wieluń',
      more: [{
        label: 'Why it is remembered',
        paras: [
          'Wieluń is often described as one of the very first attacks of the war, and one of the first deliberate air raids on civilians in it.',
          'The exact time of the raid and the number of victims are still debated by historians.',
        ],
      }],
    },
    pl: {
      kicker: 'Wieluń · Polska',
      headline: 'Niemieckie bombowce nurkujące niszczą Wieluń, miasto bez celów wojskowych',
      lines: [
        'W pierwszych godzinach wojny sztukasy zbombardowały niewielki Wieluń przy granicy z Niemcami. Szpital był jednym z pierwszych trafionych budynków.',
        'Większość centrum legła w gruzach. Szacunki liczby ofiar wahają się od około 130 do 1200 osób.',
      ],
      date: '1 września 1939',
      where: { name: 'Wieluń' },
      more: [{
        label: 'Dlaczego się o tym pamięta',
        paras: [
          'Wieluń uchodzi za jeden z pierwszych ataków tej wojny i jeden z pierwszych celowych nalotów na cywilów.',
          'Dokładna godzina nalotu i liczba ofiar wciąż są przedmiotem sporów historyków.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'wwii-katyn', type: 'story', era: 'wwii', y: 1940.3, sober: true,
      kicker: 'Katyń · Kharkiv · Kalinin',
      headline: 'The Katyń massacre',
      lines: [
        'In spring 1940, on Stalin’s orders, the Soviet secret police shot about 22,000 Polish prisoners: army officers, policemen, doctors, teachers, lawyers.',
        'They were killed in the Katyń forest and other sites, and buried in mass graves.',
      ],
      date: 'April–May 1940',
      where: { name: 'Katyń', at: [31.75, 54.77] },
      source: 'Wikipedia: Katyn massacre',
      more: [{
        label: 'The lie',
        paras: [
          'Germany found the graves in 1943. The Soviet Union blamed the Germans and kept doing so for almost 50 years. In communist Poland, saying otherwise could cost you your career.',
          'Moscow admitted responsibility only in 1990.',
        ],
        facts: [{ k: 'Victims', v: '≈22,000' }, { k: 'Graves found', v: '1943' }, { k: 'USSR admits', v: '1990' }],
      }],
    },
    pl: {
      kicker: 'Katyń · Charków · Kalinin',
      headline: 'Zbrodnia katyńska',
      lines: [
        'Wiosną 1940 roku, na rozkaz Stalina, sowiecka policja polityczna rozstrzelała około 22 tysięcy polskich jeńców: oficerów, policjantów, lekarzy, nauczycieli, prawników.',
        'Zginęli w lesie katyńskim i w innych miejscach, pogrzebani w masowych grobach.',
      ],
      date: 'kwiecień–maj 1940',
      where: { name: 'Katyń' },
      more: [{
        label: 'Kłamstwo',
        paras: [
          'Niemcy odkryli groby w 1943 roku. Związek Sowiecki obwinił Niemców i trzymał się tego przez prawie 50 lat. W PRL mówienie prawdy mogło kosztować karierę.',
          'Moskwa przyznała się do zbrodni dopiero w 1990 roku.',
        ],
        facts: [{ k: 'Ofiary', v: '≈22 tys.' }, { k: 'Odkrycie grobów', v: '1943' }, { k: 'ZSRR przyznaje', v: '1990' }],
      }],
    },
  },
  {
    en: {
      id: 'wwii-dunkirk', type: 'story', era: 'wwii', y: 1940.42,
      kicker: 'Dunkirk · France',
      headline: 'Little boats help rescue an army from Dunkirk',
      lines: [
        'German tanks had trapped the British army and many French troops against the Channel coast.',
        'Over nine days, warships, ferries and hundreds of small civilian boats carried about 338,000 soldiers to England.',
      ],
      date: '26 May – 4 June 1940',
      where: { name: 'Dunkirk', at: [2.38, 51.03] },
      source: 'Wikipedia: Dunkirk evacuation',
      more: [{
        label: 'A defeat that felt like a victory',
        paras: [
          'The army left almost all its tanks, guns and trucks behind. But it lived to fight again.',
          'Churchill told Parliament that wars are not won by evacuations. He also knew Britain could now keep fighting.',
        ],
        facts: [{ k: 'Rescued', v: '≈338,000' }, { k: 'Days', v: '9' }, { k: 'France falls', v: '22 Jun 1940' }],
      }],
    },
    pl: {
      kicker: 'Dunkierka · Francja',
      headline: 'Małe łodzie pomagają ewakuować armię z Dunkierki',
      lines: [
        'Niemieckie czołgi przyparły armię brytyjską i wielu Francuzów do wybrzeża kanału La Manche.',
        'Przez dziewięć dni okręty, promy i setki małych cywilnych łodzi przewiozły do Anglii około 338 tysięcy żołnierzy.',
      ],
      date: '26 maja – 4 czerwca 1940',
      where: { name: 'Dunkierka' },
      more: [{
        label: 'Klęska, która smakowała jak zwycięstwo',
        paras: [
          'Armia zostawiła prawie wszystkie czołgi, działa i ciężarówki. Ale przetrwała, żeby walczyć dalej.',
          'Churchill powiedział w parlamencie, że ewakuacjami wojen się nie wygrywa. Wiedział jednak, że Wielka Brytania może teraz walczyć dalej.',
        ],
        facts: [{ k: 'Uratowani', v: '≈338 tys.' }, { k: 'Dni', v: '9' }, { k: 'Upadek Francji', v: '22 cze 1940' }],
      }],
    },
  },
  {
    en: {
      id: 'wwii-303', type: 'story', era: 'wwii', y: 1940.68,
      kicker: 'RAF Northolt · England',
      headline: 'Polish pilots of 303 Squadron top the Battle of Britain',
      lines: [
        'Many Polish airmen escaped to Britain after 1939. The RAF at first doubted them and kept them in training.',
        'Once let loose in late August 1940, No. 303 Squadron claimed 126 German planes in six weeks, the highest score of any Allied squadron in the battle.',
      ],
      date: 'August–October 1940',
      where: { name: 'Northolt, London', at: [-0.42, 51.55] },
      source: 'Wikipedia: No. 303 Polish Fighter Squadron; Battle of Britain; London Victory Celebrations of 1946',
      more: [{
        label: 'Afterwards',
        paras: [
          'Polish pilots made up only a few percent of RAF Fighter Command in the battle, but had one of its highest kill rates.',
          'Many Polish airmen stayed abroad after the war. Those invited to London’s 1946 victory parade declined because other Polish forces had been left out.',
        ],
        facts: [{ k: 'Claims', v: '126' }, { k: 'Squadron', v: 'No. 303' }, { k: 'Battle ends', v: 'Oct 1940' }],
      }],
    },
    pl: {
      kicker: 'RAF Northolt · Anglia',
      headline: 'Polacy z Dywizjonu 303 najlepsi w bitwie o Anglię',
      lines: [
        'Wielu polskich lotników uciekło po 1939 roku do Wielkiej Brytanii. RAF na początku im nie dowierzał i trzymał ich na szkoleniach.',
        'Gdy pod koniec sierpnia 1940 roku wreszcie ich wypuszczono, Dywizjon 303 w sześć tygodni zgłosił 126 zestrzeleń, najwięcej ze wszystkich alianckich dywizjonów w tej bitwie.',
      ],
      date: 'sierpień–październik 1940',
      where: { name: 'Northolt, Londyn' },
      more: [{
        label: 'Co potem',
        paras: [
          'Polacy stanowili tylko kilka procent pilotów myśliwskich RAF w bitwie o Anglię, ale mieli jedną z najwyższych skuteczności.',
          'Po wojnie wielu polskich lotników pozostało na emigracji. Ci zaproszeni na londyńską paradę zwycięstwa w 1946 roku odmówili, bo pominięto inne polskie formacje.',
        ],
        facts: [{ k: 'Zestrzelenia', v: '126' }, { k: 'Dywizjon', v: '303' }, { k: 'Koniec bitwy', v: 'paź 1940' }],
      }],
    },
  },
  {
    en: {
      id: 'wwii-pilecki', type: 'really', era: 'wwii', y: 1940.72, sober: true,
      kicker: 'Auschwitz',
      claim: 'A Polish officer let himself be arrested so he could get into Auschwitz.',
      verdict: 'True',
      date: 'September 1940',
      where: { name: 'Oświęcim', at: [19.2, 50.03] },
      explain: [
        'Witold Pilecki of the Polish underground walked into a German round-up in Warsaw on purpose. Inside the camp he organised a resistance network and smuggled out reports.',
        'He escaped in April 1943. In 1948 the communist authorities in Poland executed him on charges of spying for the West.',
      ],
      source: 'Wikipedia: Witold Pilecki; Pilecki\'s Report',
    },
    pl: {
      kicker: 'Auschwitz',
      claim: 'Polski oficer dał się aresztować, żeby trafić do Auschwitz.',
      verdict: 'Prawda',
      date: 'wrzesień 1940',
      where: { name: 'Oświęcim' },
      explain: [
        'Witold Pilecki z polskiego podziemia celowo wpadł w niemiecką łapankę w Warszawie. W obozie zbudował siatkę konspiracyjną i przemycał na zewnątrz raporty.',
        'Uciekł w kwietniu 1943 roku. W 1948 roku komunistyczne władze Polski straciły go pod zarzutem szpiegostwa na rzecz Zachodu.',
      ],
    },
  },
  {
    en: {
      id: 'wwii-pearl-harbor', type: 'story', era: 'wwii', y: 1941.93,
      kicker: 'Hawaii',
      headline: 'Japan attacks Pearl Harbor',
      lines: [
        'Early on a Sunday morning, more than 350 Japanese aircraft from six carriers hit the US Pacific Fleet at its base in Hawaii.',
        '2,403 Americans were killed. The next day the United States declared war on Japan.',
      ],
      date: '7 December 1941',
      where: { name: 'Pearl Harbor', at: [-157.95, 21.36] },
      source: 'Wikipedia: Attack on Pearl Harbor',
      more: [{
        label: 'What Japan missed',
        paras: [
          'The American aircraft carriers were out at sea that day. Six months later, they would beat Japan at Midway.',
          'Four days after the attack, Germany declared war on the United States, a decision historians still call one of Hitler’s biggest mistakes.',
        ],
        facts: [{ k: 'Killed', v: '2,403' }, { k: 'US declares war', v: '8 Dec 1941' }, { k: 'Germany vs US', v: '11 Dec 1941' }],
      }],
    },
    pl: {
      kicker: 'Hawaje',
      headline: 'Japonia atakuje Pearl Harbor',
      lines: [
        'Wczesnym niedzielnym rankiem ponad 350 japońskich samolotów z sześciu lotniskowców uderzyło na amerykańską Flotę Pacyfiku w bazie na Hawajach.',
        'Zginęło 2403 Amerykanów. Następnego dnia Stany Zjednoczone wypowiedziały Japonii wojnę.',
      ],
      date: '7 grudnia 1941',
      where: { name: 'Pearl Harbor' },
      more: [{
        label: 'Czego Japonia nie trafiła',
        paras: [
          'Amerykańskich lotniskowców tego dnia nie było w porcie. Pół roku później pobiły Japończyków pod Midway.',
          'Cztery dni po ataku Niemcy wypowiedziały wojnę Stanom Zjednoczonym. Historycy do dziś uważają to za jeden z największych błędów Hitlera.',
        ],
        facts: [{ k: 'Zabici', v: '2403' }, { k: 'USA wypowiadają wojnę', v: '8 gru 1941' }, { k: 'Niemcy vs USA', v: '11 gru 1941' }],
      }],
    },
  },
  {
    en: {
      id: 'wwii-holocaust', type: 'story', era: 'wwii', y: 1942.05, sober: true,
      kicker: 'Occupied Europe',
      headline: 'The Holocaust: six million Jews murdered',
      lines: [
        'Nazi Germany set out to murder every Jew in Europe. About six million were killed: shot in mass executions, starved in ghettos, gassed in death camps.',
        'Most of the death camps were built in occupied Poland, home to Europe’s largest Jewish community. About 90% of Poland’s three million Jews were murdered.',
      ],
      date: '1941–1945',
      where: { name: 'Auschwitz-Birkenau', at: [19.18, 50.03] },
      source: 'Wikipedia: The Holocaust; Auschwitz concentration camp; Wannsee Conference',
      more: [{
        label: 'How it was organised',
        paras: [
          'In January 1942, senior Nazi officials met at Wannsee in Berlin to coordinate what they called the “Final Solution”.',
          'At Auschwitz-Birkenau alone, about 1.1 million people were murdered, around a million of them Jews. Treblinka, Bełżec and Sobibór were built for killing and almost nothing else.',
          'Roma, Poles, Soviet prisoners of war, disabled people and others were also murdered in huge numbers.',
        ],
        facts: [{ k: 'Jews murdered', v: '≈6 million' }, { k: 'Auschwitz', v: '≈1.1 million' }, { k: 'Wannsee', v: 'Jan 1942' }],
      }],
    },
    pl: {
      kicker: 'Okupowana Europa',
      headline: 'Holokaust: zamordowano sześć milionów Żydów',
      lines: [
        'Nazistowskie Niemcy postanowiły wymordować wszystkich Żydów w Europie. Zabiły około sześciu milionów: w masowych egzekucjach, głodem w gettach, gazem w obozach zagłady.',
        'Większość obozów zagłady zbudowano w okupowanej Polsce, gdzie żyła największa społeczność żydowska w Europie. Zamordowano około 90% z trzech milionów polskich Żydów.',
      ],
      date: '1941–1945',
      where: { name: 'Auschwitz-Birkenau' },
      more: [{
        label: 'Jak to zorganizowano',
        paras: [
          'W styczniu 1942 roku wysocy rangą naziści spotkali się w berlińskiej dzielnicy Wannsee, żeby skoordynować to, co nazywali „ostatecznym rozwiązaniem”.',
          'W samym Auschwitz-Birkenau zamordowano około 1,1 miliona ludzi, w tym około miliona Żydów. Treblinka, Bełżec i Sobibór były zbudowane do zabijania i niemal do niczego innego.',
          'Naziści masowo mordowali też Romów, Polaków, sowieckich jeńców, osoby z niepełnosprawnościami i innych.',
        ],
        facts: [{ k: 'Zamordowani Żydzi', v: '≈6 mln' }, { k: 'Auschwitz', v: '≈1,1 mln' }, { k: 'Wannsee', v: 'sty 1942' }],
      }],
    },
  },
  {
    en: {
      id: 'wwii-midway', type: 'story', era: 'wwii', y: 1942.43,
      kicker: 'Midway Atoll · Pacific',
      headline: 'Codebreakers and dive bombers turn the Pacific war at Midway',
      lines: [
        'US Navy codebreakers worked out that Japan’s next target was Midway, and roughly when. The Americans set an ambush.',
        'On 4 June US dive bombers fatally damaged four Japanese carriers. All four sank by the next day. The battle turned the Pacific war in the Allies’ favour.',
      ],
      date: '4–7 June 1942',
      where: { name: 'Midway Atoll', at: [-177.37, 28.21] },
      source: 'Wikipedia: Battle of Midway',
      more: [{
        label: 'The trick',
        paras: [
          'Unsure whether the code letters “AF” meant Midway, the Americans had the base radio an uncoded message about a broken water plant. Soon Japanese messages reported that “AF” was short of water.',
        ],
        facts: [{ k: 'Japanese carriers sunk', v: '4' }, { k: 'US carriers lost', v: '1' }, { k: 'Six months after', v: 'Pearl Harbor' }],
      }],
    },
    pl: {
      kicker: 'Atol Midway · Pacyfik',
      headline: 'Kryptolodzy i bombowce nurkujące odwracają losy wojny na Pacyfiku',
      lines: [
        'Kryptolodzy marynarki USA ustalili, że następnym celem Japonii jest Midway, i to mniej więcej kiedy. Amerykanie zastawili pułapkę.',
        '4 czerwca amerykańskie bombowce nurkujące ciężko uszkodziły cztery japońskie lotniskowce. Do następnego dnia wszystkie zatonęły. Bitwa odwróciła losy wojny na Pacyfiku.',
      ],
      date: '4–7 czerwca 1942',
      where: { name: 'Atol Midway' },
      more: [{
        label: 'Podstęp',
        paras: [
          'Nie mając pewności, czy kryptonim „AF” oznacza Midway, Amerykanie kazali bazie nadać niezaszyfrowaną wiadomość o awarii odsalarki. Wkrótce w japońskich depeszach pojawiła się informacja, że na „AF” brakuje wody.',
        ],
        facts: [{ k: 'Zatopione lotniskowce Japonii', v: '4' }, { k: 'Stracone lotniskowce USA', v: '1' }, { k: 'Pół roku po', v: 'Pearl Harbor' }],
      }],
    },
  },
  {
    en: {
      id: 'wwii-stalingrad', type: 'numbers', era: 'wwii', y: 1943.09,
      kicker: 'Stalingrad · USSR',
      value: 91, unit: 'thousand German prisoners',
      headline: 'Taken at Stalingrad when the encircled German army surrendered',
      lines: [
        'Hitler forbade the encircled Sixth Army to break out. Its soldiers endured hunger and cold. Its commander surrendered on 31 January 1943, and the last pocket two days later.',
        'Only about 5,000 of the prisoners ever came home, some as late as 1955.',
      ],
      date: '2 February 1943',
      where: { name: 'Volgograd (Stalingrad)', at: [44.51, 48.71] },
      source: 'Wikipedia: Battle of Stalingrad',
      more: [{
        label: 'The turning point',
        paras: [
          'The battle lasted over five months and was one of the bloodiest in history, with casualties on both sides counted in the hundreds of thousands.',
          'After Stalingrad, the German army in the east was mostly retreating.',
        ],
      }],
    },
    pl: {
      kicker: 'Stalingrad · ZSRR',
      unit: 'tys. niemieckich jeńców',
      headline: 'Tylu Niemców wzięto do niewoli po kapitulacji okrążonej armii pod Stalingradem',
      lines: [
        'Hitler zakazał okrążonej 6. Armii próby przebicia się. Żołnierze cierpieli głód i zimno. Dowódca poddał się 31 stycznia 1943 roku, a ostatnie zgrupowanie dwa dni później.',
        'Do domu wróciło tylko około 5 tysięcy z tych jeńców, niektórzy dopiero w 1955 roku.',
      ],
      date: '2 lutego 1943',
      where: { name: 'Wołgograd (Stalingrad)' },
      more: [{
        label: 'Punkt zwrotny',
        paras: [
          'Bitwa trwała ponad pięć miesięcy i była jedną z najkrwawszych w historii. Straty po obu stronach liczono w setkach tysięcy.',
          'Po Stalingradzie armia niemiecka na wschodzie głównie się cofała.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'wwii-ghetto-uprising', type: 'story', era: 'wwii', y: 1943.3, sober: true,
      kicker: 'Warsaw Ghetto',
      headline: 'The Warsaw Ghetto Uprising',
      lines: [
        'In summer 1942 the Germans deported about 265,000 Jews from the Warsaw Ghetto to the Treblinka death camp. Those left knew what deportation meant.',
        'When the Germans came to clear the ghetto on 19 April 1943, young fighters with a few pistols and homemade bombs fought back. They held out for almost a month.',
      ],
      date: '19 April – 16 May 1943',
      where: { name: 'Warsaw', at: [20.99, 52.25] },
      source: 'Wikipedia: Warsaw Ghetto Uprising; Mordechai Anielewicz; Grossaktion Warsaw',
      more: [{
        label: 'The end',
        paras: [
          'Its commander, 24-year-old Mordechai Anielewicz, died in the bunker at 18 Miła Street on 8 May.',
          'SS General Jürgen Stroop ended the operation by blowing up the Great Synagogue. It was the largest Jewish revolt of the war.',
        ],
      }],
    },
    pl: {
      kicker: 'Getto warszawskie',
      headline: 'Powstanie w getcie warszawskim',
      lines: [
        'Latem 1942 roku Niemcy wywieźli z getta warszawskiego do obozu zagłady w Treblince około 265 tysięcy Żydów. Ci, którzy zostali, wiedzieli, co oznacza wywózka.',
        'Gdy 19 kwietnia 1943 roku Niemcy przyszli zlikwidować getto, młodzi bojownicy z kilkoma pistoletami i domowej roboty bombami podjęli walkę. Utrzymali się prawie miesiąc.',
      ],
      date: '19 kwietnia – 16 maja 1943',
      where: { name: 'Warszawa' },
      more: [{
        label: 'Koniec',
        paras: [
          'Dowódca powstania, 24-letni Mordechaj Anielewicz, zginął 8 maja w bunkrze przy ulicy Miłej 18.',
          'Generał SS Jürgen Stroop zakończył akcję wysadzeniem Wielkiej Synagogi. Było to największe żydowskie powstanie w czasie wojny.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'wwii-monte-cassino', type: 'story', era: 'wwii', y: 1944.38,
      kicker: 'Monte Cassino · Italy',
      headline: 'Polish soldiers raise their flag over Monte Cassino',
      lines: [
        'The ruined monastery on Monte Cassino blocked the Allied road to Rome. Three assaults by other Allied troops had failed.',
        'General Anders’ Polish II Corps attacked in May 1944. On 18 May a Polish patrol raised the flag over the rubble.',
      ],
      date: '18 May 1944',
      where: { name: 'Monte Cassino', at: [13.81, 41.49] },
      source: 'Wikipedia: Battle of Monte Cassino; 2nd Polish Corps (Polish Armed Forces in the West)',
      more: [{
        label: 'Who they were',
        paras: [
          'Many of Anders’ men had been deported to Soviet labour camps in 1940 and released only when Germany invaded the USSR.',
          'More than a thousand Polish soldiers are buried in the war cemetery below the monastery. The song “Red Poppies on Monte Cassino” was written during the battle.',
        ],
      }],
    },
    pl: {
      kicker: 'Monte Cassino · Włochy',
      headline: 'Polscy żołnierze wywieszają flagę na Monte Cassino',
      lines: [
        'Ruiny klasztoru na Monte Cassino blokowały aliantom drogę na Rzym. Trzy szturmy innych wojsk alianckich się nie powiodły.',
        'W maju 1944 roku do ataku ruszył 2. Korpus Polski generała Andersa. 18 maja polski patrol zatknął flagę na gruzach.',
      ],
      date: '18 maja 1944',
      where: { name: 'Monte Cassino' },
      more: [{
        label: 'Kim byli',
        paras: [
          'Wielu żołnierzy Andersa w 1940 roku wywieziono do sowieckich łagrów. Wypuszczono ich dopiero po ataku Niemiec na ZSRR.',
          'Na polskim cmentarzu wojennym pod klasztorem spoczywa ponad tysiąc żołnierzy. Pieśń „Czerwone maki na Monte Cassino” powstała w czasie bitwy.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'wwii-dday-quiz', type: 'quiz', era: 'wwii', y: 1944.43,
      kicker: 'Quick quiz · D-Day',
      question: 'On D-Day, how many beaches did the Allies land on in Normandy?',
      options: ['Two', 'Three', 'Five', 'Eight'],
      answer: 2,
      explain: 'Five: Utah and Omaha (American), Gold and Sword (British) and Juno (Canadian). About 156,000 troops came ashore by sea and air on 6 June 1944, the largest seaborne invasion in history.',
      where: { name: 'Normandy', at: [-0.6, 49.35] },
      source: 'Wikipedia: Normandy landings',
    },
    pl: {
      kicker: 'Szybki quiz · D-Day',
      question: 'Na ilu plażach w Normandii wylądowali alianci w D-Day?',
      options: ['Dwóch', 'Trzech', 'Pięciu', 'Ośmiu'],
      explain: 'Na pięciu: Utah i Omaha (Amerykanie), Gold i Sword (Brytyjczycy) oraz Juno (Kanadyjczycy). 6 czerwca 1944 roku z morza i z powietrza wylądowało około 156 tysięcy żołnierzy. To największa inwazja morska w historii.',
      where: { name: 'Normandia' },
    },
  },
  {
    en: {
      id: 'wwii-warsaw-uprising', type: 'numbers', era: 'wwii', y: 1944.58, sober: true,
      kicker: 'Warsaw',
      value: 63, unit: 'days',
      headline: 'How long the Warsaw Uprising held out',
      lines: [
        'On 1 August 1944 the Home Army rose to free Warsaw before the Red Army arrived. Soviet troops reached the eastern district of Praga in September. The uprising received little help.',
        'About 16,000 insurgents and up to 200,000 civilians were killed. After the surrender, the Germans emptied the city and blew it up block by block.',
      ],
      date: '1 August – 2 October 1944',
      where: { name: 'Warsaw', at: [21.01, 52.23] },
      source: 'Wikipedia: Warsaw Uprising; Destruction of Warsaw',
      more: [{
        label: 'The aftermath',
        paras: [
          'By January 1945, when the Red Army finally entered, most of Warsaw lay in ruins.',
          'Communist Poland treated the uprising as an embarrassment. Its memory was only fully honoured after 1989.',
        ],
        facts: [{ k: 'Insurgents killed', v: '≈16,000' }, { k: 'Civilians killed', v: 'up to 200,000' }, { k: 'Days', v: '63' }],
      }],
    },
    pl: {
      kicker: 'Warszawa',
      unit: 'dni',
      headline: 'Tyle trwało Powstanie Warszawskie',
      lines: [
        '1 sierpnia 1944 roku Armia Krajowa chwyciła za broń, żeby wyzwolić Warszawę przed nadejściem Armii Czerwonej. Wojska sowieckie dotarły na Pragę we wrześniu. Pomoc dla powstania była niewielka.',
        'Zginęło około 16 tysięcy powstańców i nawet 200 tysięcy cywilów. Po kapitulacji Niemcy wysiedlili ludność i wysadzali miasto kwartał po kwartale.',
      ],
      date: '1 sierpnia – 2 października 1944',
      where: { name: 'Warszawa' },
      more: [{
        label: 'Co potem',
        paras: [
          'Gdy w styczniu 1945 roku Armia Czerwona wreszcie weszła do miasta, większość Warszawy leżała w gruzach.',
          'PRL traktowała powstanie jak niewygodny temat. W pełni upamiętniono je dopiero po 1989 roku.',
        ],
        facts: [{ k: 'Polegli powstańcy', v: '≈16 tys.' }, { k: 'Zabici cywile', v: 'do 200 tys.' }, { k: 'Dni', v: '63' }],
      }],
    },
  },
  {
    en: {
      id: 'wwii-wojtek', type: 'really', era: 'wwii', y: 1944.39,
      kicker: 'Polish II Corps',
      claim: 'A brown bear served as an enlisted soldier in the Polish army.',
      verdict: 'True',
      date: '1942–1947',
      where: { name: 'Monte Cassino', at: [13.81, 41.49] },
      explain: [
        'Polish soldiers bought a bear cub in Iran in 1942 and named him Wojtek. To get him onto a troopship to Italy, the army enlisted him as a private in an artillery supply company.',
        'Comrades said he carried crates of ammunition at Monte Cassino. He ended his days in Edinburgh Zoo and died in 1963.',
      ],
      source: 'Wikipedia: Wojtek (bear)',
    },
    pl: {
      kicker: '2. Korpus Polski',
      claim: 'W polskim wojsku służył niedźwiedź brunatny z numerem ewidencyjnym.',
      verdict: 'Prawda',
      date: '1942–1947',
      where: { name: 'Monte Cassino' },
      explain: [
        'W 1942 roku polscy żołnierze kupili w Iranie niedźwiadka i nazwali go Wojtek. Żeby mógł popłynąć z nimi do Włoch, wojsko wpisało go na listę jako szeregowca kompanii zaopatrywania artylerii.',
        'Koledzy opowiadali, że pod Monte Cassino nosił skrzynki z amunicją. Ostatnie lata spędził w zoo w Edynburgu, gdzie zmarł w 1963 roku.',
      ],
    },
  },
  {
    en: {
      id: 'wwii-yalta', type: 'story', era: 'wwii', y: 1945.1,
      kicker: 'Yalta · Crimea',
      headline: 'At Yalta, the Big Three move Poland west, without asking Poland',
      lines: [
        'Roosevelt, Churchill and Stalin met in Crimea to plan the post-war world. Poland was the issue they argued over most.',
        'Stalin kept eastern Poland, including Lwów and Wilno. Poland would be compensated with German land in the west, and its government would be built around Moscow’s Poles.',
      ],
      date: '4–11 February 1945',
      where: { name: 'Yalta', at: [34.16, 44.5] },
      source: 'Wikipedia: Yalta Conference; Territorial changes of Poland immediately after World War II',
      more: [{
        label: 'Why Poles call it a betrayal',
        paras: [
          'The Polish government-in-exile in London, which had fought alongside the Allies for over five years, was left out.',
          'The promised “free and unfettered elections” came in 1947 and were rigged. Poland had changed occupiers, not masters.',
        ],
      }],
    },
    pl: {
      kicker: 'Jałta · Krym',
      headline: 'W Jałcie Wielka Trójka przesuwa Polskę na zachód. Bez pytania Polski',
      lines: [
        'Roosevelt, Churchill i Stalin spotkali się na Krymie, żeby urządzić powojenny świat. O Polskę kłócili się najdłużej.',
        'Stalin zatrzymał wschodnią Polskę, z Lwowem i Wilnem. W zamian Polska miała dostać ziemie niemieckie na zachodzie, a jej rząd zbudowano wokół „moskiewskich” Polaków.',
      ],
      date: '4–11 lutego 1945',
      where: { name: 'Jałta' },
      more: [{
        label: 'Dlaczego Polacy mówią o zdradzie',
        paras: [
          'Pominięto rząd RP na uchodźstwie w Londynie, który ponad pięć lat walczył u boku aliantów.',
          'Obiecane „wolne i nieskrępowane wybory” odbyły się w 1947 roku i zostały sfałszowane. Polska zmieniła okupanta, a nie pana.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'wwii-atom-chain', type: 'chain', era: 'wwii', y: 1945.55,
      kicker: 'The bomb',
      headline: 'From a scientist’s letter to the end of the war',
      where: { name: 'Los Alamos, New Mexico', at: [-106.3, 35.88] },
      source: 'Wikipedia: Einstein–Szilard letter; Manhattan Project; Trinity (nuclear test); Surrender of Japan',
      links: [
        { date: 'Aug 1939', text: 'Physicist Leó Szilárd drafts a letter, signed by Albert Einstein, warning President Roosevelt that Germany might build an atomic bomb.' },
        { date: '1942', text: 'The US launches the Manhattan Project. At its peak it employs well over 100,000 people, most of whom have no idea what they are building.' },
        { date: '16 Jul 1945', text: 'The first atomic bomb is tested in the New Mexico desert, code name Trinity.' },
        { date: '6 & 9 Aug 1945', text: 'Atomic bombs destroy Hiroshima and Nagasaki.' },
        { date: '15 Aug 1945', text: 'Japan announces its surrender. Germany, the original fear, never came close to building a bomb.' },
      ],
    },
    pl: {
      kicker: 'Bomba',
      headline: 'Od listu naukowca do końca wojny',
      where: { name: 'Los Alamos, Nowy Meksyk' },
      links: [
        { date: 'sie 1939', text: 'Fizyk Leó Szilárd pisze list, który podpisuje Albert Einstein. Ostrzega prezydenta Roosevelta, że Niemcy mogą zbudować bombę atomową.' },
        { date: '1942', text: 'USA ruszają z Projektem Manhattan. W szczytowym momencie pracuje przy nim grubo ponad 100 tysięcy ludzi, z których większość nie wie, co buduje.' },
        { date: '16 lip 1945', text: 'Na pustyni w Nowym Meksyku odbywa się pierwszy test bomby atomowej, kryptonim Trinity.' },
        { date: '6 i 9 sie 1945', text: 'Bomby atomowe niszczą Hiroszimę i Nagasaki.' },
        { date: '15 sie 1945', text: 'Japonia ogłasza kapitulację. Niemcy, od których strachu wszystko się zaczęło, nawet nie zbliżyły się do zbudowania bomby.' },
      ],
    },
  },
  {
    en: {
      id: 'wwii-truefalse', type: 'swipe', era: 'wwii', mode: 'truefalse', y: 1945.7,
      kicker: 'True or false',
      headline: 'World War II: true or false?',
      where: { name: 'Krojanty, Poland', at: [17.63, 53.72] },
      source: 'Wikipedia: Charge at Krojanty; World War II casualties of the Soviet Union; Hiroo Onoda; Victory Day (9 May)',
      items: [
        { text: 'In 1939 Polish cavalry charged German tanks with lances.', answer: false, note: 'False. It is a myth spread by German and Italian propaganda. At Krojanty, Polish uhlans charged German infantry and were then hit by armoured cars.' },
        { text: 'The Soviet Union lost more people in the war than any other country.', answer: true, note: 'True. Estimates run to about 27 million Soviet dead, soldiers and civilians.' },
        { text: 'A Japanese soldier kept fighting in the Philippine jungle until 1974.', answer: true, note: 'True. Hiroo Onoda refused to believe the war was over until his former commander flew out to relieve him of duty.' },
        { text: 'Every country marks the end of the war in Europe on 8 May.', answer: false, note: 'False. The surrender took effect late on 8 May, which was already 9 May in Moscow, so Russia celebrates on 9 May.' },
      ],
    },
    pl: {
      where: { name: 'Krojanty' },
      kicker: 'Prawda czy fałsz',
      headline: 'II wojna światowa: prawda czy fałsz?',
      items: [
        { text: 'W 1939 roku polska kawaleria szarżowała z lancami na niemieckie czołgi.', note: 'Fałsz. To mit rozpowszechniony przez niemiecką i włoską propagandę. Pod Krojantami polscy ułani zaatakowali niemiecką piechotę, a dopiero potem ostrzelały ich samochody pancerne.' },
        { text: 'Związek Sowiecki stracił w wojnie więcej ludzi niż jakikolwiek inny kraj.', note: 'Prawda. Szacunki mówią o około 27 milionach zabitych obywateli ZSRR, żołnierzy i cywilów.' },
        { text: 'Pewien japoński żołnierz walczył w dżungli na Filipinach do 1974 roku.', note: 'Prawda. Hiroo Onoda nie wierzył, że wojna się skończyła, dopóki jego dawny dowódca nie przyleciał, żeby zwolnić go ze służby.' },
        { text: 'Wszystkie kraje obchodzą koniec wojny w Europie 8 maja.', note: 'Fałsz. Kapitulacja weszła w życie późnym wieczorem 8 maja, a w Moskwie był już 9 maja. Dlatego Rosja świętuje 9 maja.' },
      ],
    },
  },
  {
    en: {
      id: 'wwii-world-truefalse', type: 'swipe', era: 'wwii', mode: 'truefalse', y: 1942.4,
      kicker: 'True or false',
      headline: 'The war beyond Europe: true or false?',
      where: { name: 'Rio de Janeiro', at: [-43.2, -22.9] },
      source: 'Wikipedia: Brazilian Expeditionary Force; Mexico in World War II; Thailand in World War II; Argentina during World War II',
      items: [
        { text: 'Brazil sent troops to fight in Italy.', answer: true, note: 'True. About 25,000 Brazilian soldiers fought in Italy in 1944–45.' },
        { text: 'Mexico stayed neutral for the whole war.', answer: false, note: 'False. Mexico declared war on the Axis in May 1942, after U-boats sank its oil tankers, and sent a fighter squadron to the Philippines.' },
        { text: 'Thailand declared war on Britain and the United States.', answer: true, note: 'True, in January 1942, under Japanese pressure. Its ambassador in Washington refused to hand the declaration over.' },
        { text: 'Argentina joined the Allies in 1941.', answer: false, note: 'False. Argentina stayed neutral until March 1945, when it declared war on Germany and Japan weeks before the end.' },
      ],
    },
    pl: {
      kicker: 'Prawda czy fałsz',
      headline: 'Wojna poza Europą: prawda czy fałsz?',
      where: { name: 'Rio de Janeiro' },
      items: [
        { text: 'Brazylia wysłała żołnierzy do walki we Włoszech.', note: 'Prawda. W latach 1944–45 we Włoszech walczyło około 25 tysięcy Brazylijczyków.' },
        { text: 'Meksyk przez całą wojnę był neutralny.', note: 'Fałsz. Meksyk wypowiedział wojnę państwom Osi w maju 1942 roku, po zatopieniu jego tankowców przez U-booty, i wysłał na Filipiny eskadrę myśliwską.' },
        { text: 'Tajlandia wypowiedziała wojnę Wielkiej Brytanii i USA.', note: 'Prawda, w styczniu 1942 roku, pod naciskiem Japonii. Jej ambasador w Waszyngtonie odmówił przekazania deklaracji.' },
        { text: 'Argentyna przyłączyła się do aliantów w 1941 roku.', note: 'Fałsz. Argentyna była neutralna do marca 1945 roku, gdy na kilka tygodni przed końcem wypowiedziała wojnę Niemcom i Japonii.' },
      ],
    },
  },
  {
    en: {
      id: 'wwii-bengal', type: 'story', era: 'wwii', y: 1943.6, sober: true,
      kicker: 'Bengal · British India',
      headline: 'The Bengal famine of 1943',
      lines: [
        'Bengal lost its rice imports when Japan conquered Burma, a cyclone wrecked the harvest, and wartime inflation pushed food beyond what the poor could pay.',
        'The colonial government was slow to admit there was a famine, and relief came late. Most scholarly estimates of the dead lie between about 2 and 3 million.',
      ],
      date: '1943',
      where: { name: 'Kolkata', at: [88.36, 22.57] },
      source: 'Wikipedia: Bengal famine of 1943',
      more: [{
        label: 'Why it was so deadly',
        paras: [
          'Fearing a Japanese invasion, the authorities had seized boats and rice stocks along the coast, which wrecked local trade and fishing.',
          'Many victims died of cholera, malaria and other diseases that spread among people weakened by hunger.',
        ],
      }],
    },
    pl: {
      kicker: 'Bengal · Indie Brytyjskie',
      headline: 'Głód w Bengalu w 1943 roku',
      lines: [
        'Bengal stracił import ryżu, gdy Japonia podbiła Birmę, cyklon zniszczył zbiory, a wojenna inflacja sprawiła, że biednych nie było stać na jedzenie.',
        'Władze kolonialne długo nie chciały przyznać, że panuje głód, a pomoc przyszła późno. Większość naukowych szacunków mówi o mniej więcej 2–3 milionach zmarłych.',
      ],
      date: '1943',
      where: { name: 'Kalkuta' },
      more: [{
        label: 'Dlaczego zginęło tak wielu',
        paras: [
          'W obawie przed japońską inwazją władze zarekwirowały łodzie i zapasy ryżu na wybrzeżu, niszcząc miejscowy handel i rybołówstwo.',
          'Wielu zmarło na cholerę, malarię i inne choroby, które szerzyły się wśród ludzi wycieńczonych głodem.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'wwii-india-army-quiz', type: 'quiz', era: 'wwii', y: 1945.5,
      kicker: 'Quick quiz · India at war',
      question: 'In 1939 the Indian Army had under 200,000 men. How big was it by 1945?',
      options: ['About 500,000', 'About 1 million', 'Over 2.5 million', 'Over 10 million'],
      answer: 2,
      explain: 'Over 2.5 million, all volunteers: the largest volunteer army in history. Indian divisions fought in North Africa, Italy and Burma, while at home the Quit India movement demanded independence.',
      where: { name: 'Delhi', at: [77.21, 28.61] },
      source: 'Wikipedia: Indian Army during World War II',
    },
    pl: {
      kicker: 'Szybki quiz · Indie na wojnie',
      question: 'W 1939 roku armia indyjska liczyła niecałe 200 tysięcy ludzi. Ilu w 1945?',
      options: ['Około 500 tysięcy', 'Około miliona', 'Ponad 2,5 miliona', 'Ponad 10 milionów'],
      explain: 'Ponad 2,5 miliona, samych ochotników: największa ochotnicza armia w historii. Indyjskie dywizje walczyły w Afryce Północnej, we Włoszech i w Birmie, a w kraju ruch „Precz z Indii” domagał się niepodległości.',
      where: { name: 'Delhi' },
    },
  },
];
