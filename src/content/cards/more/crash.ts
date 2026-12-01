import type { Bi } from '../../localize';

export const crashMore: Bi[] = [
  {
    en: {
      id: 'crash-northern-rock', type: 'story', era: 'crash', y: 2007.7,
      kicker: 'Newcastle · Britain',
      headline: 'Savers queue outside Northern Rock to withdraw their money',
      lines: [
        'Northern Rock had lent heavily for mortgages using money borrowed short-term from other banks. When that market seized up, it asked the Bank of England for help.',
        'As soon as the news broke, savers queued around the block to take their money out.',
      ],
      date: '14 September 2007',
      where: { name: 'Newcastle upon Tyne', at: [-1.61, 54.98] },
      source: 'Wikipedia: Nationalisation of Northern Rock',
      more: [{
        label: 'An early warning',
        paras: [
          'The government guaranteed all deposits to stop the panic, and nationalised the bank in February 2008.',
          'It was the first sign for most people that something was badly wrong with the banks, a year before Lehman Brothers.',
        ],
      }],
    },
    pl: {
      kicker: 'Newcastle · Wielka Brytania',
      headline: 'Klienci Northern Rock stoją w kolejkach po swoje oszczędności',
      lines: [
        'Northern Rock udzielał masy kredytów hipotecznych za pieniądze pożyczane krótkoterminowo od innych banków. Gdy ten rynek stanął, poprosił o pomoc Bank Anglii.',
        'Gdy tylko wiadomość wyszła na jaw, klienci ustawili się w kolejkach wokół całych kwartałów, żeby wypłacić oszczędności.',
      ],
      date: '14 września 2007',
      where: { name: 'Newcastle upon Tyne' },
      more: [{
        label: 'Pierwsze ostrzeżenie',
        paras: [
          'Rząd zagwarantował wszystkie depozyty, żeby powstrzymać panikę, a w lutym 2008 roku znacjonalizował bank.',
          'Dla większości ludzi był to pierwszy sygnał, że z bankami dzieje się coś bardzo złego. Rok przed Lehman Brothers.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'crash-kosovo', type: 'story', era: 'crash', y: 2008.13,
      kicker: 'Pristina',
      headline: 'Kosovo declares independence from Serbia',
      lines: [
        'Nine years after NATO’s bombing campaign, Kosovo’s parliament declared independence on 17 February 2008.',
        'The US and most EU countries, including Poland, recognised it. Serbia and Russia never have.',
      ],
      date: '17 February 2008',
      where: { name: 'Pristina', at: [21.17, 42.66] },
      source: 'Wikipedia: 2008 Kosovo declaration of independence; International recognition of Kosovo',
      more: [{
        label: 'A precedent?',
        paras: [
          'In 2010 the International Court of Justice said the declaration did not break international law.',
          'Russia warned it would set a precedent. Months later it recognised two breakaway regions of Georgia.',
        ],
      }],
    },
    pl: {
      kicker: 'Prisztina',
      headline: 'Kosowo ogłasza niepodległość od Serbii',
      lines: [
        'Dziewięć lat po nalotach NATO parlament Kosowa ogłosił 17 lutego 2008 roku niepodległość.',
        'USA i większość państw UE, w tym Polska, ją uznały. Serbia i Rosja nie uznały jej do dziś.',
      ],
      date: '17 lutego 2008',
      where: { name: 'Prisztina' },
      more: [{
        label: 'Precedens?',
        paras: [
          'W 2010 roku Międzynarodowy Trybunał Sprawiedliwości orzekł, że deklaracja nie naruszyła prawa międzynarodowego.',
          'Rosja ostrzegała, że to będzie precedens. Kilka miesięcy później uznała dwa separatystyczne regiony Gruzji.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'crash-georgia-quiz', type: 'quiz', era: 'crash', y: 2008.61,
      kicker: 'Quick quiz · The Caucasus',
      question: 'In August 2008, Russia fought a five-day war against which country?',
      options: ['Ukraine', 'Georgia', 'Armenia', 'Moldova'],
      answer: 1,
      explain: 'Georgia, over the breakaway region of South Ossetia. Russian troops advanced deep into Georgia. On 12 August Polish President Lech Kaczyński flew to Tbilisi with the leaders of Ukraine and the Baltic states to stand with Georgia.',
      where: { name: 'Tbilisi', at: [44.79, 41.72] },
      source: 'Wikipedia: Russo-Georgian War',
    },
    pl: {
      kicker: 'Szybki quiz · Kaukaz',
      question: 'Z którym krajem Rosja stoczyła w sierpniu 2008 roku pięciodniową wojnę?',
      options: ['Z Ukrainą', 'Z Gruzją', 'Z Armenią', 'Z Mołdawią'],
      explain: 'Z Gruzją, o separatystyczną Osetię Południową. Rosyjskie wojska weszły głęboko w głąb Gruzji. 12 sierpnia prezydent Lech Kaczyński poleciał do Tbilisi razem z przywódcami Ukrainy i krajów bałtyckich, żeby stanąć u boku Gruzji.',
      where: { name: 'Tbilisi' },
    },
  },
  {
    en: {
      id: 'crash-week-chain', type: 'chain', era: 'crash', y: 2008.69,
      kicker: 'September 2008',
      headline: 'The month Wall Street broke',
      where: { name: 'Wall Street, New York', at: [-74.01, 40.71] },
      source: 'Wikipedia: Federal takeover of Fannie Mae and Freddie Mac; Bankruptcy of Lehman Brothers; American International Group; Emergency Economic Stabilization Act of 2008',
      links: [
        { date: '7 Sep', text: 'The US government takes over Fannie Mae and Freddie Mac, which back about half of America’s mortgages.' },
        { date: '14 Sep', text: 'Merrill Lynch, the famous stockbroker, sells itself to Bank of America to avoid collapse.' },
        { date: '15 Sep', text: 'Lehman Brothers files for bankruptcy. Nobody would buy it and the government won’t save it.' },
        { date: '16 Sep', text: 'The government lends the insurer AIG $85 billion. It had insured hundreds of billions of dollars of risky bonds.' },
        { date: '3 Oct', text: 'Congress, after rejecting it once, passes a $700 billion bank rescue.' },
      ],
    },
    pl: {
      kicker: 'Wrzesień 2008',
      headline: 'Miesiąc, w którym pękło Wall Street',
      where: { name: 'Wall Street, Nowy Jork' },
      links: [
        { date: '7 wrz', text: 'Rząd USA przejmuje Fannie Mae i Freddie Mac, które stoją za mniej więcej połową amerykańskich kredytów hipotecznych.' },
        { date: '14 wrz', text: 'Słynny dom maklerski Merrill Lynch sprzedaje się Bank of America, żeby nie upaść.' },
        { date: '15 wrz', text: 'Lehman Brothers ogłasza upadłość. Nikt nie chce go kupić, a rząd nie chce go ratować.' },
        { date: '16 wrz', text: 'Rząd pożycza ubezpieczycielowi AIG 85 miliardów dolarów. Ubezpieczył ryzykowne obligacje warte setki miliardów dolarów.' },
        { date: '3 paź', text: 'Kongres, który raz już odrzucił ustawę, przyjmuje 700 miliardów dolarów na ratowanie banków.' },
      ],
    },
  },
  {
    en: {
      id: 'crash-iceland', type: 'really', era: 'crash', y: 2008.77,
      kicker: 'Reykjavík',
      claim: 'Iceland let all three of its big banks collapse in one week.',
      verdict: 'True',
      date: 'October 2008',
      where: { name: 'Reykjavík', at: [-21.94, 64.15] },
      explain: [
        'Glitnir, Landsbanki and Kaupthing had grown to about ten times the size of Iceland’s entire economy. The government simply couldn’t afford to save them.',
        'The króna crashed and Iceland needed an IMF loan. Voters twice refused in referendums to repay British and Dutch savers on the state’s account, and several top bankers were later jailed.',
      ],
      source: 'Wikipedia: 2008–2011 Icelandic financial crisis; Icesave dispute',
    },
    pl: {
      kicker: 'Reykjavík',
      claim: 'Islandia w jeden tydzień pozwoliła upaść wszystkim trzem swoim dużym bankom.',
      verdict: 'Prawda',
      date: 'październik 2008',
      where: { name: 'Reykjavík' },
      explain: [
        'Glitnir, Landsbanki i Kaupthing urosły do mniej więcej dziesięciokrotności całej islandzkiej gospodarki. Państwa po prostu nie było stać na ich ratowanie.',
        'Korona islandzka się załamała, a kraj potrzebował pożyczki z MFW. Wyborcy dwa razy w referendach odmówili spłaty brytyjskich i holenderskich oszczędców z kasy państwa, a kilku czołowych bankierów trafiło później do więzienia.',
      ],
    },
  },
  {
    en: {
      id: 'crash-obama', type: 'story', era: 'crash', y: 2008.84,
      kicker: 'Chicago',
      headline: 'America elects its first Black president',
      lines: [
        'Barack Obama, a first-term senator from Illinois, beat John McCain on 4 November 2008, in the middle of the financial crisis.',
        'Hundreds of thousands gathered in Chicago’s Grant Park to hear him speak that night.',
      ],
      date: '4 November 2008',
      where: { name: 'Chicago', at: [-87.62, 41.88] },
      source: 'Wikipedia: 2008 United States presidential election; Barack Obama',
      more: [{
        label: 'The inbox',
        paras: [
          'He inherited two wars and the worst economic crisis since the 1930s. Within a month of taking office he signed a stimulus package of about $800 billion.',
          'He won the Nobel Peace Prize in 2009, less than nine months into his presidency, which surprised even him.',
        ],
      }],
    },
    pl: {
      kicker: 'Chicago',
      headline: 'Ameryka wybiera pierwszego czarnoskórego prezydenta',
      lines: [
        'Barack Obama, senator z Illinois w pierwszej kadencji, pokonał 4 listopada 2008 roku Johna McCaina w samym środku kryzysu finansowego.',
        'Tej nocy setki tysięcy ludzi przyszły posłuchać go do parku Grant w Chicago.',
      ],
      date: '4 listopada 2008',
      where: { name: 'Chicago' },
      more: [{
        label: 'Na dzień dobry',
        paras: [
          'Odziedziczył dwie wojny i najgorszy kryzys gospodarczy od lat 30. W ciągu miesiąca od objęcia urzędu podpisał pakiet stymulacyjny wart około 800 miliardów dolarów.',
          'W 2009 roku, niecałe dziewięć miesięcy po zaprzysiężeniu, dostał Pokojową Nagrodę Nobla, co zaskoczyło nawet jego.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'crash-dow', type: 'numbers', era: 'crash', y: 2009.18,
      kicker: 'New York Stock Exchange',
      value: 54, unit: '% fall',
      headline: 'How far the Dow Jones index fell from its 2007 peak to its 2009 low',
      lines: [
        'From October 2007 to March 2009, more than half the value of America’s biggest companies, measured by the index, was wiped out.',
        'Millions of people saw their retirement savings shrink, just as many were losing their jobs and homes.',
      ],
      date: 'October 2007 – March 2009',
      where: { name: 'New York Stock Exchange', at: [-74.01, 40.71] },
      source: 'Wikipedia: Dow Jones Industrial Average; Financial crisis of 2007–2008',
      more: [{
        label: 'And back',
        paras: [
          'The index regained its old peak only in March 2013, five and a half years later.',
        ],
        facts: [{ k: 'Peak', v: 'Oct 2007' }, { k: 'Low', v: 'Mar 2009' }, { k: 'Recovered', v: 'Mar 2013' }],
      }],
    },
    pl: {
      kicker: 'Giełda nowojorska',
      unit: '% spadku',
      headline: 'O tyle spadł indeks Dow Jones od szczytu w 2007 roku do dołka w 2009',
      lines: [
        'Od października 2007 do marca 2009 roku wyparowała ponad połowa wartości największych amerykańskich spółek z tego indeksu.',
        'Miliony ludzi patrzyły, jak topnieją ich oszczędności emerytalne, akurat wtedy, gdy wielu traciło pracę i domy.',
      ],
      date: 'październik 2007 – marzec 2009',
      where: { name: 'Giełda nowojorska' },
      more: [{
        label: 'I z powrotem',
        paras: [
          'Indeks wrócił do dawnego szczytu dopiero w marcu 2013 roku, pięć i pół roku później.',
        ],
        facts: [{ k: 'Szczyt', v: 'paź 2007' }, { k: 'Dołek', v: 'mar 2009' }, { k: 'Odrobienie strat', v: 'mar 2013' }],
      }],
    },
  },
  {
    en: {
      id: 'crash-haiti', type: 'story', era: 'crash', y: 2010.03, sober: true,
      kicker: 'Port-au-Prince',
      headline: 'An earthquake devastates Haiti',
      lines: [
        'A magnitude 7.0 earthquake struck just outside Port-au-Prince, a crowded capital of poorly built concrete houses.',
        'Estimates of the dead range from about 100,000 to over 300,000. More than a million people lost their homes.',
      ],
      date: '12 January 2010',
      where: { name: 'Port-au-Prince', at: [-72.34, 18.54] },
      source: 'Wikipedia: 2010 Haiti earthquake',
      more: [{
        label: 'After the quake',
        paras: [
          'Aid poured in from around the world, but the recovery was slow. Later that year a cholera epidemic, brought in by UN peacekeepers, killed thousands more.',
        ],
      }],
    },
    pl: {
      kicker: 'Port-au-Prince',
      headline: 'Trzęsienie ziemi pustoszy Haiti',
      lines: [
        'Trzęsienie ziemi o magnitudzie 7,0 uderzyło tuż obok Port-au-Prince, zatłoczonej stolicy pełnej źle zbudowanych betonowych domów.',
        'Szacunki liczby ofiar wahają się od około 100 tysięcy do ponad 300 tysięcy. Ponad milion ludzi straciło dach nad głową.',
      ],
      date: '12 stycznia 2010',
      where: { name: 'Port-au-Prince' },
      more: [{
        label: 'Po trzęsieniu',
        paras: [
          'Pomoc płynęła z całego świata, ale odbudowa szła powoli. Jeszcze w tym samym roku epidemia cholery, zawleczona przez żołnierzy sił pokojowych ONZ, zabiła kolejne tysiące ludzi.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'crash-smolensk', type: 'story', era: 'crash', y: 2010.27, sober: true,
      kicker: 'Smolensk · Russia',
      headline: 'The Smolensk air disaster kills Poland’s president',
      lines: [
        'President Lech Kaczyński and his wife were flying to Katyń for the 70th anniversary of the massacre. In thick fog, their plane crashed on approach to Smolensk airport.',
        'All 96 people on board died, among them the head of the army, the central bank governor, MPs, and Ryszard Kaczorowski, the last president of Poland’s government-in-exile.',
      ],
      date: '10 April 2010',
      where: { name: 'Smolensk', at: [32.05, 54.78] },
      source: 'Wikipedia: 2010 Polish Air Force Tu-154 crash',
      more: [{
        label: 'A wound that stayed open',
        paras: [
          'Poland went into national mourning. Investigations blamed the crash on pilot error in bad weather, with failings on both the Polish and Russian side.',
          'Many Poles never accepted those findings, and the disaster became one of the deepest political divides in the country.',
        ],
      }],
    },
    pl: {
      kicker: 'Smoleńsk · Rosja',
      headline: 'Katastrofa smoleńska: ginie prezydent Polski',
      lines: [
        'Prezydent Lech Kaczyński z żoną lecieli do Katynia na obchody 70. rocznicy zbrodni. W gęstej mgle samolot rozbił się podczas podejścia do lotniska w Smoleńsku.',
        'Zginęło wszystkich 96 osób na pokładzie, w tym szef Sztabu Generalnego, prezes NBP, posłowie i Ryszard Kaczorowski, ostatni prezydent RP na uchodźstwie.',
      ],
      date: '10 kwietnia 2010',
      where: { name: 'Smoleńsk' },
      more: [{
        label: 'Rana, która się nie zagoiła',
        paras: [
          'W Polsce ogłoszono żałobę narodową. Komisje badające katastrofę wskazały na błąd pilotów w złych warunkach pogodowych oraz zaniedbania po stronie polskiej i rosyjskiej.',
          'Wielu Polaków nigdy tych ustaleń nie przyjęło, a katastrofa stała się jednym z najgłębszych podziałów politycznych w kraju.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'crash-volcano', type: 'really', era: 'crash', y: 2010.29,
      kicker: 'Eyjafjallajökull · Iceland',
      claim: 'A small Icelandic volcano grounded about 100,000 flights in 2010.',
      verdict: 'True',
      date: 'April 2010',
      where: { name: 'Eyjafjallajökull', at: [-19.62, 63.63] },
      explain: [
        'Eyjafjallajökull’s ash cloud drifted over Europe, and fine ash can wreck jet engines. Most of Europe’s airspace closed for about six days.',
        'It struck the same week as the funeral of Poland’s president in Kraków. Several world leaders, including Barack Obama, couldn’t fly in.',
      ],
      source: 'Wikipedia: Air travel disruption after the 2010 Eyjafjallajökull eruption',
    },
    pl: {
      kicker: 'Eyjafjallajökull · Islandia',
      claim: 'Mały islandzki wulkan uziemił w 2010 roku około 100 tysięcy lotów.',
      verdict: 'Prawda',
      date: 'kwiecień 2010',
      where: { name: 'Eyjafjallajökull' },
      explain: [
        'Chmura pyłu z Eyjafjallajökull nadciągnęła nad Europę, a drobny pył potrafi zniszczyć silniki odrzutowe. Większość europejskiej przestrzeni powietrznej była zamknięta przez około sześć dni.',
        'Zbiegło się to z pogrzebem prezydenta Polski w Krakowie. Kilku światowych przywódców, w tym Barack Obama, nie mogło dolecieć.',
      ],
    },
  },
  {
    en: {
      id: 'crash-greece', type: 'story', era: 'crash', y: 2010.35,
      kicker: 'Athens',
      headline: 'Greece’s hidden deficit sets off the euro crisis',
      lines: [
        'In October 2009 Greece’s new government revealed that the budget deficit was more than double what had been reported.',
        'Lenders panicked. In May 2010 the eurozone and the IMF put together a €110 billion bailout, the first of three, in exchange for deep cuts.',
      ],
      date: 'October 2009 – May 2010',
      where: { name: 'Athens', at: [23.73, 37.98] },
      source: 'Wikipedia: Greek government-debt crisis; Eurozone crisis',
      more: [{
        label: 'Contagion',
        paras: [
          'Ireland and Portugal needed bailouts too, and Spain and Italy came under pressure.',
          'In 2015 Greeks voted no to the bailout terms in a referendum. Their government signed a new deal anyway a week later.',
        ],
      }],
    },
    pl: {
      kicker: 'Ateny',
      headline: 'Ukryty deficyt Grecji uruchamia kryzys strefy euro',
      lines: [
        'W październiku 2009 roku nowy rząd Grecji ujawnił, że deficyt budżetowy jest ponad dwa razy większy, niż podawano.',
        'Wierzyciele wpadli w panikę. W maju 2010 roku strefa euro i MFW złożyły się na 110 miliardów euro pomocy, pierwszą z trzech, w zamian za głębokie cięcia.',
      ],
      date: 'październik 2009 – maj 2010',
      where: { name: 'Ateny' },
      more: [{
        label: 'Zarażenie',
        paras: [
          'Pomocy potrzebowały też Irlandia i Portugalia, a pod presją znalazły się Hiszpania i Włochy.',
          'W 2015 roku Grecy powiedzieli w referendum „nie” warunkom pomocy. Tydzień później ich rząd i tak podpisał nowe porozumienie.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'crash-bitcoin-pizza', type: 'really', era: 'crash', y: 2010.39,
      kicker: 'Jacksonville · Florida',
      claim: 'The first known purchase with bitcoin was two pizzas for 10,000 bitcoins.',
      verdict: 'True',
      date: '22 May 2010',
      where: { name: 'Jacksonville, Florida', at: [-81.66, 30.33] },
      explain: [
        'Bitcoin was described in a paper by the mysterious “Satoshi Nakamoto” in October 2008, right in the middle of the banking crisis. Its first coins were created in January 2009.',
        'Programmer Laszlo Hanyecz offered 10,000 coins on a forum for two pizzas, worth about $41 at the time. Fans now mark 22 May as “Bitcoin Pizza Day”.',
      ],
      source: 'Wikipedia: Bitcoin; History of bitcoin',
    },
    pl: {
      kicker: 'Jacksonville · Floryda',
      claim: 'Pierwszym znanym zakupem za bitcoiny były dwie pizze za 10 tysięcy bitcoinów.',
      verdict: 'Prawda',
      date: '22 maja 2010',
      where: { name: 'Jacksonville, Floryda' },
      explain: [
        'Bitcoina opisał w październiku 2008 roku, w samym środku kryzysu bankowego, tajemniczy „Satoshi Nakamoto”. Pierwsze monety powstały w styczniu 2009 roku.',
        'Programista Laszlo Hanyecz zaoferował na forum 10 tysięcy monet za dwie pizze, warte wtedy około 41 dolarów. Fani obchodzą 22 maja jako „Dzień bitcoinowej pizzy”.',
      ],
    },
  },
  {
    en: {
      id: 'crash-greece-numbers', type: 'numbers', era: 'crash', y: 2013.0,
      kicker: 'Greece',
      value: 25, unit: '% smaller',
      headline: 'How much Greece’s economy shrank from 2008 to 2013',
      lines: [
        'That is a fall about the size of America’s in the Great Depression. Unemployment passed 27%, and among young people it was over half.',
        'Pensions and wages were cut repeatedly and hundreds of thousands of young Greeks emigrated.',
      ],
      date: '2008–2013',
      where: { name: 'Athens', at: [23.73, 37.98] },
      source: 'Wikipedia: Greek government-debt crisis; Economy of Greece',
    },
    pl: {
      kicker: 'Grecja',
      unit: '% mniej',
      headline: 'O tyle skurczyła się grecka gospodarka w latach 2008–2013',
      lines: [
        'To spadek mniej więcej taki jak w USA w czasie Wielkiego Kryzysu. Bezrobocie przekroczyło 27%, a wśród młodych ponad połowę.',
        'Emerytury i pensje cięto raz za razem, a setki tysięcy młodych Greków wyjechało za granicę.',
      ],
      date: '2008–2013',
      where: { name: 'Ateny' },
    },
  },
  {
    en: {
      id: 'crash-fukushima', type: 'story', era: 'crash', y: 2011.19, sober: true,
      kicker: 'Tōhoku · Japan',
      headline: 'An earthquake, a tsunami and a nuclear meltdown at Fukushima',
      lines: [
        'A magnitude 9.0 earthquake off north-east Japan sent a tsunami over coastal towns, killing about 18,000 people, dead and missing.',
        'The waves knocked out the cooling systems at the Fukushima Daiichi nuclear plant. Three reactors melted down, and over 100,000 people were evacuated.',
      ],
      date: '11 March 2011',
      where: { name: 'Fukushima Daiichi', at: [141.03, 37.42] },
      source: 'Wikipedia: 2011 Tōhoku earthquake and tsunami; Fukushima nuclear accident',
      more: [{
        label: 'The ripple',
        paras: [
          'Within months, Germany decided to shut down all its nuclear power stations. The last ones closed in 2023.',
        ],
      }],
    },
    pl: {
      kicker: 'Tōhoku · Japonia',
      headline: 'Trzęsienie ziemi, tsunami i stopienie rdzeni w Fukushimie',
      lines: [
        'Trzęsienie ziemi o magnitudzie 9,0 u północno-wschodnich wybrzeży Japonii wywołało tsunami, które zalało nadmorskie miasta. Zginęło lub zaginęło około 18 tysięcy ludzi.',
        'Fale zniszczyły systemy chłodzenia w elektrowni jądrowej Fukushima Daiichi. W trzech reaktorach doszło do stopienia rdzeni, a ponad 100 tysięcy ludzi ewakuowano.',
      ],
      date: '11 marca 2011',
      where: { name: 'Fukushima Daiichi' },
      more: [{
        label: 'Fala, która poszła dalej',
        paras: [
          'W ciągu kilku miesięcy Niemcy postanowiły wyłączyć wszystkie swoje elektrownie jądrowe. Ostatnie zamknięto w 2023 roku.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'crash-downgrade', type: 'really', era: 'crash', y: 2011.6,
      kicker: 'Washington · New York',
      claim: 'In 2011 the United States lost its top AAA credit rating for the first time ever.',
      verdict: 'True',
      date: '5 August 2011',
      where: { name: 'Washington, D.C.', at: [-77.04, 38.9] },
      explain: [
        'Congress and the White House fought for months over raising the legal limit on government borrowing, coming within days of a default.',
        'Standard & Poor’s cut America’s rating to AA+, citing the political brinkmanship as much as the debt itself.',
      ],
      source: 'Wikipedia: 2011 United States debt-ceiling crisis; United States federal government credit-rating downgrades',
    },
    pl: {
      kicker: 'Waszyngton · Nowy Jork',
      claim: 'W 2011 roku Stany Zjednoczone po raz pierwszy w historii straciły najwyższy rating AAA.',
      verdict: 'Prawda',
      date: '5 sierpnia 2011',
      where: { name: 'Waszyngton' },
      explain: [
        'Kongres i Biały Dom miesiącami kłóciły się o podniesienie ustawowego limitu zadłużenia państwa i były już kilka dni od niewypłacalności.',
        'Agencja Standard & Poor’s obniżyła rating USA do AA+, wskazując nie tylko na dług, ale i na polityczną grę na krawędzi.',
      ],
    },
  },
  {
    en: {
      id: 'crash-occupy', type: 'story', era: 'crash', y: 2011.71,
      kicker: 'Zuccotti Park · New York',
      headline: '“We are the 99%”: Occupy Wall Street',
      lines: [
        'In September 2011 protesters set up camp in a small park near Wall Street, angry that banks had been rescued while ordinary people lost homes and jobs.',
        'Their slogan, “We are the 99%”, pointed at the richest 1%. Within weeks Occupy camps had spread to hundreds of cities.',
      ],
      date: '17 September 2011',
      where: { name: 'Zuccotti Park, New York', at: [-74.01, 40.71] },
      source: 'Wikipedia: Occupy Wall Street; We are the 99%',
      more: [{
        label: 'What it left',
        paras: [
          'Police cleared the New York camp in November 2011. The movement faded, but its language about inequality stayed in politics on both left and right.',
        ],
      }],
    },
    pl: {
      kicker: 'Zuccotti Park · Nowy Jork',
      headline: '„Jesteśmy 99%”: Occupy Wall Street',
      lines: [
        'We wrześniu 2011 roku demonstranci rozbili obóz w małym parku przy Wall Street. Byli wściekli, że banki uratowano, podczas gdy zwykli ludzie tracili domy i pracę.',
        'Ich hasło „We are the 99%” wskazywało na najbogatszy 1%. W ciągu kilku tygodni obozy Occupy powstały w setkach miast.',
      ],
      date: '17 września 2011',
      where: { name: 'Zuccotti Park, Nowy Jork' },
      more: [{
        label: 'Co zostało',
        paras: [
          'Policja zlikwidowała nowojorski obóz w listopadzie 2011 roku. Ruch przygasł, ale jego język o nierównościach został w polityce, i na lewicy, i na prawicy.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'crash-draghi', type: 'story', era: 'crash', y: 2012.57,
      kicker: 'London',
      headline: 'Three words that saved the euro: “whatever it takes”',
      lines: [
        'By summer 2012 investors were betting the euro would break up. Spain and Italy were paying punishing interest rates to borrow.',
        'At a conference in London, European Central Bank president Mario Draghi said the ECB was ready to do “whatever it takes” to preserve the euro. “And believe me, it will be enough.”',
      ],
      date: '26 July 2012',
      where: { name: 'London', at: [-0.13, 51.51] },
      source: 'Wikipedia: Mario Draghi; European debt crisis',
      more: [{
        label: 'The trick',
        paras: [
          'The bank never actually had to spend money on the bond-buying programme it then announced. The promise alone calmed the markets.',
        ],
      }],
    },
    pl: {
      kicker: 'Londyn',
      headline: 'Trzy słowa, które uratowały euro: „whatever it takes”',
      lines: [
        'Latem 2012 roku inwestorzy zakładali się, że strefa euro się rozpadnie. Hiszpania i Włochy płaciły za pożyczki zabójcze odsetki.',
        'Na konferencji w Londynie prezes Europejskiego Banku Centralnego Mario Draghi powiedział, że EBC zrobi „whatever it takes”, czyli wszystko, co konieczne, żeby ocalić euro. „I, proszę mi wierzyć, to wystarczy”.',
      ],
      date: '26 lipca 2012',
      where: { name: 'Londyn' },
      more: [{
        label: 'Sztuczka',
        paras: [
          'Bank nigdy nie musiał wydać ani centa w ramach ogłoszonego potem programu skupu obligacji. Sama obietnica uspokoiła rynki.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'crash-timeline', type: 'timeline', era: 'crash', y: 2012.6,
      kicker: 'Drag through the crisis',
      headline: 'Five years from frozen funds to “whatever it takes”',
      start: 2007.55, end: 2012.65,
      where: { name: 'London', at: [-0.09, 51.51] },
      source: 'Wikipedia: Financial crisis of 2007–2008; Great Recession; European debt crisis',
      events: [
        { date: 'Aug 2007', t: 2007.6, title: 'The first crack', text: 'French bank BNP Paribas freezes funds full of US mortgage bonds it can no longer value.' },
        { date: 'Sep 2007', t: 2007.7, title: 'Run on Northern Rock', text: 'Savers queue outside Northern Rock branches to withdraw their deposits.' },
        { date: 'Mar 2008', t: 2008.21, title: 'Bear Stearns', text: 'A Wall Street bank is sold off for scraps to avoid collapse.' },
        { date: 'Sep 2008', t: 2008.7, title: 'Lehman Brothers', text: 'The biggest bankruptcy in US history. Global panic.' },
        { date: 'Apr 2009', t: 2009.25, title: 'The G20 in London', text: 'World leaders promise about $1 trillion to steady the global economy.' },
        { date: 'May 2010', t: 2010.35, title: 'Greece is bailed out', text: 'The crisis moves from banks to governments.' },
        { date: 'Jul 2012', t: 2012.57, title: '“Whatever it takes”', text: 'The European Central Bank calms the markets with one sentence.' },
      ],
    },
    pl: {
      kicker: 'Kryzys na osi czasu',
      headline: 'Pięć lat od zamrożonych funduszy do „whatever it takes”',
      where: { name: 'Londyn' },
      events: [
        { date: 'sie 2007', title: 'Pierwsze pęknięcie', text: 'Francuski bank BNP Paribas zamraża fundusze pełne amerykańskich obligacji hipotecznych, których nie umie już wycenić.' },
        { date: 'wrz 2007', title: 'Szturm na Northern Rock', text: 'Klienci Northern Rock ustawiają się w kolejkach przed oddziałami, żeby wypłacić oszczędności.' },
        { date: 'mar 2008', title: 'Bear Stearns', text: 'Bank z Wall Street zostaje sprzedany za grosze, żeby nie upadł.' },
        { date: 'wrz 2008', title: 'Lehman Brothers', text: 'Największe bankructwo w historii USA. Panika na całym świecie.' },
        { date: 'kwi 2009', title: 'G20 w Londynie', text: 'Przywódcy świata obiecują około biliona dolarów na ustabilizowanie gospodarki.' },
        { date: 'maj 2010', title: 'Pomoc dla Grecji', text: 'Kryzys przechodzi z banków na rządy.' },
        { date: 'lip 2012', title: '„Whatever it takes”', text: 'Europejski Bank Centralny uspokaja rynki jednym zdaniem.' },
      ],
    },
  },
  {
    en: {
      id: 'crash-truefalse', type: 'swipe', era: 'crash', mode: 'truefalse', y: 2012.7,
      kicker: 'True or false',
      headline: 'The crash: true or false?',
      where: { name: 'Wall Street, New York', at: [-74.01, 40.71] },
      source: 'Wikipedia: Bankruptcy of Lehman Brothers; 2008–2011 Icelandic financial crisis; Greek government-debt crisis; Poland and the euro',
      items: [
        { text: 'The US government rescued Lehman Brothers.', answer: false, note: 'False. It let Lehman fail, then rescued AIG the very next day.' },
        { text: 'Iceland’s banks were bigger than its whole economy.', answer: true, note: 'True. About ten times bigger.' },
        { text: 'Unemployment in Greece rose above 25%.', answer: true, note: 'True. It peaked at about 27–28% in 2013.' },
        { text: 'Poland switched to the euro during the crisis.', answer: false, note: 'False. Poland kept the złoty, and its weaker exchange rate helped it ride out the crisis.' },
      ],
    },
    pl: {
      kicker: 'Prawda czy fałsz',
      headline: 'Krach: prawda czy fałsz?',
      where: { name: 'Wall Street, Nowy Jork' },
      items: [
        { text: 'Rząd USA uratował Lehman Brothers.', note: 'Fałsz. Pozwolił mu upaść, a następnego dnia uratował AIG.' },
        { text: 'Islandzkie banki były większe niż cała gospodarka Islandii.', note: 'Prawda. Mniej więcej dziesięć razy większe.' },
        { text: 'Bezrobocie w Grecji przekroczyło 25%.', note: 'Prawda. Szczyt, około 27–28%, przyszedł w 2013 roku.' },
        { text: 'Polska przeszła na euro w czasie kryzysu.', note: 'Fałsz. Polska została przy złotym, a słabszy kurs pomógł jej przetrwać kryzys.' },
      ],
    },
  },
  {
    en: {
      id: 'crash-chile-miners', type: 'numbers', era: 'crash', y: 2010.78,
      kicker: 'Atacama Desert · Chile',
      value: 69, unit: 'days underground',
      headline: '33 miners trapped 700 metres down, and every one came out',
      lines: [
        'A rockfall sealed the San José mine on 5 August 2010. For 17 days nobody knew if anyone was alive, until a drill probe came back up with a note: all 33 were safe in a shelter.',
        'Food went down narrow boreholes. On 13 October a capsule winched them up one by one, watched live around the world.',
      ],
      date: '5 August – 13 October 2010',
      where: { name: 'San José mine, Copiapó', at: [-70.4, -27.16] },
      source: 'Wikipedia: 2010 Copiapó mining accident',
    },
    pl: {
      kicker: 'Pustynia Atakama · Chile',
      unit: 'dni pod ziemią',
      headline: '33 górników uwięzionych 700 metrów pod ziemią. Wyszli wszyscy',
      lines: [
        '5 sierpnia 2010 roku obryw skał zamknął kopalnię San José. Przez 17 dni nikt nie wiedział, czy ktoś przeżył, aż sonda wiertnicza wróciła na powierzchnię z kartką: cała trzydziestka trójka jest bezpieczna w schronie.',
        'Jedzenie opuszczano wąskimi otworami. 13 października kapsuła wyciągnęła ich po kolei na górę, a świat oglądał to na żywo.',
      ],
      date: '5 sierpnia – 13 października 2010',
      where: { name: 'Kopalnia San José, Copiapó' },
    },
  },
];
